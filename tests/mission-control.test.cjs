/* Node-only deterministic test: simulates DOM events and cloud responses. Not browser/layout QA. */
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8");
const html=read("index.html");
let passed=0;const test=(name,condition)=>{assert.ok(condition,name);console.log("PASS",name);passed++};
class El{
 constructor(id="",dataset={}){this.id=id;this.dataset=dataset;this.attrs={};this.listeners={};this.style={};this.children=[];this.hidden=false;this.open=false;this.value="";this.textContent="";this.classList={add(){},remove(){},toggle(){}};this.checked=false;this.disabled=false;this.href="";}
 addEventListener(e,cb){(this.listeners[e]??=[]).push(cb)}
 async fire(e){for(const cb of this.listeners[e]||[])await cb({target:this,preventDefault(){}})}
 click(){return this.fire("click")}
 setAttribute(k,v){this.attrs[k]=v;if(k==="open")this.open=true}
 getAttribute(k){return this.attrs[k]}
 removeAttribute(k){delete this.attrs[k];if(k==="open")this.open=false}
 append(...x){this.children.push(...x)}
 replaceChildren(...x){this.children=x}
 focus(){document.activeElement=this}
 showModal(){this.open=true}
 close(){this.open=false;this.fire("close")}
 setCustomValidity(v){this.validation=v}
 reportValidity(){this.reported=true}
 querySelectorAll(q){return selectors(q,this)}
 querySelector(q){return selectors(q,this)[0]||null}
}
const ids=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new El(m[1])]));
const $=id=>ids.get(id)||null;
const button=(key,val)=>new El("",{[key]:val});
const roles=["pm","ai","tech","data"].map(v=>button("role",v));
const demos=["campaign","fleet","quality"].map(v=>button("demoLaunch",v)), protos=["campaign","fleet","quality"].map(v=>button("prototype",v)), panels=["campaign","fleet","quality"].map(v=>button("panel",v)), samples=["pm","ai","tech","data"].map(v=>button("sample",v)), tours=[new El()],close=[new El()],radios=["fast","efficient"].map(v=>{const e=new El();e.value=v;return e});
const lensDemo=$("mc-role-demo");lensDemo.dataset.demoLaunch="campaign";
function selectors(q,scoped){
 if(q==="[data-role]")return roles;if(q==="[data-demo-launch]")return [...demos,lensDemo];if(q==="[data-prototype]")return protos;if(q==="[data-panel]")return panels;
 if(q==="[data-sample]")return samples;if(q==="[data-tour-open]")return tours;if(q==="[data-close-dialog]")return close;
 if(q==="[name=route]")return radios;if(q.startsWith("[data-demo-launch="))return demos.filter(b=>q.includes(b.dataset.demoLaunch));
 return [];
}
const document={getElementById:$,querySelectorAll:selectors,querySelector:q=>selectors(q)[0]||null,createElement:()=>new El(),body:new El(),documentElement:new El(),activeElement:new El(),addEventListener(){}};
const defaults={"campaign-goal":"activation","campaign-confidence":"82","vehicle-type":"diesel","fleet-charge":"35","record-select":"a","rice-feature":"onboarding","rice-reach":"800","rice-impact":"2","rice-confidence":"80","rice-effort":"2","traffic":"10000","uplift":"3"};
Object.entries(defaults).forEach(([id,v])=>$(id).value=v);radios[0].checked=true;
let fetched=0,mode="success",copy="";
const ctx=vm.createContext({document,location:{href:"https://example.invalid/index.html",search:""},URL,URLSearchParams,HTMLElement:El,matchMedia:()=>({matches:true}),window:{},navigator:{clipboard:{writeText:async t=>{copy=t}}},fetch:async(url,options)=>{fetched++;if(mode==="fail")return {ok:false,status:503};return{ok:true,json:async()=>({answer:"Mock reply from cloud",source:"ai"})}},AbortController,setTimeout,clearTimeout,Intl,console});
vm.runInContext(read("js/pm-studio.js"),ctx);
vm.runInContext(read("js/mission-control.js"),ctx);
(async()=>{
 for(const role of roles){await role.click();test("Hiring lens "+role.dataset.role,role.getAttribute("aria-pressed")==="true"&&$("mc-role-title").textContent.length>0);}
 await tours[0].click();test("Tour opens",$("mc-tour").open);
 for(let i=2;i<=5;i++){await $("mc-tour-next").click();test("Tour step "+i,$("mc-tour-counter").textContent===i+" / 5")}
 await $("mc-tour-back").click();test("Tour back",$("mc-tour-counter").textContent==="4 / 5");await $("mc-tour-next").click();await $("mc-tour-next").click();test("Tour finishes",!$("mc-tour").open);
 await demos[0].click();test("Campaign opens",$("mc-demo").open&&$("mc-demo-title").textContent==="Campaign Studio"&&!panels[0].hidden);
 $("campaign-confidence").value="50";await $("campaign-confidence").fire("input");test("Low-confidence fallback",$("recommendation-mode").textContent==="Rules fallback");
 await $("accept-rec").click();test("Campaign accepts draft",$("campaign-feedback").textContent.includes("accepted into draft"));
 await demos[1].click();test("Fleet opens",!panels[1].hidden&&$("mc-demo-title").textContent==="Fleet Control");
 $("vehicle-type").value="ev";await $("vehicle-type").fire("change");await $("confirm-route").click();test("Fleet rejects insufficient reserve",$("fleet-feedback").textContent.includes("cannot be confirmed"));radios[0].checked=false;radios[1].checked=true;await $("confirm-route").click();test("Fleet valid reserve",$("fleet-feedback").textContent.includes("14%"));
 await demos[2].click();test("Quality opens",!panels[2].hidden&&$("mc-demo-title").textContent==="Data Quality Desk");
 await $("approve-record").click();test("Invalid record blocked",$("quality-feedback").textContent.includes("Approval blocked"));$("record-select").value="c";await $("record-select").fire("change");await $("approve-record").click();test("Valid record approved",$("quality-feedback").textContent.includes("Approved in prototype"));
 for(const sample of samples){await sample.click();await $("mc-analyze").click();test("Matcher sample "+sample.dataset.sample,!$("mc-match-result").hidden&&$("mc-match-list").children.length>2)}
 test("No automatic cloud request",fetched===0);
 await $("mc-copy").click();test("Copy summary",copy.includes("portfolio evidence comparison")&&copy.includes("Not a hiring-fit score"));
 await $("mc-ai-explain").click();test("AI mock success",$("mc-ai-result").textContent.includes("Mock reply"));mode="fail";await $("mc-ai-explain").click();test("AI mock failure preserves results",$("mc-ai-result").textContent.includes("unavailable")&&!$("mc-match-result").hidden);
 await $("mc-clear").click();test("Clear resets",$("mc-match-result").hidden);
 $("mc-jd").value="<script>alert(1)</script> quantum computing";await $("mc-jd").fire("input");await $("mc-analyze").click();test("Unknown input gives no unsupported matches",$("mc-coverage").textContent==="0 of 0"&&!$("mc-unrecognized").hidden);
 $("rice-reach").value="1000";await $("rice-reach").fire("input");test("RICE still updates",$("rice-score").textContent==="800");
 $("traffic").value="20000";await $("traffic").fire("input");test("Growth still updates",$("extra-orders").textContent==="297");
 console.log("TOTAL",passed,"simulated interaction checks passed");
})().catch(e=>{console.error(e);process.exitCode=1});
