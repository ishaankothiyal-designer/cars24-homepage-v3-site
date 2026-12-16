const contextualClips={
 search:'listings',refine:'listings',
 emi:'payment',loan:'payment',
 inspection:'times',drive:'times',
};
// These recordings use the same Gemini Indian English locale as spoken replies.
const recordedEnglishVoices=new Set(['Sulafat','Achernar','Aoede','Charon','Kore','Puck','Zephyr']);

function clipUrls(voice,language,kind){
 const base='./assets/progress/'+voice.toLowerCase()+'-';
 if(language==='hi')return voice==='Sulafat'?[base+'check-hi.mp3']:[];
 if(!['automatic','en'].includes(language)||!recordedEnglishVoices.has(voice))return [];
 const specific=voice==='Sulafat'&&contextualClips[kind];
 return [...(specific?[base+specific+'.mp3']:[]),base+'check.mp3'];
}

export function createProgressAudio({scope,getAudio}){
 const clips=new Map();
 const urlList=settings=>new Set([
  ...clipUrls(settings.voice,settings.language),
  ...Object.keys(contextualClips).flatMap(kind=>clipUrls(settings.voice,settings.language,kind)),
  ...(settings.language==='automatic'?clipUrls(settings.voice,'hi'):[]),
 ]);
 return {
  preload(settings){
   const audio=getAudio();
   if(!audio?.decodeAudioData)return;
   for(const asset of urlList(settings)){
    if(clips.has(asset))continue;
    clips.set(asset,null);
    void scope.fetch(new URL(asset,import.meta.url)).then(response=>{
     if(!response.ok)throw Error('Audio clip is unavailable');
     return response.arrayBuffer();
    }).then(bytes=>audio.decodeAudioData(bytes)).then(buffer=>clips.set(asset,buffer))
     .catch(()=>clips.delete(asset));
   }
  },
  play({voice,language,kind},onEnd){
   const audio=getAudio();
   const buffer=clipUrls(voice,language,kind).map(asset=>clips.get(asset)).find(Boolean);
   if(!buffer||audio?.state!=='running')return;
   const source=audio.createBufferSource();
   source.buffer=buffer;
   source.connect(audio.destination);
   source.onended=()=>{source.disconnect();onEnd();};
   source.start();
   return ()=>{source.onended=null;source.stop();source.disconnect();};
  },
 };
}

// A clip is played only if it has already decoded. Filler never enters a
// Gemini turn, chat history, or the microphone stream.
export function createProgressSpeech({play,muteInput,schedule,cancel,delay=300}){
 let pending=null,lastAnnounced=null;

 function release(turn){
  if(!turn.stopPlayback)return;
  turn.stopPlayback=null;
  muteInput(false);
  turn.afterPlayback?.();
 }
 function stop(){
  const turn=pending;
  if(!turn)return;
  pending=null;
  turn.afterPlayback=null;
  if(turn.timer!==null)cancel(turn.timer);
  turn.stopPlayback?.();
  release(turn);
 }

 return {
  update(request,options){
   if(pending?.request===request){pending.options=options;return;}
   stop();
   if(!request||request===lastAnnounced)return;
   const turn={request,options,timer:null,stopPlayback:null};
   pending=turn;
   turn.timer=schedule(()=>{
    if(pending!==turn)return;
    turn.timer=null;
    turn.stopPlayback=play(turn.options,()=>release(turn));
    if(!turn.stopPlayback)return;
    lastAnnounced=request;
    muteInput(true);
   },delay);
  },
  finish(afterPlayback){
   if(!pending)return false;
   if(pending.timer!==null){cancel(pending.timer);pending.timer=null;}
   if(!pending.stopPlayback)return false;
   if(afterPlayback)pending.afterPlayback=afterPlayback;
   return true;
  },
  stop,
 };
}
