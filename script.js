const TEAMS = [
  {id:"finance",name:"وزارة المالية",short:"إدارة الميزانية والموارد",icon:"▤"},
  {id:"tax",name:"التحصيل الضريبي",short:"رفع كفاءة التحصيل والامتثال",icon:"٪"},
  {id:"diversify",name:"تنويع الاقتصاد",short:"توسيع مصادر الدخل",icon:"⌂"},
  {id:"sustain",name:"الاستدامة المالية",short:"إدارة المخاطر والاستقرار",icon:"◈"}
];
const INDICATORS = [
  {id:"N",name:"الإيرادات غير النفطية"},{id:"T",name:"كفاءة التحصيل الضريبي"},
  {id:"S",name:"الاستدامة المالية"},{id:"D",name:"التنويع الاقتصادي"},{id:"F",name:"الحيز المالي"}
];
const EVENTS = [
  {year:2030,title:"تراجع أسعار النفط",label:"صدمة اقتصادية",description:"في هذا السيناريو الافتراضي، تتراجع أسعار النفط، مما يضغط على الإيرادات النفطية والمرونة المالية. ابحثوا عن حلول تقلل الاعتماد على مصدر واحد.",effects:{N:0,T:0,S:-4,D:0,F:-5}},
  {year:2035,title:"ارتفاع متطلبات الإنفاق التنموي",label:"تحدي تمويل التنمية",description:"تزداد الحاجة إلى تمويل المشاريع والخدمات. على الجهات تحديد الأولويات مع المحافظة على كفاءة الإنفاق والقدرة المالية.",effects:{N:0,T:0,S:-2,D:0,F:-4}},
  {year:2040,title:"اختبار الاستدامة المالية",label:"المرحلة الختامية",description:"تُختبر نتائج القرارات السابقة: هل تنوعت مصادر الدخل؟ هل تحسنت كفاءة التحصيل؟ وهل بقيت المرونة المالية كافية؟",effects:{N:0,T:0,S:-2,D:0,F:-2}}
];
const OPTIONS = {
 finance:[
  [{id:"f1",name:"إعادة ترتيب أولويات الإنفاق",desc:"توجيه الموارد إلى البرامج الأكثر كفاءة.",effects:{N:0,T:0,S:4,D:0,F:5}},{id:"f2",name:"زيادة الاستثمار في المشاريع الإنتاجية",desc:"دعم مشاريع قد تعزز الإيرادات مستقبلاً مع تكلفة أولية.",effects:{N:3,T:0,S:-2,D:4,F:-3}},{id:"f3",name:"تخصيص احتياطي لمواجهة التقلبات",desc:"تعزيز القدرة على التعامل مع صدمات الإيرادات.",effects:{N:0,T:0,S:3,D:0,F:3}}],
  [{id:"f4",name:"مراجعة المصروفات الأقل أولوية",desc:"خفض الضغط المالي مع الانتباه إلى أثر ذلك على الخدمات.",effects:{N:0,T:0,S:3,D:-1,F:4}},{id:"f5",name:"تمويل المشاريع ذات العائد الاقتصادي",desc:"توجيه الإنفاق نحو مشاريع تدعم النشاط والإيرادات.",effects:{N:3,T:0,S:0,D:3,F:-2}},{id:"f6",name:"توزيع الإنفاق على مراحل",desc:"تخفيف الضغط الفوري على الميزانية.",effects:{N:0,T:0,S:2,D:1,F:3}}],
  [{id:"f7",name:"اعتماد إطار طويل الأجل لضبط الإنفاق",desc:"ربط الإنفاق بأهداف مالية متوسطة وطويلة الأجل.",effects:{N:0,T:0,S:5,D:0,F:3}},{id:"f8",name:"تمويل المشاريع المعززة للإيرادات غير النفطية",desc:"دعم مصادر دخل أكثر تنوعاً مع تكلفة استثمارية.",effects:{N:4,T:0,S:1,D:4,F:-2}},{id:"f9",name:"تعزيز الاحتياطي المالي",desc:"رفع القدرة على مواجهة المخاطر المستقبلية.",effects:{N:0,T:0,S:3,D:0,F:4}}]
 ],
 tax:[
  [{id:"t1",name:"تطوير نظام إلكتروني موحد",desc:"تسهيل السداد والمتابعة وتحسين جودة الإجراءات.",effects:{N:2,T:6,S:2,D:0,F:1}},{id:"t2",name:"تعزيز التدقيق والرقابة",desc:"رفع دقة متابعة الالتزامات والامتثال.",effects:{N:2,T:4,S:1,D:0,F:0}},{id:"t3",name:"التوعية وتسهيل تقديم الإقرارات",desc:"تشجيع الامتثال الطوعي وتقليل التعقيد.",effects:{N:2,T:4,S:2,D:1,F:0}}],
  [{id:"t4",name:"ربط قواعد البيانات",desc:"تحسين دقة المعلومات ودعم كفاءة المتابعة.",effects:{N:2,T:5,S:2,D:0,F:1}},{id:"t5",name:"تطوير متابعة المتأخرات",desc:"تحسين متابعة المستحقات المتأخرة.",effects:{N:3,T:4,S:1,D:0,F:1}},{id:"t6",name:"تبسيط إجراءات المؤسسات الصغيرة",desc:"تقليل صعوبات الامتثال على المنشآت الصغيرة.",effects:{N:2,T:3,S:2,D:2,F:0}}],
  [{id:"t7",name:"استخدام التحليل الرقمي للمخاطر",desc:"توجيه المتابعة إلى حالات عدم الامتثال المحتملة.",effects:{N:3,T:5,S:2,D:0,F:1}},{id:"t8",name:"تعزيز الشفافية وخدمات المكلفين",desc:"رفع الثقة وتسهيل الوصول إلى المعلومات.",effects:{N:2,T:4,S:3,D:1,F:0}},{id:"t9",name:"تقييم مستمر لكفاءة التحصيل",desc:"قياس الأداء وتحسين الإجراءات بصورة دورية.",effects:{N:2,T:5,S:2,D:0,F:1}}]
 ],
 diversify:[
  [{id:"d1",name:"دعم المشاريع السياحية",desc:"توسيع الأنشطة السياحية والخدمات المرتبطة بها.",effects:{N:4,T:0,S:1,D:4,F:-2}},{id:"d2",name:"تحفيز المؤسسات الصغيرة والمتوسطة",desc:"دعم نمو المنشآت وتوسيع النشاط الاقتصادي.",effects:{N:3,T:0,S:0,D:4,F:-2}},{id:"d3",name:"جذب استثمارات صناعية",desc:"تطوير أنشطة إنتاجية ذات قيمة مضافة.",effects:{N:4,T:0,S:1,D:5,F:-3}}],
  [{id:"d4",name:"تطوير الخدمات اللوجستية",desc:"تعزيز موقع السلطنة في النقل والخدمات.",effects:{N:3,T:0,S:1,D:4,F:-2}},{id:"d5",name:"توسيع دعم المؤسسات الصغيرة والمتوسطة",desc:"تعزيز قدرة المنشآت على النمو والاستمرار.",effects:{N:3,T:0,S:1,D:4,F:-2}},{id:"d6",name:"دعم الصناعة ذات القيمة المضافة",desc:"زيادة الإنتاج المحلي وتنويع النشاط.",effects:{N:4,T:0,S:1,D:5,F:-3}}],
  [{id:"d7",name:"التوسع في الطاقة المتجددة",desc:"دعم قطاع مستقبلي وتنويع النشاط الاقتصادي.",effects:{N:3,T:0,S:2,D:5,F:-3}},{id:"d8",name:"تطوير السياحة المستدامة",desc:"تعزيز دخل الأنشطة السياحية على المدى الطويل.",effects:{N:4,T:0,S:2,D:4,F:-2}},{id:"d9",name:"دعم الصادرات والمنتجات الوطنية",desc:"توسيع الأسواق أمام الأنشطة الإنتاجية المحلية.",effects:{N:4,T:0,S:2,D:5,F:-2}}]
 ],
 sustain:[
  [{id:"s1",name:"وضع خطة لإدارة الالتزامات المالية",desc:"تحسين متابعة الالتزامات وتقدير آثارها.",effects:{N:0,T:0,S:4,D:0,F:2}},{id:"s2",name:"بناء احتياطي لمواجهة التقلبات",desc:"توفير هامش للتعامل مع الصدمات.",effects:{N:0,T:0,S:3,D:0,F:4}},{id:"s3",name:"مراجعة المصروفات الأقل أولوية",desc:"تحسين كفاءة الإنفاق مع مراعاة أثره التنموي.",effects:{N:0,T:0,S:3,D:-1,F:4}}],
  [{id:"s4",name:"تقييم كفاءة الإنفاق الحكومي",desc:"ربط الإنفاق بالنتائج والأولويات.",effects:{N:0,T:0,S:4,D:0,F:3}},{id:"s5",name:"خطة تدريجية لإدارة الدين العام",desc:"تعزيز التخطيط للالتزامات المالية.",effects:{N:0,T:0,S:4,D:0,F:2}},{id:"s6",name:"تعزيز التخطيط المالي متوسط الأجل",desc:"تحسين التنسيق بين الموارد والالتزامات.",effects:{N:0,T:0,S:3,D:0,F:3}}],
  [{id:"s7",name:"إطار للاستدامة المالية طويلة الأجل",desc:"اعتماد قواعد ومؤشرات لمتابعة الاستدامة.",effects:{N:0,T:0,S:5,D:0,F:3}},{id:"s8",name:"تعزيز الاحتياطيات وإدارة المخاطر",desc:"تقوية القدرة على مواجهة المتغيرات.",effects:{N:0,T:0,S:3,D:0,F:5}},{id:"s9",name:"مؤشرات دورية لكفاءة الإنفاق والإيرادات",desc:"متابعة النتائج وتصحيح المسار عند الحاجة.",effects:{N:1,T:1,S:4,D:0,F:2}}]
 ]
};
const SYNERGIES=[
 {teams:["f2","d3"],text:"تكامل الاستثمار الإنتاجي مع جذب الاستثمارات الصناعية",effects:{N:1,D:2}},
 {teams:["t1","f1"],text:"تكامل التحول الرقمي مع إعادة ترتيب الإنفاق",effects:{T:1,S:1}},
 {teams:["s2","f3"],text:"تنسيق الاحتياطي بين المالية والاستدامة",effects:{S:1,F:1}},
 {teams:["d1","f2"],text:"تكامل السياحة مع الاستثمار الإنتاجي",effects:{N:1,D:1}},
 {teams:["f5","d6"],text:"تكامل تمويل المشاريع مع الصناعة ذات القيمة المضافة",effects:{N:1,D:1}},
 {teams:["t4","s4"],text:"تكامل البيانات مع تقييم كفاءة الإنفاق",effects:{T:1,S:1}},
 {teams:["d7","f8"],text:"تكامل الطاقة المتجددة مع تمويل مصادر الدخل الجديدة",effects:{N:1,D:1}}
];
const roundNames=["2025–2030","2030–2035","2035–2040"];
let state={round:0,metrics:{N:50,T:50,S:50,D:50,F:50},selections:{},history:[],completed:false};
const $=id=>document.getElementById(id), clamp=n=>Math.max(0,Math.min(100,n));
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2400);}
function showOnly(id){["welcomeScreen","baselineScreen","periodScreen","performanceScreen","finalScreen"].forEach(x=>$(x).classList.toggle("hidden",x!==id));window.scrollTo({top:0,behavior:"smooth"});}
function openEventModal(){const e=EVENTS[state.round];$("modalEventLabel").textContent=e.label+" · "+e.year;$("modalEventTitle").textContent=e.title;$("modalEventDescription").textContent=e.description;$("eventModal").classList.remove("hidden");}
function closeEventModal(){$("eventModal").classList.add("hidden");renderPeriodPage();showOnly("periodScreen");}
function renderPeriodPage(){
 const r=state.round;$("roundLabel").textContent=`ROUND 0${r+1}`;$("periodTitle").textContent=`الفترة ${["الأولى","الثانية","الثالثة"][r]} · ${roundNames[r]}`;$("periodSubtitle").textContent="أمام كل جهة قرار واحد يجب اختياره لهذه الفترة.";$("periodYear").textContent=EVENTS[r].year;
 document.querySelectorAll(".progress-step").forEach((el,i)=>el.classList.toggle("active",i===r));
 renderDecisionForms();
}
function renderDecisionForms(){
 $("decisionForms").innerHTML=TEAMS.map(team=>{const opts=OPTIONS[team.id][state.round],chosen=state.selections[team.id]||"";return `<div class="decision-card"><label><span class="mini-icon">${team.icon}</span>${team.name}</label><select data-team="${team.id}" aria-label="قرار ${team.name}"><option value="">اختاروا قرار الجهة...</option>${opts.map(o=>`<option value="${o.id}" ${chosen===o.id?"selected":""}>${o.name}</option>`).join("")}</select><div class="decision-desc" id="desc-${team.id}">${chosen?getOption(team.id,chosen).desc:"سيظهر وصف القرار بعد اختياره."}</div></div>`;}).join("");
 document.querySelectorAll(".decision-card select").forEach(sel=>sel.addEventListener("change",e=>{const team=e.target.dataset.team,val=e.target.value;if(val)state.selections[team]=val;else delete state.selections[team];const o=val?getOption(team,val):null;$("desc-"+team).textContent=o?o.desc:"سيظهر وصف القرار بعد اختياره.";updateDecisionButton();}));updateDecisionButton();
}
function getOption(teamId,optionId){return OPTIONS[teamId][state.round].find(o=>o.id===optionId);}
function updateDecisionButton(){const count=Object.keys(state.selections).length;$("applyRoundBtn").disabled=count!==4;$("teamStatus").textContent=`${count} من 4 قرارات`;$("decisionHint").textContent=count===4?"اكتملت قرارات الجهات الأربع. اعتمدوا المرحلة لعرض الأداء.":`تم اختيار ${count} من أصل 4 قرارات.`;}
function addEffects(target,effects){Object.entries(effects).forEach(([k,v])=>target[k]=(target[k]||0)+v);}
function getSynergies(){const ids=Object.values(state.selections);return SYNERGIES.filter(s=>s.teams.every(id=>ids.includes(id)));}
function applyRound(){
 if(Object.keys(state.selections).length!==4){showToast("يجب اختيار قرار واحد لكل جهة أولاً.");return;}
 const before={...state.metrics},delta={N:0,T:0,S:0,D:0,F:0};addEffects(delta,EVENTS[state.round].effects);const chosen=[];
 TEAMS.forEach(team=>{const o=getOption(team.id,state.selections[team.id]);addEffects(delta,o.effects);chosen.push({team:team.name,option:o.name,desc:o.desc});});
 const synergies=getSynergies();synergies.forEach(s=>addEffects(delta,s.effects));Object.keys(state.metrics).forEach(k=>state.metrics[k]=clamp(state.metrics[k]+delta[k]));
 const record={round:state.round,year:EVENTS[state.round].year,chosen,delta:{...delta},before,after:{...state.metrics},synergies:synergies.map(s=>s.text)};state.history.push(record);showPerformance(record);
}
function showPerformance(record){
 $("performanceRound").textContent=record.year;$("performanceYear").textContent=record.year;$("performanceTitle").textContent=`أداء الفترة ${["الأولى","الثانية","الثالثة"][record.round]} · ${roundNames[record.round]}`;
 const deltaLabels=INDICATORS.filter(i=>record.delta[i.id]!==0).map(i=>{const v=record.delta[i.id];return `<span class="effect-chip">${i.name}: ${v>0?"+":""}${v}</span>`;}).join("");
 const synergyHTML=record.synergies.length?`<div class="effect-list">${record.synergies.map(s=>`<span class="effect-chip">أثر تكاملي: ${s}</span>`).join("")}</div>`:"";
 $("roundResult").innerHTML=`<div class="result-headline"><strong>تم اعتماد قرارات المرحلة ${record.round+1}</strong><p>احتُسب أثر الحدث الاقتصادي وقرارات الجهات الأربع، ثم أضيفت النتائج إلى المؤشرات السابقة.</p></div><div class="result-list">${record.chosen.map(c=>`<div class="result-item"><strong>${c.team}</strong><span>${c.option}</span></div>`).join("")}</div><div class="effect-list">${deltaLabels||'<span class="effect-chip">لم يتغير أي مؤشر في هذه المرحلة</span>'}</div>${synergyHTML}`;
 $("indicators").innerHTML=INDICATORS.map(i=>`<div class="indicator"><div class="indicator-top"><span class="indicator-name">${i.name}</span><strong class="indicator-value">${state.metrics[i.id]}/100</strong></div><div class="progress-track"><div class="progress-fill" style="width:${state.metrics[i.id]}%"></div></div><div class="indicator-change">قبل المرحلة: ${record.before[i.id]} · التغير: ${record.delta[i.id]>0?"+":""}${record.delta[i.id]}</div></div>`).join("");
 $("continueBtn").textContent=record.round===2?"عرض حصيلة 2040 النهائية ←":"الانتقال إلى المرحلة التالية ←";showOnly("performanceScreen");
}
function weightedScore(){return Math.round(state.metrics.S*.30+state.metrics.N*.25+state.metrics.T*.20+state.metrics.D*.15+state.metrics.F*.10);}
function finishSimulation(){const score=weightedScore();let title,desc;if(score>=80){title="مسار مالي متوازن";desc="تعكس المحاكاة أداءً قوياً ومتوازناً عبر المؤشرات الخمسة.";}else if(score>=65){title="تقدم جيد مع تحديات";desc="تحققت نتائج إيجابية، مع وجود مجالات تحتاج إلى تطوير إضافي.";}else if(score>=50){title="استقرار يحتاج إلى إصلاحات";desc="حافظت المنظومة على مستوى متوسط، وتحتاج إلى قرارات أكثر تكاملاً.";}else{title="ضغوط مالية مرتفعة";desc="تشير نتائج السيناريو إلى الحاجة لمراجعة الأولويات وتعزيز التنسيق بين الجهات.";}
 $("finalSummary").innerHTML=`<div class="final-score"><div class="score-circle">${score}</div><div class="score-caption"><strong>${title}</strong><span>${desc}</span></div></div><div class="final-indicators">${INDICATORS.map(i=>`<div class="final-indicator"><span>${i.name}</span><strong>${state.metrics[i.id]}</strong></div>`).join("")}</div><p class="chart-note">النتيجة الإجمالية محسوبة بأوزان تعليمية افتراضية: الاستدامة 30%، الإيرادات غير النفطية 25%، التحصيل 20%، التنويع 15%، والحيز المالي 10%. لا تمثل النتيجة تقييماً رسمياً لاقتصاد سلطنة عُمان.</p><div class="panel-heading" style="margin-top:22px"><div><span class="section-kicker">DECISION HISTORY</span><h3>رحلة القرارات عبر المراحل</h3></div></div><div class="result-list">${state.history.map(h=>`<div class="result-item"><strong>${roundNames[h.round]}</strong><span>${h.chosen.map(c=>c.team+": "+c.option).join(" · ")}</span></div>`).join("")}</div>`;showOnly("finalScreen");}
function continueJourney(){if(state.round===2){finishSimulation();return;}state.round++;state.selections={};openEventModal();}
function resetSimulation(){state={round:0,metrics:{N:50,T:50,S:50,D:50,F:50},selections:{},history:[],completed:false};$("eventModal").classList.add("hidden");showOnly("welcomeScreen");}
$("startBtn").addEventListener("click",()=>showOnly("baselineScreen"));
$("toFirstEventBtn").addEventListener("click",openEventModal);
$("modalContinueBtn").addEventListener("click",closeEventModal);
$("applyRoundBtn").addEventListener("click",applyRound);
$("continueBtn").addEventListener("click",continueJourney);
$("resetTop").addEventListener("click",()=>{if(confirm("هل تريدون إعادة المحاكاة من البداية؟ ستُحذف نتائج جميع المراحل."))resetSimulation();});
$("restartBtn").addEventListener("click",resetSimulation);
