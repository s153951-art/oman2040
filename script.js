const TEAMS = [
  {id:"finance",name:"وزارة المالية",short:"إدارة الميزانية والموارد",icon:"▤"},
  {id:"tax",name:"التحصيل الضريبي",short:"رفع كفاءة التحصيل والامتثال",icon:"٪"},
  {id:"diversify",name:"تنويع الاقتصاد",short:"توسيع مصادر الدخل",icon:"⌂"},
  {id:"sustain",name:"الاستدامة المالية",short:"إدارة المخاطر والاستقرار",icon:"◈"}
];

const INDICATORS = [
  {id:"N",name:"الإيرادات غير النفطية"},
  {id:"T",name:"كفاءة التحصيل الضريبي"},
  {id:"S",name:"الاستدامة المالية"},
  {id:"D",name:"التنويع الاقتصادي"},
  {id:"F",name:"الحيز المالي"}
];

const EVENTS = [
  {year:2030,title:"تراجع أسعار النفط",label:"صدمة اقتصادية",description:"في هذا السيناريو الافتراضي، تتراجع أسعار النفط، مما يضغط على الإيرادات النفطية والمرونة المالية. ابحثوا عن حلول تقلل الاعتماد على مصدر واحد.",effects:{N:0,T:0,S:-4,D:0,F:-5}},
  {year:2035,title:"ارتفاع متطلبات الإنفاق التنموي",label:"تحدي تمويل التنمية",description:"تزداد الحاجة إلى تمويل المشاريع والخدمات. على الجهات تحديد الأولويات مع المحافظة على كفاءة الإنفاق والقدرة المالية.",effects:{N:0,T:0,S:-2,D:0,F:-4}},
  {year:2040,title:"اختبار الاستدامة المالية",label:"المرحلة الختامية",description:"تُختبر نتائج القرارات السابقة: هل تنوعت مصادر الدخل؟ هل تحسنت كفاءة التحصيل؟ وهل بقيت المرونة المالية كافية؟",effects:{N:0,T:0,S:-2,D:0,F:-2}}
];

