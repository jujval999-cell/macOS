import{c as d,b as w,a as L,i as D,t as x,g as I,d as f,E as _}from"./index-Cew3NXKp.js";/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],O=d("chevron-left",M);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],T=d("circle-check",N);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],z=d("circle",S);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],F=d("pen-line",$);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],H=d("save",j);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]],J=d("timer",E),U={apiKey:"AIzaSyBNCXIOAX2HUdeLvUxkTJh7DVbv8JU485s",authDomain:"goalgrid-c5e9c.firebaseapp.com",databaseURL:"https://goalgrid-c5e9c-default-rtdb.firebaseio.com",projectId:"goalgrid-c5e9c",storageBucket:"goalgrid-c5e9c.firebasestorage.app",messagingSenderId:"544004357501",appId:"1:544004357501:web:4b81a3686422b28534e014",measurementId:"G-BJQMLK9JJ1"},b=I().length?x():D(U),B=w(b),C=L(b);async function P(u){var p;try{console.log("🔍 Fetching lessons for user:",u);const a=f(C,"users",u,"datedcourses"),r=await _(a);if(r.empty)return console.error("❌ No courses found"),console.log("📍 Path checked: users/"+u+"/datedcourses"),[];console.log("📦 Found",r.docs.length,"document(s)");let l=null,n="";for(const e of r.docs){console.log("📄 Checking document:",e.id);const s=e.data();if(console.log("📊 Document keys:",Object.keys(s)),s.task_overview&&s.task_overview.days){l=s,n=e.id,console.log("✅ Found valid task_overview in document:",e.id);break}else console.log("⚠️  Document",e.id,"has no valid task_overview"),console.log("   - Has task_overview?",!!s.task_overview),console.log("   - Has days array?",!!((p=s.task_overview)!=null&&p.days))}if(!l)return console.error("❌ No valid task_overview found in any document"),[];console.log("✅ Using document:",n),console.log("✅ Days found:",l.task_overview.days.length);const k=l.task_completion||{},y=l.task_overview.days.map((e,s)=>{var c;console.log(`📝 Day ${e.day}: ${e.title} (${((c=e.tasks)==null?void 0:c.length)||0} tasks)`);const g=k[e.day]||{},m=(e.tasks||[]).map(t=>({task_number:t.task_number,description:t.description,done:g[t.task_number]||!1})),v=m.length>0&&m.every(t=>t.done);let o=!0;if(s>0){const i=k[s];o=i&&Object.keys(i).length>=3&&Object.values(i).every(h=>h===!0)}return{id:e.day,day:e.day,date:e.date,title:e.title,tasks:m,completed:e.completed||v,locked:s>0&&!o}});return console.log("✅ Successfully loaded",y.length,"lessons"),y}catch(a){return console.error("❌ Error in fetchUserLessons:",a),[]}}async function R(u){var p;try{const a=f(C,"users",u,"datedcourses"),r=await _(a);if(r.empty)return{completedLessons:0,totalLessons:0,xpEarned:0,streak:0,timeInvested:"0h"};const n=r.docs[0].data();if(!((p=n.task_overview)!=null&&p.days))return{completedLessons:0,totalLessons:0,xpEarned:0,streak:0,timeInvested:"0h"};const k=n.task_overview.days.length,y=n.task_completion||{};let e=0;n.task_overview.days.forEach(o=>{const c=y[o.day]||{},t=o.tasks.length;Object.values(c).filter(h=>h===!0).length===t&&e++});const s=e*150;let g=0;for(let o=1;o<=k;o++){const c=y[o]||{};if(Object.keys(c).length===3&&Object.values(c).every(i=>i===!0))g++;else break}const v=`${(e*30/60).toFixed(1)}h`;return{completedLessons:e,totalLessons:k,xpEarned:s,streak:g,timeInvested:v}}catch(a){return console.error("❌ Error getting user stats:",a),{completedLessons:0,totalLessons:0,xpEarned:0,streak:0,timeInvested:"0h"}}}export{O as C,F as P,H as S,J as T,T as a,z as b,B as c,C as d,P as f,R as g};
