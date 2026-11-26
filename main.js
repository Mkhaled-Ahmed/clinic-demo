(function(){
gsap.registerPlugin(ScrollTrigger);
var AR=function(n,d){return Number(n).toLocaleString('ar-EG',{minimumFractionDigits:d||0,maximumFractionDigits:d||0})};
var $=function(s){return document.querySelector(s)},$$=function(s){return gsap.utils.toArray(s)};
// progress + nav
gsap.to('#bar',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:0}});
var tp=$('.top');ScrollTrigger.create({start:60,onToggle:function(s){tp.classList.toggle('s',s.isActive)}});
// hero intro
gsap.from('h1 b',{yPercent:115,duration:1.2,ease:'expo.out',stagger:.12,delay:.1});
gsap.from('.kick,.lead,.cta,.hint',{y:26,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:.6});
gsap.from('.hstats div',{y:40,opacity:0,duration:.9,stagger:.12,ease:'power3.out',delay:1});
$$('.hstats b').forEach(function(b){var o={v:0},t=+b.dataset.to,d=+b.dataset.d||0;
 gsap.to(o,{v:t,duration:2,delay:1.1,ease:'power2.out',onUpdate:function(){b.textContent=AR(o.v,d)}})});
// scanner lens
var st=$('#stage'),lens=$('#lens'),lr=$('#lread'),hero=$('#hero');
var cx=0,cy=0,tx=0,ty=0,act=false,t0=performance.now(),vis=true,W,H,fx;
function size(){W=st.clientWidth;H=st.clientHeight;fx=W>860?.27:.5;}
size();addEventListener('resize',size);
cx=tx=W*fx;cy=ty=H*.36;
hero.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;if(W>860){tx=Math.max(W*.12,Math.min(tx,W*.36));ty=Math.max(H*.2,Math.min(ty,H*.62))}act=true});
hero.addEventListener('pointerleave',function(){act=false});
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
var rsh=gsap.quickSetter(lens,'x','px'),rsy=gsap.quickSetter(lens,'y','px');
gsap.ticker.add(function(){
 if(!vis)return;
 var t=(performance.now()-t0)/1000;
 if(!act){tx=W*fx+Math.cos(t*.9)*W*.05;ty=H*.38+Math.sin(t*1.3)*H*.13}
 cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;
 st.style.setProperty('--x',cx+'px');st.style.setProperty('--y',cy+'px');
 rsh(cx);rsy(cy);
 lr.textContent='مسح '+AR(Math.round(20+((cx/W)*50+(cy/H)*40)%80))+'٪';
});
// hero scroll
gsap.to('.hcopy',{yPercent:-12,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
gsap.set('.stage img',{scaleX:-1});
// magnetic
if(matchMedia('(pointer:fine)').matches){$$('.mag').forEach(function(m){var x=gsap.quickTo(m,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(m,'y',{duration:.5,ease:'power3'});
 m.addEventListener('pointermove',function(e){var r=m.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.28);y((e.clientY-r.top-r.height/2)*.4)});
 m.addEventListener('pointerleave',function(){x(0);y(0)})})}
// journey: pulse line
var pg=$('#pgl');var pf=$('#pfg'),pb=$('#pbg'),L=pf.getTotalLength(),dot=$('#pdot'),svg=$('.pulse');
pf.style.strokeDasharray=L;pf.style.strokeDashoffset=L;pg.style.strokeDasharray=L;pg.style.strokeDashoffset=L;
var js=$$('.js'),jn=$('#jn'),AD=['٠١','٠٢','٠٣','٠٤'],cur=0;
function dotAt(p){var pt=pf.getPointAtLength(p*L),r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;
 gsap.set(dot,{x:pt.x/vb.width*r.width+(r.left-dot.parentNode.getBoundingClientRect().left),y:pt.y/vb.height*r.height+(r.top-dot.parentNode.getBoundingClientRect().top)})}
dotAt(0);
ScrollTrigger.create({trigger:'#journey',start:'top top',end:'bottom bottom',scrub:true,onUpdate:function(s){
 var p=s.progress;pf.style.strokeDashoffset=L*(1-p);pg.style.strokeDashoffset=L*(1-p);dotAt(p);
 var k=Math.min(3,Math.floor(p*4));
 if(k!==cur){gsap.to(js[cur],{opacity:0,y:-30,duration:.3,ease:'power2.in'});cur=k;
  gsap.fromTo(js[k],{opacity:0,y:40},{opacity:1,y:0,duration:.6,delay:.2,ease:'power3.out'});
  gsap.fromTo(jn,{yPercent:30,opacity:.2},{yPercent:0,opacity:1,duration:.6,ease:'back.out(2)'});jn.textContent=AD[k]}
}});
addEventListener('resize',function(){dotAt(0)});
gsap.set(js,{clearProps:'all'});gsap.set(js[0],{opacity:1,y:0});
// services
var SV=[
 ['زراعة الأسنان','جذر تيتانيوم بيتثبّت في الفك وتاج بورسلين بلون سنّتك بالظبط. جراحة موجّهة بالكمبيوتر وتعافي أسرع.','٣ زيارات','من ٩٬٥٠٠ ج',0,1],
 ['تقويم شفاف','قوالب شفافة بتتغير كل أسبوعين، من غير أسلاك ومن غير ما حد يلاحظ. بتشوف نتيجتك بالتصور قبل ما تبدأ.','٦ إلى ١٢ شهر','من ١٨٬٠٠٠ ج',-14,1.06],
 ['تبييض الأسنان','جلسة ليزر واحدة تفتّح اللون لحد ٨ درجات من غير حساسية، مع جل حماية وخطة صيانة.','جلسة ٦٠ دقيقة','من ٣٬٢٠٠ ج',10,.94],
 ['عدسات تجميلية','قشور بورسلين رفيعة جدًا بتغيّر الشكل واللون في أسبوعين. بنجرّبها لك على سنانك الأول قبل التنفيذ.','زيارتين','من ٥٬٥٠٠ ج للسنة',-8,1.12],
 ['علاج العصب','بالمجهر والتخدير الموضعي، جلسة واحدة غالبًا ومن غير وجع. بننقذ السنّة بدل ما نخلعها.','جلسة واحدة','من ١٬٨٠٠ ج',18,.98],
 ['أسنان الأطفال','غرفة ألوان وحكاوي، وطبيب بيتعامل مع الطفل بهدوء. حشوات وفلورايد ومتابعة نمو الأسنان.','زيارة لطيفة','من ٤٠٠ ج',-20,.9]];
var items=$$('#svlist li'),tooth=$('#tooth'),sc=$('#svcard'),base={r:0,s:1},mx=0,my=0,idx=0;
function setSv(i){if(i===idx)return;idx=i;items.forEach(function(l,k){l.classList.toggle('on',k===i)});
 var d=SV[i];
 gsap.timeline().to('.svtxt>*',{opacity:0,y:12,duration:.18,stagger:.02}).add(function(){$('#svt').textContent=d[0];$('#svd').textContent=d[1];$('#svm1').textContent=d[2];$('#svm2').textContent=d[3]})
  .to('.svtxt>*',{opacity:1,y:0,duration:.45,stagger:.06,ease:'power3.out'});
 gsap.to(base,{r:d[4],s:d[5],duration:.9,ease:'elastic.out(1,.55)'});
 gsap.fromTo('#halo',{scale:.6,opacity:.4},{scale:1,opacity:1,duration:.8,ease:'power3.out'});}
items.forEach(function(l,i){l.addEventListener('pointerenter',function(){setSv(i)});l.addEventListener('click',function(){setSv(i)})});
sc.addEventListener('pointermove',function(e){var r=sc.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});
sc.addEventListener('pointerleave',function(){mx=0;my=0});
var smx=0,smy=0,svis=true;new IntersectionObserver(function(e){svis=e[0].isIntersecting}).observe(sc);
gsap.ticker.add(function(){if(!svis)return;var t=performance.now()/1000;smx+=(mx-smx)*.08;smy+=(my-smy)*.08;
 tooth.style.transform='translate(calc(-50% + '+(smx*50)+'px),calc(-50% + '+(Math.sin(t*1.4)*12+smy*40)+'px)) rotate('+(base.r+smx*18+Math.sin(t*.8)*3)+'deg) scale('+base.s+')'});
gsap.from('.svlist li',{x:60,opacity:0,stagger:.08,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'#svlist',start:'top 80%'}});
gsap.from('.svcard',{y:80,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.svcard',start:'top 85%'}});
// headings
$$('.sh').forEach(function(s){gsap.from(s.children,{y:50,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 82%'}})});
// room
gsap.timeline({scrollTrigger:{trigger:'#room',start:'top top',end:'bottom bottom',scrub:.4}})
 .to('.rimg',{scale:1,borderRadius:0,ease:'none',duration:1},0).to('.rimg>img',{scale:1,ease:'none',duration:1},0)
 .to('.rcopy',{opacity:1,y:0,duration:.4},.7);
gsap.set('.rcopy',{y:60});
// doctors
gsap.from('.doc,.dtxt',{y:90,opacity:0,stagger:.14,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.docs',start:'top 82%'}});
if(matchMedia('(pointer:fine)').matches)$$('.tilt').forEach(function(c){var rx=gsap.quickTo(c,'rotationX',{duration:.5}),ry=gsap.quickTo(c,'rotationY',{duration:.5});
 gsap.set(c,{transformPerspective:900});
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*14);rx(-((e.clientY-r.top)/r.height-.5)*14)});
 c.addEventListener('pointerleave',function(){rx(0);ry(0)})});
// booking
var d='السبت',t='١٢:٣٠ م';
[['#days',function(b){d=b.textContent}],['#times',function(b){t=b.textContent}]].forEach(function(g){var wrap=$(g[0]);
 wrap.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;wrap.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');g[1](b);gsap.fromTo(b,{scale:.9},{scale:1,duration:.4,ease:'back.out(3)'})})});
gsap.from('.bl>*',{y:50,opacity:0,stagger:.12,duration:.9,scrollTrigger:{trigger:'#book',start:'top 75%'}});
gsap.from('.ticket',{y:120,rotation:3,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.ticket',start:'top 88%'}});
$('#form').addEventListener('submit',function(e){e.preventDefault();
 $('#okp').textContent='يوم '+d+' الساعة '+t+'. هنكلمك على الواتساب للتأكيد.';
 var ok=$('#ok');ok.style.pointerEvents='auto';
 gsap.timeline().to(ok,{clipPath:'circle(150% at 50% 90%)',duration:.8,ease:'power3.inOut'})
  .to('.okc circle',{strokeDashoffset:0,duration:.6,ease:'power2.out'},'-=.1').to('.okc path',{strokeDashoffset:0,duration:.4},'-=.1')
  .from('.okc h3,.okc p',{y:20,opacity:0,stagger:.1,duration:.5},'-=.3');});
// footer
gsap.from('footer .big',{yPercent:40,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'footer',start:'top 85%'}});
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();scrollTo({top:t.getBoundingClientRect().top+scrollY,behavior:'smooth'})})});
})();