const OPTIONS = {
 finance:[
  [
   {id:"f1",name:"إعادة ترتيب أولويات الإنفاق",desc:"توجيه الموارد إلى البرامج الأكثر كفاءة.",effects:{N:0,T:0,S:4,D:0,F:5}},
   {id:"f2",name:"زيادة الاستثمار في المشاريع الإنتاجية",desc:"دعم مشاريع قد تعزز الإيرادات مستقبلاً مع تكلفة أولية.",effects:{N:3,T:0,S:-2,D:4,F:-3}},
   {id:"f3",name:"تخصيص احتياطي لمواجهة التقلبات",desc:"تعزيز القدرة على التعامل مع صدمات الإيرادات.",effects:{N:0,T:0,S:3,D:0,F:3}}
  ],
  [
   {id:"f4",name:"مراجعة المصروفات الأقل أولوية",desc:"خفض الضغط المالي مع الانتباه إلى أثر ذلك على الخدمات.",effects:{N:0,T:0,S:3,D:-1,F:4}},
   {id:"f5",name:"تمويل المشاريع ذات العائد الاقتصادي",desc:"توجيه الإنفاق نحو مشاريع تدعم النشاط والإيرادات.",effects:{N:3,T:0,S:0,D:3,F:-2}},
   {id:"f6",name:"توزيع الإنفاق على مراحل",desc:"تخفيف الضغط الفوري على الميزانية.",effects:{N:0,T:0,S:2,D:1,F:3}}
  ],
  [
   {id:"f7",name:"اعتماد إطار طويل الأجل لضبط الإنفاق",desc:"ربط الإنفاق بأهداف مالية متوسطة وطويلة الأجل.",effects:{N:0,T:0,S:5,D:0,F:3}},
   {id:"f8",name:"تمويل المشاريع المعززة للإيرادات غير النفطية",desc:"دعم مصادر دخل أكثر تنوعاً مع تكلفة استثمارية.",effects:{N:4,T:0,S:1,D:4,F:-2}},
   {id:"f9",name:"تعزيز الاحتياطي المالي",desc:"رفع القدرة على مواجهة المخاطر المستقبلية.",effects:{N:0,T:0,S:3,D:0,F:4}}
  ]
 ],
 tax:[
  [
   {id:"t1",name:"تطوير نظام إلكتروني موحد",desc:"تسهيل السداد والمتابعة وتحسين جودة الإجراءات.",effects:{N:2,T:6,S:2,D:0,F:1}},
   {id:"t2",name:"تعزيز التدقيق والرقابة",desc:"رفع دقة متابعة الالتزامات والامتثال.",effects:{N:2,T:4,S:1,D:0,F:0}},
   {id:"t3",name:"التوعية وتسهيل تقديم الإقرارات",desc:"تشجيع الامتثال الطوعي وتقليل التعقيد.",effects:{N:2,T:4,S:2,D:1,F:0}}
  ],
  [
   {id:"t4",name:"ربط قواعد البيانات",desc:"تحسين دقة المعلومات ودعم كفاءة المتابعة.",effects:{N:2,T:5,S:2,D:0,F:1}},
   {id:"t5",name:"تطوير متابعة المتأخرات",desc:"تحسين متابعة المستحقات المتأخرة.",effects:{N:3,T:4,S:1,D:0,F:1}},
   {id:"t6",name:"تبسيط إجراءات المؤسسات الصغيرة",desc:"تقليل صعوبات الامتثال على المنشآت الصغيرة.",effects:{N:2,T:3,S:2,D:2,F:0}}
  ],
  [
   {id:"t7",name:"استخدام التحليل الرقمي للمخاطر",desc:"توجيه المتابعة إلى حالات عدم الامتثال المحتملة.",effects:{N:3,T:5,S:2,D:0,F:1}},
   {id:"t8",name:"تعزيز الشفافية وخدمات المكلفين",desc:"رفع الثقة وتسهيل الوصول إلى المعلومات.",effects:{N:2,T:4,S:3,D:1,F:0}},
   {id:"t9",name:"تقييم مستمر لكفاءة التحصيل",desc:"قياس الأداء وتحسين الإجراءات بصورة دورية.",effects:{N:2,T:5,S:2,D:0,F:1}}
  ]
 ],
 diversify:[
  [
   {id:"d1",name:"دعم المشاريع السياحية",desc:"توسيع الأنشطة السياحية والخدمات المرتبطة بها.",effects:{N:4,T:0,S:1,D:4,F:-2}},
   {id:"d2",name:"تحفيز المؤسسات الصغيرة والمتوسطة",desc:"دعم نمو المنشآت وتوسيع النشاط الاقتصادي.",effects:{N:3,T:0,S:0,D:4,F:-2}},
   {id:"d3",name:"جذب استثمارات صناعية",desc:"تطوير أنشطة إنتاجية ذات قيمة مضافة.",effects:{N:4,T:0,S:1,D:5,F:-3}}
  ],
  [
   {id:"d4",name:"تطوير الخدمات اللوجستية",desc:"تعزيز موقع السلطنة في النقل والخدمات.",effects:{N:3,T:0,S:1,D:4,F:-2}},
   {id:"d5",name:"توسيع دعم المؤسسات الصغيرة والمتوسطة",desc:"تعزيز قدرة المنشآت على النمو والاستمرار.",effects:{N:3,T:0,S:1,D:4,F:-2}},
   {id:"d6",name:"دعم الصناعة ذات القيمة المضافة",desc:"زيادة الإنتاج المحلي وتنويع النشاط.",effects:{N:4,T:0,S:1,D:5,F:-3}}
  ],
  [
   {id:"d7",name:"التوسع في الطاقة المتجددة",desc:"دعم قطاع مستقبلي وتنويع النشاط الاقتصادي.",effects:{N:3,T:0,S:2,D:5,F:-3}},
   {id:"d8",name:"تطوير السياحة المستدامة",desc:"تعزيز دخل الأنشطة السياحية على المدى الطويل.",effects:{N:4,T:0,S:2,D:4,F:-2}},
   {id:"d9",name:"دعم الصادرات والمنتجات الوطنية",desc:"توسيع الأسواق أمام الأنشطة الإنتاجية المحلية.",effects:{N:4,T:0,S:2,D:5,F:-2}}
  ]
 ],
 sustain:[
  [
   {id:"s1",name:"وضع خطة لإدارة الالتزامات المالية",desc:"تحسين متابعة الالتزامات وتقدير آثارها.",effects:{N:0,T:0,S:4,D:0,F:2}},
   {id:"s2",name:"بناء احتياطي لمواجهة التقلبات",desc:"توفير هامش للتعامل مع الصدمات.",effects:{N:0,T:0,S:3,D:0,F:4}},
   {id:"s3",name:"مراجعة المصروفات الأقل أولوية",desc:"تحسين كفاءة الإنفاق مع مراعاة أثره التنموي.",effects:{N:0,T:0,S:3,D:-1,F:4}}
  ],
  [
   {id:"s4",name:"تقييم كفاءة الإنفاق الحكومي",desc:"ربط الإنفاق بالنتائج والأولويات.",effects:{N:0,T:0,S:4,D:0,F:3}},
   {id:"s5",name:"خطة تدريجية لإدارة الدين العام",desc:"تعزيز التخطيط للالتزامات المالية.",effects:{N:0,T:0,S:4,D:0,F:2}},
   {id:"s6",name:"تعزيز التخطيط المالي متوسط الأجل",desc:"تحسين التنسيق بين الموارد والالتزامات.",effects:{N:0,T:0,S:3,D:0,F:3}}
  ],
  [
   {id:"s7",name:"إطار للاستدامة المالية طويلة الأجل",desc:"اعتماد قواعد ومؤشرات لمتابعة الاستدامة.",effects:{N:0,T:0,S:5,D:0,F:3}},
   {id:"s8",name:"تعزيز الاحتياطيات وإدارة المخاطر",desc:"تقوية القدرة على مواجهة المتغيرات.",effects:{N:0,T:0,S:3,D:0,F:5}},
   {id:"s9",name:"مؤشرات دورية لكفاءة الإنفاق والإيرادات",desc:"متابعة النتائج وتصحيح المسار عند الحاجة.",effects:{N:1,T:1,S:4,D:0,F:2}}
  ]
 ]
};

