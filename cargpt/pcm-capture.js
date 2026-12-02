// Capture only; recognition and VAD belong to Gemini Live, not Web Speech.
class CarGPTCapture extends AudioWorkletProcessor {
 constructor(){super();this.samples=[];}
 process(inputs){
  const channel=inputs[0]?.[0];if(channel){this.samples.push(...channel);if(this.samples.length>=4096){this.port.postMessage(new Float32Array(this.samples));this.samples=[];}}
  return true;
 }
}
registerProcessor('cargpt-capture',CarGPTCapture);
