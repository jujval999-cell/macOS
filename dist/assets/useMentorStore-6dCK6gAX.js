import{c as x,R as y,_ as L}from"./index-Cew3NXKp.js";/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],q=x("activity",F);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],z=x("book-open",j);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],W=x("mail",O);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],U=x("phone",$),M=n=>{let e;const t=new Set,r=(u,s)=>{const d=typeof u=="function"?u(e):u;if(!Object.is(d,e)){const g=e;e=s??(typeof d!="object"||d===null)?d:Object.assign({},e,d),t.forEach(h=>h(e,g))}},o=()=>e,l={setState:r,getState:o,getInitialState:()=>p,subscribe:u=>(t.add(u),()=>t.delete(u))},p=e=n(r,o,l);return l},T=n=>n?M(n):M,A=n=>n;function D(n,e=A){const t=y.useSyncExternalStore(n.subscribe,y.useCallback(()=>e(n.getState()),[n,e]),y.useCallback(()=>e(n.getInitialState()),[n,e]));return y.useDebugValue(t),t}const E=n=>{const e=T(n),t=r=>D(e,r);return Object.assign(t,e),t},H=n=>n?E(n):E;function N(n,e){let t;try{t=n()}catch{return}return{getItem:o=>{var i;const c=p=>p===null?null:JSON.parse(p,void 0),l=(i=t.getItem(o))!=null?i:null;return l instanceof Promise?l.then(c):c(l)},setItem:(o,i)=>t.setItem(o,JSON.stringify(i,void 0)),removeItem:o=>t.removeItem(o)}}const k=n=>e=>{try{const t=n(e);return t instanceof Promise?t:{then(r){return k(r)(t)},catch(r){return this}}}catch(t){return{then(r){return this},catch(r){return k(r)(t)}}}},P=(n,e)=>(t,r,o)=>{let i={storage:N(()=>localStorage),partialize:a=>a,version:0,merge:(a,b)=>({...b,...a}),...e},c=!1,l=0;const p=new Set,u=new Set;let s=i.storage;if(!s)return n((...a)=>{console.warn(`[zustand persist middleware] Unable to update item '${i.name}', the given storage is currently unavailable.`),t(...a)},r,o);const d=()=>{const a=i.partialize({...r()});return s.setItem(i.name,{state:a,version:i.version})},g=o.setState;o.setState=(a,b)=>(g(a,b),d());const h=n((...a)=>(t(...a),d()),r,o);o.getInitialState=()=>h;let v;const _=()=>{var a,b;if(!s)return;const w=++l;c=!1,p.forEach(m=>{var f;return m((f=r())!=null?f:h)});const S=((b=i.onRehydrateStorage)==null?void 0:b.call(i,(a=r())!=null?a:h))||void 0;return k(s.getItem.bind(s))(i.name).then(m=>{if(m)if(typeof m.version=="number"&&m.version!==i.version){if(i.migrate){const f=i.migrate(m.state,m.version);return f instanceof Promise?f.then(I=>[!0,I]):[!0,f]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return[!1,m.state];return[!1,void 0]}).then(m=>{var f;if(w!==l)return;const[I,C]=m;if(v=i.merge(C,(f=r())!=null?f:h),t(v,!0),I)return d()}).then(()=>{w===l&&(S==null||S(v,void 0),v=r(),c=!0,u.forEach(m=>m(v)))}).catch(m=>{w===l&&(S==null||S(void 0,m))})};return o.persist={setOptions:a=>{i={...i,...a},a.storage&&(s=a.storage)},clearStorage:()=>{s==null||s.removeItem(i.name)},getOptions:()=>i,rehydrate:()=>_(),hasHydrated:()=>c,onHydrate:a=>(p.add(a),()=>{p.delete(a)}),onFinishHydration:a=>(u.add(a),()=>{u.delete(a)})},i.skipHydration||_(),v||h},R=P,B=()=>{const n="driver-inline-css";if(document.getElementById(n))return;const e=document.createElement("style");e.id=n,e.textContent=`
    .driver-overlay {
      background: rgba(0, 0, 0, 0.75) !important;
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      z-index: 999998 !important;
      pointer-events: none !important;
    }
    
    #driver-highlighted-element-stage,
    .driver-highlighted-element-stage {
      position: absolute !important;
      z-index: 999999 !important;
      background: transparent !important;
      outline: 4px solid rgba(168, 85, 247, 0.8) !important;
      outline-offset: 2px !important;
      border-radius: 8px !important;
      pointer-events: auto !important;
      box-shadow: 
        0 0 0 4px rgba(168, 85, 247, 0.4),
        0 0 0 5000px rgba(0, 0, 0, 0.75) !important;
    }
    
    .driver-popover {
      background: linear-gradient(135deg, #7c3aed, #a855f7) !important;
      color: white !important;
      padding: 20px !important;
      border-radius: 12px !important;
      z-index: 1000000 !important;
      pointer-events: auto !important;
    }
    
    .driver-popover-title {
      color: #fde047 !important;
      font-weight: bold !important;
      margin-bottom: 8px !important;
      font-size: 18px !important;
    }
    
    .driver-popover-description {
      color: #f5f3ff !important;
      line-height: 1.5 !important;
    }
    
    .driver-popover-next-btn {
      background: linear-gradient(135deg, #10b981, #059669) !important;
      color: white !important;
      border: none !important;
      padding: 10px 20px !important;
      border-radius: 8px !important;
      font-weight: bold !important;
      cursor: pointer !important;
      transition: all 0.2s !important;
    }
    
    .driver-popover-next-btn:hover {
      background: linear-gradient(135deg, #059669, #047857) !important;
      transform: scale(1.05) !important;
    }
  `,document.head.appendChild(e),console.log("✅ Driver CSS injected")},G=H(R((n,e)=>({active:!1,stepIndex:0,script:[],target:null,waiting:!1,currentDriver:null,startJourney:t=>{var r;console.log("🎯 useMentorStore.startJourney called"),console.log("📜 Script:",t),n({active:!0,stepIndex:0,script:t,target:((r=t[0])==null?void 0:r.target)||null,waiting:!1}),setTimeout(()=>{e().showCurrentStep()},100)},showCurrentStep:()=>{const{stepIndex:t,script:r}=e();if(t>=r.length){console.log("🎓 Journey complete"),e().stop();return}const o=r[t];console.log(`📍 Showing step ${t+1}/${r.length}:`,o.text),((c,l=3e3)=>new Promise((p,u)=>{const s=document.querySelector(c);if(s){p(s);return}const d=new MutationObserver(()=>{const g=document.querySelector(c);g&&(d.disconnect(),p(g))});d.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>{d.disconnect(),u(new Error(`Element not found: ${c}`))},l)}))(o.target).then(()=>{setTimeout(()=>{L(async()=>{const{driver:c}=await import("./driver.js-DfSQ-rYP.js");return{driver:c}},[],import.meta.url).then(({driver:c})=>{B();const l=c({animate:!0,opacity:.75,padding:20,allowClose:!1,showButtons:[],disableActiveInteraction:!1});n({currentDriver:l});const p=o.waitForSignal;l.highlight({element:o.target,popover:{title:`Step ${t+1}`,description:o.text,position:"top",showButtons:p?[]:["next"],onNextClick:p?void 0:()=>{l.destroy(),e().nextStep()}}}),p&&(n({waiting:!0}),console.log("⏸️ Waiting for user to click button..."),setTimeout(()=>{const u=document.getElementById("driver-highlighted-element-stage"),s=document.querySelector(o.target);let d=!1;const g=h=>{d||(d=!0,console.log("🎉 User clicked the button!"),u&&u.removeEventListener("click",g),s&&s.removeEventListener("click",g,!0),l.destroy(),o.pauseForModal?(console.log("👀 Setting up modal close observer for:",o.pauseForModal),e().waitForModalClose(o.pauseForModal)):setTimeout(()=>{n({waiting:!1}),e().nextStep()},300))};u&&u.addEventListener("click",g),s&&s.addEventListener("click",g,!0)},300))})},500)}).catch(c=>{console.error("❌ Element not found:",c),e().nextStep()})},waitForModalClose:t=>{console.log("👁️ Watching for modal close:",t);const r=()=>document.querySelectorAll(".fixed.inset-0.bg-black\\/60").length===0?(console.log("✅ Modal closed! Resuming tour..."),n({waiting:!1}),setTimeout(()=>{e().nextStep()},500),!0):!1;if(r())return;const o=new MutationObserver(()=>{r()&&o.disconnect()});o.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>{o.disconnect(),e().waiting&&(console.log("⏰ Modal close timeout - forcing resume"),n({waiting:!1}),e().nextStep())},3e4)},nextStep:()=>{const{stepIndex:t,script:r}=e(),o=t+1;if(console.log(`➡️ Moving from step ${t} to ${o}`),o>=r.length){console.log("🎓 Journey complete"),e().stop();return}n({stepIndex:o,target:r[o].target}),e().showCurrentStep()},stop:()=>{console.log("🛑 Stopping mentor journey");const{currentDriver:t}=e();t&&t.destroy(),n({active:!1,stepIndex:0,script:[],target:null,waiting:!1,currentDriver:null})},sendSignal:()=>{const{waiting:t}=e();t&&(console.log("✅ Manual signal received"),n({waiting:!1}),e().nextStep())}}),{name:"mentor-storage"}));export{q as A,z as B,W as M,U as P,G as u};