const SYNERGIES = [
 {teams:["f2","d3"],text:"تكامل الاستثمار الإنتاجي مع جذب الاستثمارات الصناعية",effects:{N:1,D:2}},
 {teams:["t1","f1"],text:"تكامل التحول الرقمي مع إعادة ترتيب الإنفاق",effects:{T:1,S:1}},
 {teams:["s2","f3"],text:"تنسيق الاحتياطي بين المالية والاستدامة",effects:{S:1,F:1}},
 {teams:["d1","f2"],text:"تكامل السياحة مع الاستثمار الإنتاجي",effects:{N:1,D:1}},
 {teams:["f5","d6"],text:"تكامل تمويل المشاريع مع الصناعة ذات القيمة المضافة",effects:{N:1,D:1}},
 {teams:["t4","s4"],text:"تكامل البيانات مع تقييم كفاءة الإنفاق",effects:{T:1,S:1}},
 {teams:["d7","f8"],text:"تكامل الطاقة المتجددة مع تمويل مصادر الدخل الجديدة",effects:{N:1,D:1}}
];

const state = {
 round:0,
 metrics:{N:50,T:50,S:50,D:50,F:50},
 selections:{},
 history:[],
 completed:false
};

const $ = id => document.getElementById(id);
const clamp = n => Math.max(0,Math.min(100,n));
const roundNames = ["2025–2030","2030–2035","2035–2040"];

