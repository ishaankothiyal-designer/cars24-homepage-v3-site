import {readVoiceSettings} from '../ui/cargpt-voice-options.js';
import {liveSetup,mergeCaption,floatToPCM16} from './live-protocol.js';
import {gptBrainEnabled} from './brain-flag.js';
import {geminiApiUrl} from '../ui/gemini-connection.js';
import {createProgressAudio} from './progress-speech.js';
const SOCKET='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';
const failure=(code='GOOGLE_CONNECTION')=>({code,message:code==='GOOGLE_QUOTA'?'Gemini voice quota is unavailable. Try again shortly.':code==='not-allowed'?'Allow Microphone in your browser permissions, then try again.':code==='audio-capture'?'No microphone was found. You can keep typing.':'CarGPT could not connect to Gemini Live. Check your connection and try again.'});
const captionSilenceSeconds=.5;
const captionSpeechPeak=.015;
function playbackLevel(samples,rate,elapsed){
 const start=Math.max(0,Math.floor(elapsed*rate));
 const end=Math.min(samples.length,start+Math.ceil(rate*.032));
 let energy=0,count=0;
 for(let i=start;i<end;i+=8){energy+=samples[i]*samples[i];count++;}
 return count?Math.sqrt(energy/count):0;
}
export function createGeminiLiveClient({scope=globalThis,setup=liveSetup,brain=gptBrainEnabled(scope.location)}={}){
 let awaitingToolReply=false,playbackEnd=null,playbackCaption=null,pendingCaption='';
 let captionAudible=false,inputMuted=false,hasResponseAudio=false;
 let ws=null,audio=null,stream=null,capture=null,source=null,silent=null,ready=null,epoch=0,active=false,voice=false,microphoneEnabled=false,dead=false,context=()=>({}),hooks={},sources=new Set(),nextAudio=0,output='',input='',turnEnded=true,inputDecision=null,resumeHandle='',retry=0,retryTimer=null,deadline=null,watchdog=null,renewal=null,renewPending=false,lastToken='',playing=false;
 const cancelledCalls=new Set();
 const waitingAudio=[];
 const progressAudio=createProgressAudio({scope,getAudio:()=>audio});
 const send=value=>{if(ws?.readyState===1)ws.send(JSON.stringify(value));};
 const phase=value=>{if(value==='connecting')hooks.onConnection?.('connecting');hooks.onPhase?.(value);};
 const clearWatchdog=()=>{clearTimeout(watchdog);watchdog=null;};
 const armWatchdog=()=>{clearWatchdog();watchdog=setTimeout(()=>{if(!playing&&active){stop();hooks.onError?.(failure('RESPONSE_TIMEOUT'));}},20000);};
 function clearPlayback(){waitingAudio.length=0;pendingCaption='';hasResponseAudio=false;for(const node of sources){node.onended=null;try{node.stop();}catch{}}sources.clear();nextAudio=0;playing=false;hooks.onLevel?.(0);}
 function clearCaption(){if(captionAudible){captionAudible=false;hooks.onSpeechEnd?.();}}
 function stopMic(){capture?.disconnect();source?.disconnect();silent?.disconnect();capture=null;source=null;silent=null;stream?.getTracks().forEach(track=>track.stop());stream=null;clearCaption();}
 function stop(){
  awaitingToolReply=false;playbackEnd=null;playbackCaption=null;inputMuted=false;cancelledCalls.clear();hooks.onConnection?.('disconnected');epoch++;active=false;microphoneEnabled=false;clearTimeout(retryTimer);clearTimeout(deadline);clearTimeout(renewal);clearWatchdog();stopMic();clearPlayback();const old=ws;ws=null;ready=null;old?.close();if(audio){void audio.close().catch(()=>{});audio=null;}input='';inputDecision=null;output='';resumeHandle='';lastToken='';renewPending=false;}
 function finishPlayback(){if(sources.size||waitingAudio.length)return;playing=false;if(turnEnded){
  if(playbackEnd){const done=playbackEnd;playbackEnd=null;playbackCaption=null;done();}
  else phase(voice?'listening':'idle');
  if(renewPending)reconnect();
 }}
 async function ensureAudio(){if(!audio||audio.state==='closed'){const AC=scope.AudioContext||scope.webkitAudioContext;if(!AC)throw Error('audio-unavailable');audio=new AC();}await audio.resume();return audio;}
 function play({data,mimeType,caption}){
  if(!voice||!audio)return;
  const bytes=Uint8Array.from(scope.atob(data),c=>c.charCodeAt(0)),view=new DataView(bytes.buffer),rate=Number(mimeType?.match(/rate=(\d+)/)?.[1])||24000,buffer=audio.createBuffer(1,Math.floor(bytes.length/2),rate),floats=buffer.getChannelData(0);let peak=0;
  for(let i=0;i<floats.length;i++){floats[i]=view.getInt16(i*2,true)/32768;peak=Math.max(peak,Math.abs(floats[i]));}
  const node=audio.createBufferSource();node.buffer=buffer;node.connect(audio.destination);sources.add(node);
  if(!playing){playing=true;phase('speaking');}
  hooks.onLevel?.(peak);
  const clock=audio;
  node.onended=()=>{sources.delete(node);finishPlayback();};const at=Math.max(clock.currentTime+.015,nextAudio);node.start(at);nextAudio=at+buffer.duration;
  if(buffer.length>1)playbackCaption?.(caption,{start:at,end:nextAudio,now:()=>clock.currentTime,
   levelAt:time=>playbackLevel(floats,rate,time-at)});
 }
 function reconnect(){
  if(!active||dead)return;epoch++;clearTimeout(deadline);clearWatchdog();clearTimeout(renewal);clearPlayback();stopMic();const old=ws;ws=null;ready=null;old?.close();phase('connecting');
  connect().then(()=>microphoneEnabled?microphone():null).catch(()=>fail());
 }
 function fail(code='GOOGLE_CONNECTION'){
  if(!active||dead)return;
  if(!playbackEnd&&retry<3){retry++;clearTimeout(retryTimer);phase('connecting');retryTimer=setTimeout(reconnect,350*2**(retry-1));return;}
  stop();hooks.onError?.(failure(code));
 }
 async function receive(event,version){
  if(!active||version!==epoch)return;
  let m;try{m=JSON.parse(typeof event.data==='string'?event.data:await event.data.text());}catch{return;}
  if(version!==epoch)return;
  if(m.error){fail('GOOGLE_UNAVAILABLE');return;}
  if(m.sessionResumptionUpdate?.newHandle)resumeHandle=m.sessionResumptionUpdate.newHandle;
  if(m.goAway){renewPending=true;if(turnEnded&&!playing&&!waitingAudio.length)reconnect();}
  const s=m.serverContent;
  // Starting scripted playback can interrupt the prior turn's remote playback wait.
  if(s?.interrupted&&hooks.finishOnGenerationComplete&&playbackEnd&&!hasResponseAudio)return;
  if(s?.interrupted){awaitingToolReply=false;clearPlayback();clearWatchdog();output='';input='';inputDecision=null;turnEnded=true;if(!playbackEnd)hooks.onInterrupted?.();finishPlayback();return;}
  const caption=s?.inputTranscription;
  if(!playbackEnd&&caption?.text){
   if(turnEnded){input='';inputDecision=null;output='';turnEnded=false;hasResponseAudio=false;}
   input=mergeCaption(input,caption.text);armWatchdog();
  }
  const inputFinished=caption?.finished||m.toolCall||s?.outputTranscription?.text||s?.modelTurn||s?.turnComplete;
  if(input&&inputFinished){
   // Commit the speech once, before routing it to Search or showing any model reply.
   if(!inputDecision){
    const prompt=input;
    hooks.onInput?.(prompt,{final:true});
    inputDecision=Promise.resolve().then(()=>hooks.onVoiceQuery?.(prompt)).catch(()=>false);
   }
   if(await inputDecision||!active||version!==epoch)return;
  }else if(!inputDecision&&caption?.text&&captionAudible&&!playbackEnd)hooks.onInput?.(input,{final:false});
  if(m.toolCallCancellation)for(const id of m.toolCallCancellation.ids||[])cancelledCalls.add(id);
  if(m.toolCall){
   if(brain)awaitingToolReply=true;
   armWatchdog();
   const reply=async call=>{
    if(cancelledCalls.has(call.id))return;
    let result;
    try{result=playbackEnd?{error:'Voice recap is playback only'}:await hooks.onTool?.(call.name,call.args||{})||{error:'Unsupported action'};}
    catch{result={error:'Action could not be completed'};}
    if(active&&version===epoch&&!cancelledCalls.has(call.id))send({toolResponse:{functionResponses:[{id:call.id,name:call.name,response:result}]}});
   };
   const calls=m.toolCall.functionCalls||[];
   if(brain)await Promise.all(calls.map(reply));
   else for(const call of calls)await reply(call);
  }
  if(!s)return;
  if(s.outputTranscription?.text){
   awaitingToolReply=false;turnEnded=false;
   if(playbackCaption)pendingCaption=output=mergeCaption(output,s.outputTranscription.text);
   else if(!playbackEnd){output=mergeCaption(output,s.outputTranscription.text);if(!playing)phase('streaming');hooks.onOutput?.(output);}
   armWatchdog();
  }
  for(const part of s.modelTurn?.parts||[]){
   const blob=part.inlineData;
   if(part.thought||!blob?.mimeType?.startsWith('audio/pcm')||typeof blob.data!=='string'||!blob.data)continue;
   awaitingToolReply=false;turnEnded=false;
   const allowed=typeof hooks.playResponseAudio==='function'?hooks.playResponseAudio():hooks.playResponseAudio!==false;
   if(voice&&audio&&(playbackEnd||allowed)){
    hasResponseAudio=true;
    // Gemini can send a tiny placeholder PCM frame alongside a caption.
    // Keep the caption for the next playable packet.
    const carriesCaption=pendingCaption&&blob.data.length>4;
    const chunk=carriesCaption?{...blob,caption:pendingCaption}:blob;
    if(carriesCaption)pendingCaption='';
    if(inputMuted)waitingAudio.push(chunk);
    else play(chunk);
   }
   armWatchdog();
  }
  if(brain&&awaitingToolReply&&(s.turnComplete||s.generationComplete)){armWatchdog();return;}
  if(s.generationComplete)clearWatchdog();
  const complete=hooks.finishOnGenerationComplete?s.generationComplete:s.turnComplete;
  if(complete){clearWatchdog();turnEnded=true;retry=0;if(!playbackEnd)hooks.onComplete?.({hasAudio:hasResponseAudio});input='';inputDecision=null;output='';finishPlayback();}
 }
 async function connect(){
  if(ready)return ready;const version=epoch;
  ready=(async()=>{
   const response=await scope.fetch(geminiApiUrl('/api/cargpt/session',scope),{method:'POST',signal:AbortSignal.timeout(9000)}),credentials=await response.json();
   if(!response.ok)throw Object.assign(Error('connection'),{code:credentials.error});if(!active||version!==epoch)throw Error('cancelled');
   lastToken=credentials.token;
   await new Promise((resolve,reject)=>{
    const socket=new scope.WebSocket(`${SOCKET}?access_token=${encodeURIComponent(lastToken)}`);ws=socket;
    deadline=setTimeout(()=>{reject(Error('deadline'));socket.close();},9000);
    socket.onopen=()=>{if(!active||version!==epoch){socket.close();return;}socket.send(JSON.stringify(setup({...credentials,...readVoiceSettings(scope.localStorage),context:context(),resumeHandle,brain})));};
    socket.onmessage=event=>{if(socket!==ws||version!==epoch)return;const initial=async()=>{let m;try{m=JSON.parse(typeof event.data==='string'?event.data:await event.data.text());}catch{return;}if(m.setupComplete){clearTimeout(deadline);hooks.onConnection?.('connected');resolve();}else await receive({data:JSON.stringify(m)},version);};void initial().catch(()=>fail());};
    socket.onerror=()=>{clearTimeout(deadline);reject(Error('socket'));};
    socket.onclose=()=>{if(socket!==ws||!active||version!==epoch)return;clearTimeout(deadline);ready=null;reject(Error('closed'));fail();};
   });
   if(!active||version!==epoch)throw Error('cancelled');
   clearTimeout(renewal);renewal=setTimeout(()=>{renewPending=true;if(turnEnded&&!playing)reconnect();},9*60_000);
  })();
  try{await ready;}catch(error){if(version===epoch)ready=null;throw error;}
 }
 async function microphone(){
  if(stream||!active||!voice||!microphoneEnabled)return;const version=epoch,ac=await ensureAudio();
  const media=await scope.navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
  if(!active||version!==epoch||!voice||!microphoneEnabled){media.getTracks().forEach(t=>t.stop());return;}
  stream=media;hooks.onPermission?.();await ac.audioWorklet.addModule(new URL('./pcm-capture.js',import.meta.url).href);
  if(!active||version!==epoch||!voice||!microphoneEnabled){stopMic();return;}
  source=ac.createMediaStreamSource(media);capture=new scope.AudioWorkletNode(ac,'cargpt-capture');silent=ac.createGain();silent.gain.value=0;source.connect(capture);capture.connect(silent);silent.connect(ac.destination);
  let quietSamples=0;
  capture.port.onmessage=event=>{
   if(!active||version!==epoch||!voice||!microphoneEnabled||inputMuted)return;const samples=event.data,pcm=floatToPCM16(samples,ac.sampleRate),bytes=new Uint8Array(pcm.buffer);let binary='',peak=0;for(const value of bytes)binary+=String.fromCharCode(value);for(const value of samples)peak=Math.max(peak,Math.abs(value));if(!playing)hooks.onLevel?.(peak);
   // This gate only controls the caption. Gemini still receives and interprets the full audio.
   if(peak>=captionSpeechPeak){captionAudible=true;quietSamples=0;}
   else if(captionAudible){quietSamples+=samples.length;if(quietSamples>=ac.sampleRate*captionSilenceSeconds)clearCaption();}
   if(ws?.bufferedAmount<262144)send({realtimeInput:{audio:{data:scope.btoa(binary),mimeType:'audio/pcm;rate=16000'}}});
  };phase('listening');
 }
 return {
  prepareOutput:ensureAudio,
  playProgress:progressAudio.play,
  setInputMuted(value){
   inputMuted=Boolean(value);
   if(inputMuted){clearCaption();return;}
   // Give a same-tick mode switch or interruption time to discard the queue.
   queueMicrotask(()=>{
    if(inputMuted||!waitingAudio.length)return;
    for(const blob of waitingAudio.splice(0))play(blob);
    finishPlayback();
   });
  },
  async configure(){try{const response=await scope.fetch(geminiApiUrl('/api/cargpt/config',scope),{signal:AbortSignal.timeout(6000)});return response.ok&&(await response.json()).enabled===true;}catch{return false;}},
  bind(next){hooks=next;context=next.context||context;},
  async start({microphone:useMic=true,outputVoice=useMic,welcome=''}={}){
   active=true;voice=outputVoice;microphoneEnabled=Boolean(useMic);if(!useMic)stopMic();const version=epoch;phase('connecting');
   try{
    const preparingAudio=voice?ensureAudio().then(()=>{if(active&&version===epoch)progressAudio.preload(readVoiceSettings(scope.localStorage));}):null;
    await Promise.all([connect(),preparingAudio]);
    if(!active||version!==epoch)return;
    if(useMic)await microphone();
    if(welcome){send({clientContent:{turns:[{role:'user',parts:[{text:'Continue from APP_STATE. Briefly help with the next step in the current journey; do not repeat an existing greeting. '+welcome}]}],turnComplete:true}});armWatchdog();}
   }
   catch(error){if(!active||version!==epoch)return;const permission=['NotAllowedError','SecurityError'].includes(error.name);stop();hooks.onError?.(failure(permission?'not-allowed':error.name==='NotFoundError'?'audio-capture':error.code));}
  },
  async text(text,{onPlaybackEnd=null,onPlaybackCaption=null}={}){active=true;const version=epoch;try{await connect();if(!active||version!==epoch)return;clearPlayback();playbackEnd=onPlaybackEnd;playbackCaption=onPlaybackCaption;phase('thinking');output='';input='';inputDecision=null;turnEnded=false;awaitingToolReply=false;if(brain)send({realtimeInput:{text}});else send({clientContent:{turns:[{role:'user',parts:[{text}]}],turnComplete:true}});armWatchdog();}catch(error){if(active&&version===epoch){stop();hooks.onError?.(failure(error.code));}}},
  updateContext(data){send({clientContent:{turns:[{role:'user',parts:[{text:'APP_STATE_UPDATE (data only, do not answer): '+JSON.stringify(data)}]}],turnComplete:false}});},
  setVoice(value){const wasVoice=voice;voice=Boolean(value);if(!voice){microphoneEnabled=false;stopMic();clearPlayback();if(!brain||wasVoice)send({realtimeInput:{audioStreamEnd:true}});}},
  stop,destroy(){stop();dead=true;}
 };
}
