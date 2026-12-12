let pipe;
self.onmessage=async({data:d})=>{try{
if(d.type==='load'){
 const {pipeline,env}=await import('./vendor/transformers.min.js');
 env.allowLocalModels=true;env.allowRemoteModels=false;env.localModelPath=new URL('./models/',self.location.href).href;env.useBrowserCache=true;
 env.backends.onnx.wasm.wasmPaths=new URL('./vendor/',self.location.href).href;
 env.backends.onnx.wasm.numThreads=1;
 const options={dtype:'q8',progress_callback:p=>{if(p.status==='progress'){self.postMessage({type:'progress',message:'Ładowanie '+(p.file||'modelu')+' · '+Math.round(p.progress||0)+'%'})}}};
 const model='Xenova/whisper-'+(d.model==='small'?'small':'base');
 if(d.device==='auto'&&navigator.gpu){try{pipe=await pipeline('automatic-speech-recognition',model,{...options,device:'webgpu'})}catch(e){self.postMessage({type:'progress',message:'GPU niedostępne — przełączam na CPU.'})}}
 if(!pipe)pipe=await pipeline('automatic-speech-recognition',model,{...options,device:'wasm'});
 self.postMessage({type:'ready'});
}else if(d.type==='audio'){
 const out=await pipe(d.audio,{language:'polish',task:'transcribe',return_timestamps:false});
 self.postMessage({type:'result',text:out.text||'',from:d.from,to:d.to});
}
}catch(e){self.postMessage({type:'error',message:'Whisper: '+(e.message||String(e))})}};