function showToast(message){
 const toast=$("toast");toast.textContent=message;toast.classList.add("show");
 clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600);
}
function getOption(teamId,optionId,roundIndex=state.round){
 return OPTIONS[teamId][roundIndex].find(o=>o.id===optionId);
}
function renderIndicators(){
 $("indicators").innerHTML=INDICATORS.map(item=>`
  <div class="indicator">
   <div class="indicator-top"><span class="indicator-name">${item.name}</span><strong class="indicator-value">${state.metrics[item.id]}/100</strong></div>
   <div class="progress-track"><div class="progress-fill" style="width:${state.metrics[item.id]}%"></div></div>
  </div>`).join("");
}
function renderTeams(){
 $("teamCards").innerHTML=TEAMS.map(team=>{
  const selected=!!state.selections[team.id];
  return `<article class="team-card"><span class="team-state ${selected?"done":""}">${selected?"تم اختيار القرار":"بانتظار القرار"}</span><div class="team-icon">${team.icon}</div><strong>${team.name}</strong><small>${team.short}</small></article>`;
 }).join("");
 const count=Object.keys(state.selections).length;
 $("teamStatus").textContent=`${count} من 4 جهات اختارت القرار`;
}
function renderEvent(){
 {
  const e=EVENTS[state.round];
  $("eventContent").innerHTML=`<div class="event-symbol">⚠</div><span class="event-label">${e.label} · سيناريو افتراضي</span><h4>${e.title}</h4><p>${e.description}</p>`;
  $("eventStage").textContent=e.year;
 }
}
function renderDecisionForms(){
 $("decisionForms").innerHTML=TEAMS.map(team=>{
  const options=OPTIONS[team.id][state.round];
  const chosen=state.selections[team.id]||"";
  return `<div class="decision-card">
   <label><span class="mini-icon">${team.icon}</span>${team.name}</label>
   <select data-team="${team.id}" aria-label="قرار ${team.name}">
    <option value="">اختاري قرار الجهة...</option>
    ${options.map(o=>`<option value="${o.id}" ${chosen===o.id?"selected":""}>${o.name}</option>`).join("")}
   </select>
   <div class="decision-desc" id="desc-${team.id}">${chosen?getOption(team.id,chosen).desc:"سيظهر وصف القرار بعد اختياره."}</div>
  </div>`;
 }).join("");
 document.querySelectorAll(".decision-card select").forEach(select=>{
  select.addEventListener("change",e=>{
   const team=e.target.dataset.team, value=e.target.value;
   if(value)state.selections[team]=value;else delete state.selections[team];
   const option=value?getOption(team,value):null;
   $(`desc-${team}`).textContent=option?option.desc:"سيظهر وصف القرار بعد اختياره.";
   renderTeams();updateDecisionButton();
  });
 });
 updateDecisionButton();
}
function updateDecisionButton(){
 const count=Object.keys(state.selections).length;
 $("applyRoundBtn").disabled=count!==4;
 $("decisionHint").textContent=count===4?"اكتملت قرارات الجهات الأربع. يمكن اعتماد الجولة.":`تم اختيار ${count} من أصل 4 قرارات.`;
}
function addEffects(target,effects){
 Object.entries(effects).forEach(([key,value])=>target[key]=(target[key]||0)+value);
}
function getSynergies(){
 const selectedIds=Object.values(state.selections);
 return SYNERGIES.filter(s=>s.teams.every(id=>selectedIds.includes(id)));
}
function applyRound(){
 if(Object.keys(state.selections).length!==4){showToast("يجب اختيار قرار واحد لكل جهة أولاً.");return;}
 const before={...state.metrics}, delta={N:0,T:0,S:0,D:0,F:0};
 addEffects(delta,EVENTS[state.round].effects);
 const chosen=[];
 TEAMS.forEach(team=>{
  const option=getOption(team.id,state.selections[team.id]);
  addEffects(delta,option.effects);
  chosen.push({team:team.name,option:option.name,desc:option.desc});
 });
 const synergies=getSynergies();
 synergies.forEach(s=>addEffects(delta,s.effects));
 Object.keys(state.metrics).forEach(k=>state.metrics[k]=clamp(state.metrics[k]+delta[k]));
 const record={round:state.round,year:state.round===0?2030:EVENTS[state.round-1].year,chosen,delta:{...delta},before,after:{...state.metrics},synergies:synergies.map(s=>s.text)};
 state.history.push(record);
 renderIndicators();renderEvent();
 showRoundResult(record);
 $("resultPanel").classList.remove("hidden");
 $("decisionPanel").classList.add("hidden");
 $("resultPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
function showRoundResult(record){
 const deltaLabels=INDICATORS.filter(i=>record.delta[i.id]!==0).map(i=>{
  const v=record.delta[i.id];return `<span class="effect-chip">${i.name}: ${v>0?"+":""}${v}</span>`;
 }).join("");
 const synergyHTML=record.synergies.length?`<div class="effect-list">${record.synergies.map(s=>`<span class="effect-chip">تعاون: ${s}</span>`).join("")}</div>`:"";
 $("roundResult").innerHTML=`
  <div class="result-headline"><strong>تم اعتماد قرارات المرحلة ${record.round+1}</strong><p>انتقلت المؤشرات من وضعها السابق إلى الوضع الجديد بعد احتساب الحدث وقرارات الفرق وأوجه التعاون.</p></div>
  <div class="result-list">${record.chosen.map(c=>`<div class="result-item"><strong>${c.team}</strong><span>${c.option}</span></div>`).join("")}</div>
  <div class="effect-list">${deltaLabels||'<span class="effect-chip">لم يتغير أي مؤشر في هذه الجولة</span>'}</div>${synergyHTML}`;
 $("nextRoundBtn").textContent=state.round===2?"عرض النتيجة النهائية ←":"الانتقال إلى المرحلة التالية ←";
}
function startNextRound(){
 if(state.round===2){finishSimulation();return;}
 state.round++;
 state.selections={};
 $("resultPanel").classList.add("hidden");
 $("decisionPanel").classList.remove("hidden");
 $("screenTitle").textContent=`الجولة ${state.round+1} · ${roundNames[state.round]}`;
 $("screenSubtitle").textContent="اقرؤوا الحدث الجديد، ثم اختاروا قراراً واحداً لكل جهة.";
 $("roundLabel").textContent=`ROUND 0${state.round+1}`;
 $("currentYear").textContent=EVENTS[state.round].year;
 $("decisionHeading").textContent=`اعتماد قرارات ${roundNames[state.round]}`;
 renderEvent();renderDecisionForms();renderTeams();
 window.scrollTo({top:0,behavior:"smooth"});
}
function weightedScore(){
 return Math.round(state.metrics.S*.30+state.metrics.N*.25+state.metrics.T*.20+state.metrics.D*.15+state.metrics.F*.10);
}
function scoreDescription(score){
 if(score>=80)return ["مسار مالي متوازن","تعكس المحاكاة أداءً قوياً ومتوازناً عبر المؤشرات الخمسة."];
 if(score>=65)return ["تقدم جيد مع تحديات","تحققت نتائج إيجابية، مع وجود مجالات تحتاج إلى تطوير إضافي."];
 if(score>=50)return ["استقرار يحتاج إلى إصلاحات","حافظت المنظومة على مستوى متوسط، وتحتاج إلى قرارات أكثر تكاملاً."];
 return ["ضغوط مالية مرتفعة","تشير نتائج السيناريو إلى الحاجة لمراجعة الأولويات وتعزيز التنسيق بين الجهات."];
}
function finishSimulation(){
 state.completed=true;
 const score=weightedScore(),[title,desc]=scoreDescription(score);
 $("finalSummary").innerHTML=`
  <div class="final-score"><div class="score-circle">${score}</div><div class="score-caption"><strong>${title}</strong><span>${desc}</span></div></div>
  <div class="final-indicators">${INDICATORS.map(i=>`<div class="final-indicator"><span>${i.name}</span><strong>${state.metrics[i.id]}</strong></div>`).join("")}</div>
  <p class="chart-note">النتيجة الإجمالية محسوبة بأوزان تعليمية افتراضية: الاستدامة 30%، الإيرادات غير النفطية 25%، التحصيل 20%، التنويع 15%، والحيز المالي 10%. لا تمثل النتيجة تقييماً رسمياً لاقتصاد سلطنة عُمان.</p>
  <div class="panel-heading" style="margin-top:22px"><div><span class="section-kicker">DECISION HISTORY</span><h3>رحلة القرارات</h3></div></div>
  <div class="result-list">${state.history.map(h=>`<div class="result-item"><strong>${roundNames[h.round]}</strong><span>${h.chosen.map(c=>c.team+": "+c.option).join(" · ")}</span></div>`).join("")}</div>`;
 $("resultPanel").classList.add("hidden");$("decisionPanel").classList.add("hidden");
 $("finalPanel").classList.remove("hidden");
 $("screenTitle").textContent="النتيجة النهائية";
 $("screenSubtitle").textContent="ملخص الأداء التراكمي للمحاكاة حتى عام 2040.";
 $("roundLabel").textContent="MISSION COMPLETE";$("currentYear").textContent="2040";
 $("finalPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
function resetSimulation(){
 state.round=0;state.metrics={N:50,T:50,S:50,D:50,F:50};state.selections={};state.history=[];state.completed=false;
 $("welcomeScreen").classList.remove("hidden");$("dashboardScreen").classList.add("hidden");
 $("resultPanel").classList.add("hidden");$("finalPanel").classList.add("hidden");
 $("decisionPanel").classList.remove("hidden");
 $("screenTitle").textContent="لوحة الوضع المالي";$("screenSubtitle").textContent="نقطة الانطلاق: بيانات الأداء الفعلي لعام 2025 الواردة في البحث.";
 $("roundLabel").textContent="BASELINE";$("currentYear").textContent="2025";
 renderIndicators();renderEvent();renderTeams();renderDecisionForms();
 window.scrollTo({top:0,behavior:"smooth"});
}
function launch(){
 $("welcomeScreen").classList.add("hidden");$("dashboardScreen").classList.remove("hidden");
 renderIndicators();renderEvent();renderTeams();renderDecisionForms();
 window.scrollTo({top:0,behavior:"smooth"});
}
$("startBtn").addEventListener("click",launch);
$("applyRoundBtn").addEventListener("click",applyRound);
$("nextRoundBtn").addEventListener("click",startNextRound);
$("resetTop").addEventListener("click",()=>{if(confirm("هل تريدين إعادة المحاكاة من البداية؟ ستُحذف نتائج الجولة الحالية."))resetSimulation();});
$("restartBtn").addEventListener("click",resetSimulation);
$("showDashboardBtn").addEventListener("click",()=>{ $("resultPanel").classList.add("hidden");$("decisionPanel").classList.remove("hidden");$("decisionPanel").scrollIntoView({behavior:"smooth"});});
$("backToResultsBtn").addEventListener("click",()=>{$("finalPanel").classList.add("hidden");$("resultPanel").classList.remove("hidden");$("resultPanel").scrollIntoView({behavior:"smooth"});});
renderIndicators();
