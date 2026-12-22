export class DomLab {
  constructor(holder,onEvent=()=>{}) { this.holder=holder;this.onEvent=onEvent;this.number=0; }
  async run(mission,code,testing=false) {
    if(this.pending){clearTimeout(this.pending.timer);this.pending.reject(Error('Preview replaced'));}
    this.number++;const own=this.number,token=crypto.randomUUID();
    const frame=document.createElement('iframe');frame.title='Interactive interface for '+mission.title;frame.setAttribute('sandbox','allow-scripts allow-forms');this.holder.replaceChildren(frame);this.frame=frame;frame.addEventListener('load',()=>{if(testing)frame.focus();});
    this.listener&&window.removeEventListener('message',this.listener);
    const promise=new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{if(own===this.number)this.pending=null;reject(Error('The preview did not finish. Reset the code and try again.'));},7000);this.pending={reject,timer};
      this.listener=event=>{const message=event.data;if(event.source!==frame.contentWindow||message?.token!==token)return;if(message.type==='ready'){clearTimeout(timer);this.pending=null;resolve(message);}if(message.type==='events')this.onEvent(message.events);};window.addEventListener('message',this.listener);
    });
    const [css]=await Promise.all([fetch(new URL('../practice.css',import.meta.url)).then(r=>r.text())]);
    const data=JSON.stringify({html:mission.html,code,checks:mission.checks,testing,token}).replace(/</g,'\\u003c');
    frame.srcdoc=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';script-src 'unsafe-inline' 'unsafe-eval';style-src 'unsafe-inline';form-action 'none';connect-src 'none'"><style>${css}</style></head><body><main id="app"></main><p id="runtimeError" role="status" class="error"></p><script>(${frameBoot.toString()})(${data})</script></body></html>`;
    return promise;
  }
}
function frameBoot(payload) {
  const {html,code,checks,testing,token}=payload,results=[],errors=[],events=[];
  const send=(type,data)=>parent.postMessage({token,type,...data},'*');
  const app=document.querySelector('#app');app.innerHTML=html;
  window.addEventListener('error',event=>{errors.push(event.message);document.querySelector('#runtimeError').textContent=event.message;});
  for(const type of ['click','input','change','submit','keydown'])document.addEventListener(type,event=>{const target=event.target;events.push(type+' → '+(target.id?'#'+target.id:target.tagName.toLowerCase()));if(events.length>12)events.shift();send('events',{events:[...events]});},true);
  const check=(name,passed)=>results.push({name,passed:Boolean(passed)});
  const find=selector=>{const node=document.querySelector(selector);if(!node)throw Error('Missing element: '+selector);return node;};
  const click=selector=>find(selector).click();
  const type=(selector,value)=>{const node=find(selector);node.value=value;node.dispatchEvent(new Event('input',{bubbles:true}));};
  const submit=selector=>find(selector).requestSubmit();
  const text=selector=>find(selector).textContent;
  const visible=selector=>[...document.querySelectorAll(selector)].filter(node=>!node.hidden);
  const key=(selector,key)=>find(selector).dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
  const tick=()=>new Promise(resolve=>setTimeout(resolve,30));
  (async()=>{
    try {new Function('"use strict";\n'+code)();}
    catch(error){errors.push(error.name+': '+error.message);document.querySelector('#runtimeError').textContent=errors.at(-1);}
    if(testing){
      await tick();
      if(!errors.length)try{const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;await new AsyncFunction('check','click','type','submit','text','visible','key','tick','"use strict";\n'+checks)(check,click,type,submit,text,visible,key,tick);}catch(error){results.push({name:'Interaction checks completed',passed:false,error:error.name+': '+error.message});}
      results.push({name:'No runtime errors',passed:errors.length===0,error:errors.join('; ')});
    }
    send('ready',{results,errors});
  })();
}
