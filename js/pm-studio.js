/* Product studio: all calculations are in-browser, no customer data or backend. */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const text = (id, value) => { if ($(id)) $(id).textContent = value; };
const format = n => new Intl.NumberFormat("en-IN").format(n);
const feedback = (id, message, alert = false) => {const el=$(id);if(!el)return;el.textContent=message;el.classList.toggle("alert",alert);};
const lenses = {
 pm:{tag:"Product ownership",title:"From problem to roadmap",description:"See how I translate user needs into product requirements, backlog decisions and outcomes.",metric:"~15%",label:"Lower average fleet trip times",source:"Solera · Resume-reported contribution",url:"solera.html",demo:"fleet",demoText:"Try the fleet prototype ↗"},
 ai:{tag:"AI product judgment",title:"AI that earns user trust",description:"Compare ML and rules-based approaches, define fallback behavior and measure whether recommendations help users.",metric:"18%",label:"Higher AI feature adoption",source:"Acoustic · Resume-reported outcome",url:"acoustic.html",demo:"campaign",demoText:"Try the AI prototype ↗"},
 data:{tag:"Data product ownership",title:"Make data trustworthy and useful",description:"Translate behavioral insights into governed KPIs, validation rules and prioritized data product improvements.",metric:"5M+",label:"Behavior records analyzed",source:"Rwazi · Resume-reported analysis scale",url:"rwazi.html",demo:"quality",demoText:"Try the quality prototype ↗"}
};
function selectPrototype(name) {
  if (!all("[data-panel]").some(el=>el.dataset.panel===name)) return;
  all("[data-prototype]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.prototype===name)));
  all("[data-panel]").forEach(el=>el.hidden=el.dataset.panel!==name);
}
all("[data-lens]").forEach(btn=>btn.addEventListener("click",()=>{
 const data=lenses[btn.dataset.lens];if(!data)return;
 all("[data-lens]").forEach(item=>item.setAttribute("aria-pressed",String(item===btn)));
 for(const key of ["tag","title","description","metric","label","source"]) text("lens-"+key,data[key]);
 $("lens-case").href=data.url;$("lens-demo").dataset.openPrototype=data.demo;$("lens-demo").textContent=data.demoText;
}));
all("[data-prototype]").forEach(btn=>btn.addEventListener("click",()=>selectPrototype(btn.dataset.prototype)));
all("[data-open-prototype]").forEach(link=>link.addEventListener("click",()=>selectPrototype(link.dataset.openPrototype)));
const prototypeParam=new URLSearchParams(location.search).get("prototype");if(prototypeParam)selectPrototype(prototypeParam);
// AI workflow: low-confidence fallback, human confirmation.
const recommendations={activation:["Welcome journey for new users","Target users who completed signup but have not reached their first meaningful action."],retention:["Re-engagement journey","Target inactive users who consented to communications; avoid over-messaging."],expansion:["Relevant feature education","Introduce an advanced feature to active accounts with demonstrated need."]};
function renderCampaign(){
 if(!$("campaign-goal"))return;
 const goal=$("campaign-goal").value,c=Number($("campaign-confidence").value),[title,reason]=recommendations[goal],fallback=c<65;
 text("confidence-value",c+"%");text("recommendation-mode",fallback?"Rules fallback":"AI suggestion");
 text("confidence-chip",c+"% simulated confidence");
 text("recommendation-title",fallback?"Rules-based "+title.toLowerCase():title);
 text("recommendation-reason",(fallback?"Low model confidence. Use approved rules and request review. ":"")+reason);
 feedback("campaign-feedback","No action taken. A campaign must still be reviewed before launch.");
}
if($("campaign-goal")){
 $("campaign-goal").addEventListener("change",renderCampaign);$("campaign-confidence").addEventListener("input",renderCampaign);
 $("accept-rec").addEventListener("click",()=>feedback("campaign-feedback","Suggestion accepted into draft. Review content, consent and audience before launch; exposure and acceptance would be recorded."));
 $("dismiss-rec").addEventListener("click",()=>feedback("campaign-feedback","Suggestion dismissed. Continue manual setup; dismissal would be recorded for future evaluation."));
 renderCampaign();
}
function renderFleet(){if(!$("vehicle-type"))return;const ev=$("vehicle-type").value==="ev";$("fleet-charge").disabled=!ev;text("charge-value",ev?$("fleet-charge").value+"%":"N/A");feedback("fleet-feedback",ev?"Select a route and confirm. Demo requires 10% EV reserve after the trip.":"Select a diesel route and confirm. ETA is illustrative.");}
if($("vehicle-type")){
 $("vehicle-type").addEventListener("change",renderFleet);$("fleet-charge").addEventListener("input",renderFleet);all("[name=route]").forEach(e=>e.addEventListener("change",renderFleet));
 $("confirm-route").addEventListener("click",()=>{
 const route=all("[name=route]").find(e=>e.checked)?.value||"fast",use=route==="fast"?32:21,ev=$("vehicle-type").value==="ev",reserve=Number($("fleet-charge").value)-use;
 if(ev&&reserve<10)feedback("fleet-feedback","Route cannot be confirmed: insufficient simulated battery reserve. Choose another route or change the charging plan.",true);
 else feedback("fleet-feedback",(route==="fast"?"Direct":"Efficient")+" route confirmed in prototype. "+(ev?"Estimated arrival reserve: "+reserve+"%.":"Estimated duration: "+(route==="fast"?42:50)+" minutes.")+" No real dispatch occurred.");
 });renderFleet();
}
const records={a:{details:"Submission: 001 · Product: missing · Region: North · Status: failed",title:"Needs correction",reason:"Product identifier is missing. Preserve the original and request correction.",valid:false},b:{details:"Submission: 002 · Product: P204 · ID: duplicate · Status: failed",title:"Duplicate flagged",reason:"The submission ID already exists. Investigate before merging or rejecting.",valid:false},c:{details:"Submission: 003 · Product: P815 · Region: West · Status: passed",title:"Ready for approval",reason:"Required fields and unique ID checks passed in this synthetic example.",valid:true}};
const dispositions={};
function renderQuality(){
 const id=$("record-select").value,r=records[id];text("record-details",r.details);
 text("record-title",r.title);text("record-reason",r.reason);
 feedback("quality-feedback",dispositions[id]||"Select a disposition. Invalid records cannot pass quality validation.");
}
if($("record-select")){
 $("record-select").addEventListener("change",renderQuality);
 $("approve-record").addEventListener("click",()=>{const id=$("record-select").value;if(!records[id].valid){feedback("quality-feedback","Approval blocked: resolve failed validation first. Original submission retained.",true);return;}dispositions[id]="Approved in prototype. Disposition recorded for audit; no real data was published.";renderQuality();});
 $("reject-record").addEventListener("click",()=>{const id=$("record-select").value;dispositions[id]="Returned for review in prototype. Original submission is retained and disposition recorded.";renderQuality();});renderQuality();
}
const features={onboarding:{name:"Guided onboarding",values:[800,2,80,2]},ai:{name:"AI recommendations",values:[1200,2.5,60,6]},reporting:{name:"Reporting automation",values:[500,1.5,90,2]}};
const score=values=>Math.round(values[0]*values[1]*(values[2]/100)/values[3]);
const riceControls=["rice-reach","rice-impact","rice-confidence","rice-effort"];
function loadRice(){const values=features[$("rice-feature").value].values;riceControls.forEach((id,i)=>$(id).value=values[i]);renderRice();}
function renderRice(){
 if(!$("rice-feature"))return;
 const key=$("rice-feature").value,values=riceControls.map(id=>Number($(id).value));features[key].values=values;
 text("reach-out",format(values[0]));text("impact-out",values[1]);text("rice-conf-out",values[2]+"%");text("effort-out",values[3]);text("rice-score",format(score(values)));
 const ranked=Object.values(features).map(f=>({name:f.name,score:score(f.values)})).sort((a,b)=>b.score-a.score);
 text("rice-rationale",ranked[0].name+" ranks highest under these assumptions. Validate estimates and consider strategic dependencies before committing.");
 const list=$("rice-ranking");list.replaceChildren();const max=Math.max(1,...ranked.map(f=>f.score));
 ranked.forEach(f=>{const row=document.createElement("div");row.className="rank-row";const name=document.createElement("span");name.textContent=f.name;const num=document.createElement("strong");num.textContent=format(f.score);const track=document.createElement("div");track.className="rank-track";const bar=document.createElement("i");bar.style.width=(f.score/max*100)+"%";track.append(bar);row.append(name,num,track);list.append(row);});
}
if($("rice-feature")){$("rice-feature").addEventListener("change",loadRice);riceControls.forEach(id=>$(id).addEventListener("input",renderRice));renderRice();}
function renderGrowth(){const traffic=Number($("traffic").value),uplift=Number($("uplift").value),rate=21.75+uplift;text("traffic-out",format(traffic));text("uplift-out","+"+uplift.toFixed(1)+" pp");text("scenario-rate",rate.toFixed(2)+"%");$("scenario-bar").style.width=rate+"%";text("extra-orders",format(Math.round(traffic*uplift/100*.4951)));}
if($("traffic")){$("traffic").addEventListener("input",renderGrowth);$("uplift").addEventListener("input",renderGrowth);renderGrowth();}
if($("artifact-search")){
 const rows=all(".artifact-row");$("artifact-search").addEventListener("input",()=>{
 const q=$("artifact-search").value.toLowerCase().trim();let count=0;rows.forEach(row=>{const text=(row.textContent+" "+all("a",row).map(a=>a.getAttribute("href")).join(" ")).toLowerCase();row.hidden=!text.includes(q);if(!row.hidden)count++;});text("artifact-count",count+" case"+(count===1?"":"s"));
 });
}
// Nonblocking visual enhancement and case reading progress.
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduced&&"IntersectionObserver" in window){
 const items=all(".section .card, .job, .tool-card");if(items.length){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");io.unobserve(entry.target);}}),{threshold:.07});items.forEach(el=>{el.classList.add("reveal");io.observe(el);});document.documentElement.classList.add("reveal-ready");setTimeout(()=>items.forEach(el=>el.classList.add("in-view")),2500);}
}
const side=all(".side a[href^='#']");
if(side.length){const bar=document.createElement("div");bar.className="reading-progress";bar.setAttribute("aria-hidden","true");document.body.append(bar);
 const update=()=>{const top=window.scrollY,range=document.documentElement.scrollHeight-innerHeight;bar.style.width=(range>0?Math.min(100,top/range*100):0)+"%";let active=null;side.forEach(link=>{const id=link.hash.slice(1),el=$(id);if(el&&el.getBoundingClientRect().top<=150)active=link;});side.forEach(link=>{if(link===active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");});};addEventListener("scroll",update,{passive:true});addEventListener("resize",update);update();}
})();