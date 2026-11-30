import {useEffect,useRef} from "react";
declare global{interface Window{turnstile?:{render:(el:HTMLElement,options:{sitekey:string;callback:(token:string)=>void;"expired-callback":()=>void;"error-callback":()=>void;theme?:"light"|"dark"})=>string;remove:(id:string)=>void;reset:(id:string)=>void;}}}
const SITE_KEY=import.meta.env.VITE_TURNSTILE_SITE_KEY||"";
export default function TurnstileCaptcha({onToken}:{onToken:(token:string)=>void}){
 const host=useRef<HTMLDivElement>(null);const widget=useRef<string|null>(null);
 useEffect(()=>{
  onToken("");if(!SITE_KEY||!host.current)return;let cancelled=false;let script:HTMLScriptElement|null=null;
  const render=()=>{if(!cancelled&&host.current&&window.turnstile&&!widget.current)widget.current=window.turnstile.render(host.current,{sitekey:SITE_KEY,theme:"dark",callback:onToken,"expired-callback":()=>onToken(""),"error-callback":()=>onToken("")});};
  if(window.turnstile)render();else{
   script=document.querySelector<HTMLScriptElement>('script[data-turnstile="true"]');
   if(!script){script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;script.defer=true;script.dataset.turnstile="true";document.head.appendChild(script);}
   script.addEventListener("load",render);script.addEventListener("error",()=>onToken(""));if(window.turnstile)render();
  }
  return()=>{cancelled=true;script?.removeEventListener("load",render);if(widget.current&&window.turnstile){window.turnstile.remove(widget.current);widget.current=null;}};
 },[onToken]);
 if(!SITE_KEY)return <p className="form-error" role="alert">CAPTCHA site key is not configured. Set VITE_TURNSTILE_SITE_KEY in the frontend deployment.</p>;
 return <div className="captcha-wrap"><span className="captcha-label">Security verification</span><div ref={host}/></div>;
}
