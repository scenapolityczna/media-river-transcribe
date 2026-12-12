class CapturePCM extends AudioWorkletProcessor {
 constructor(){super();this.buf=new Float32Array(4096);this.pos=0}
 process(inputs){const channels=inputs[0];if(!channels?.length)return true;for(let i=0;i<channels[0].length;i++){let x=0;for(const c of channels)x+=c[i];this.buf[this.pos++]=x/channels.length;if(this.pos===this.buf.length){this.port.postMessage(this.buf,[this.buf.buffer]);this.buf=new Float32Array(4096);this.pos=0}}return true}
}
registerProcessor('capture-pcm',CapturePCM);
