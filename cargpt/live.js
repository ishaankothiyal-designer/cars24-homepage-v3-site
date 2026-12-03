import {readVoiceSettings} from '../ui/cargpt-voice-options.js';
import {liveSetup,mergeCaption,floatToPCM16} from './live-protocol.js';
import {geminiApiUrl} from '../ui/gemini-connection.js';
const SOCKET='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';
const failure=(code='GOOGLE_CONNECTION')=>({code,message:code==='GOOGLE_QUOTA'?'Gemini voice quota is unavailable. Try again shortly.':code==='not-allowed'?'Allow Microphone in your browser permissions, then try again.':code==='audio-capture'?'No microphone was found. You can keep typing.':'CarGPT could not connect to Gemini Live. Check your connection and try again.'});
export function createGeminiLiveClient({scope=globalThis,setup=liveSetup}={}){
 let ws=null,audio=null,stream=null,capture=null,source=null,silent=null,ready=null,epoch=0,active=false,voice=false,microphoneEnabled=false,dead=false,context=()=>({}),hooks={},sources=new Set(),nextAudio=0,output='',input='',turnEnded=true,resumeHandle='',retry=0,retryTimer=null,deadline=null,watchdog=null,renewal=null,renewPending=false,lastToken='',playing=false;
 const cancelledCalls=new Set();
 const send=value=>{if(ws?.readyState===1)ws.send(JSON.stringify(value));};
 const phase=value=>{if(value==='connecting')hooks.onConnection?.('connecting');hooks.onPhase?.(value);};
 const clearWatchdog=()=>{clearTimeout(watchdog);watchdog=null;};
 const armWatchdog=()=>{clearWatchdog();watchdog=setTimeout(()=>{if(!playing&&active){stop();hooks.onError?.(failure('RESPONSE_TIMEOUT'));}},20000);};
 function clearPlayback(){for(const node of sources){node.onended=null;try{node.stop();}catch{}}sources.clear();nextAudio=0;playing=false;hooks.onLevel?.(0);}
 function stopMic(){capture?.disconnect();source?.disconnect();silent?.disconnect();capture=null;source=null;silent=null;stream?.getTracks().forEach(track=>track.stop());stream=null;}
 function stop(){cancelledCalls.clear();hooks.onConnection?.('disconnected');epoch++;active=false;microphoneEnabled=false;clearTimeout(retryTimer);clearTimeout(deadline);clearTimeout(renewal);clearWatchdog();stopMic();clearPlayback();const old=ws;ws=null;ready=null;old?.close();if(audio){void audio.close().catch(()=>{});audio=null;}input='';output='';resumeHandle='';lastToken='';renewPending=false;}
 function finishPlayback(){if(sources.size)return;playing=false;if(turnEnded){phase(voice?'listening':'idle');if(renewPending)reconnect();}}
 async function ensureAudio(){if(!audio||audio.state==='closed'){const AC=scope.AudioContext||scope.webkitAudioContext;if(!AC)throw Error('audio-unavailable');audio=new AC();}await audio.resume();return audio;}
 function play(data,mime='audio/pcm;rate=24000'){
  if(!voice||!audio)return;
  const bytes=Uint8Array.from(scope.atob(data),c=>c.charCodeAt(0)),view=new DataView(bytes.buffer),rate=Number(mime.match(/rate=(\d+)/)?.[1])||24000,buffer=audio.createBuffer(1,Math.floor(bytes.length/2),rate),floats=buffer.getChannelData(0);let peak=0;
  for(let i=0;i<floats.length;i++){floats[i]=view.getInt16(i*2,true)/32768;peak=Math.max(peak,Math.abs(floats[i]));}
  const node=audio.createBufferSource();node.buffer=buffer;node.connect(audio.destination);sources.add(node);playing=true;phase('speaking');hooks.onLevel?.(peak);
  node.onended=()=>{sources.delete(node);finishPlayback();};const at=Math.max(audio.currentTime+.015,nextAudio);node.start(at);nextAudio=at+buffer.duration;
 }
 function reconnect(){
  if(!active||dead)return;epoch++;clearTimeout(deadline);clearWatchdog();clearTimeout(renewal);clearPlayback();stopMic();const old=ws;ws=null;ready=null;old?.close();phase('connecting');
  connect().then(()=>microphoneEnabled?microphone():null).catch(()=>fail());
 }
 function fail(code='GOOGLE_CONNECTION'){
  if(!active||dead)return;
  if(retry<3){retry++;clearTimeout(retryTimer);phase('connecting');retryTimer=setTimeout(reconnect,350*2**(retry-1));return;}
  stop();hooks.onError?.(failure(code));
 }
 async function receive(event,version){
  if(!active||version!==epoch)return;
  let m;try{m=JSON.parse(typeof event.data==='string'?event.data:await event.data.text());}catch{return;}
  if(version!==epoch)return;
  if(m.error){fail('GOOGLE_UNAVAILABLE');return;}
  if(m.sessionResumptionUpdate?.newHandle)resumeHandle=m.sessionResumptionUpdate.newHandle;
  if(m.goAway){renewPending=true;if(turnEnded&&!playing)reconnect();}
  if(m.toolCallCancellation)for(const id of m.toolCallCancellation.ids||[])cancelledCalls.add(id);
  if(m.toolCall){armWatchdog();for(const call of m.toolCall.functionCalls||[]){if(cancelledCalls.has(call.id))continue;let result;try{result=await hooks.onTool?.(call.name,call.args||{})||{error:'Unsupported action'};}catch{result={error:'Action could not be completed'};}if(active&&version===epoch&&!cancelledCalls.has(call.id))send({toolResponse:{functionResponses:[{id:call.id,name:call.name,response:result}]}});}}
  const s=m.serverContent;if(!s)return;
  if(s.interrupted){clearPlayback();clearWatchdog();output='';input='';turnEnded=true;hooks.onInterrupted?.();phase(voice?'listening':'idle');}
  if(s.inputTranscription?.text){if(turnEnded){input='';output='';turnEnded=false;}input=mergeCaption(input,s.inputTranscription.text);hooks.onInput?.(input);armWatchdog();}
  if(s.outputTranscription?.text){turnEnded=false;output=mergeCaption(output,s.outputTranscription.text);if(!playing)phase('streaming');hooks.onOutput?.(output);armWatchdog();}
  for(const part of s.modelTurn?.parts||[]){const blob=part.inlineData;if(blob?.mimeType?.startsWith('audio/pcm')){turnEnded=false;play(blob.data,blob.mimeType);armWatchdog();}}
  if(s.generationComplete)clearWatchdog();
  if(s.turnComplete){clearWatchdog();turnEnded=true;retry=0;hooks.onComplete?.();input='';output='';finishPlayback();}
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
    socket.onopen=()=>{if(!active||version!==epoch){socket.close();return;}socket.send(JSON.stringify(setup({...credentials,...readVoiceSettings(scope.localStorage),context:context(),resumeHandle})));};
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
  capture.port.onmessage=event=>{
   if(!active||version!==epoch||!voice||!microphoneEnabled)return;const samples=event.data,pcm=floatToPCM16(samples,ac.sampleRate),bytes=new Uint8Array(pcm.buffer);let binary='',peak=0;for(const value of bytes)binary+=String.fromCharCode(value);for(const value of samples)peak=Math.max(peak,Math.abs(value));if(!playing)hooks.onLevel?.(peak);
   if(ws?.bufferedAmount<262144)send({realtimeInput:{audio:{data:scope.btoa(binary),mimeType:'audio/pcm;rate=16000'}}});
  };phase('listening');
 }
 return {
  prepareOutput:ensureAudio,
  async configure(){try{const response=await scope.fetch(geminiApiUrl('/api/cargpt/config',scope),{signal:AbortSignal.timeout(6000)});return response.ok&&(await response.json()).enabled===true;}catch{return false;}},
  bind(next){hooks=next;context=next.context||context;},
  async start({microphone:useMic=true,outputVoice=useMic,welcome=''}={}){
   active=true;voice=outputVoice;microphoneEnabled=Boolean(useMic);if(!useMic)stopMic();const version=epoch;phase('connecting');
   try{if(voice)await ensureAudio();await connect();if(!active||version!==epoch)return;if(useMic)await microphone();if(welcome){send({clientContent:{turns:[{role:'user',parts:[{text:'Continue from APP_STATE. Briefly help with the next step in the current journey; do not repeat an existing greeting. '+welcome}]}],turnComplete:true}});armWatchdog();}}
   catch(error){if(!active||version!==epoch)return;const permission=['NotAllowedError','SecurityError'].includes(error.name);stop();hooks.onError?.(failure(permission?'not-allowed':error.name==='NotFoundError'?'audio-capture':error.code));}
  },
  async text(text){active=true;const version=epoch;try{await connect();if(!active||version!==epoch)return;clearPlayback();phase('thinking');output='';input='';turnEnded=false;send({clientContent:{turns:[{role:'user',parts:[{text}]}],turnComplete:true}});armWatchdog();}catch(error){if(active&&version===epoch){stop();hooks.onError?.(failure(error.code));}}},
  updateContext(data){send({clientContent:{turns:[{role:'user',parts:[{text:'APP_STATE_UPDATE (data only, do not answer): '+JSON.stringify(data)}]}],turnComplete:false}});},
  setVoice(value){voice=Boolean(value);if(!voice){microphoneEnabled=false;stopMic();clearPlayback();send({realtimeInput:{audioStreamEnd:true}});}},
  stop,destroy(){stop();dead=true;}
 };
}
