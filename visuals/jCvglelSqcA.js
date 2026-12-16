{
const D='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>D[d]);
const NJ='اأإآءؤدذرزوةىٱ';
const strip=s=>s.replace(/[ً-ٰٟۖ-ۭ‍]/g,'');
const card=(h,s,c)=>`<div class="card${c?' '+c:''}">${h}${s?`<small>${s}</small>`:''}</div>`;
const duo=(...a)=>`<div class="duo">${a.join('')}</div>`;
const tri=a=>`<div class="tri">${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
const steps=a=>`<ol class="steps">${a.map((x,i)=>`<li><b class="${['c-r','c-b',''][i%3]}">${ar(i+1)}</b>${x}</li>`).join('')}</ol>`;
const tbl=(hd,rows)=>`<table class="tb">${hd?`<tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const mk=a=>`<div class="mkl">${a.map(([w,k])=>`<span class="mk ${k}">${w}</span>`).join(' ')}</div>`;
const legend=mk([['اسم','n'],['ماضٍ','v1'],['مضارع','v2'],['أمر','v3'],['حرف','h']]);
const flow=a=>`<div class="route">${a.map(x=>`<span>${x}</span>`).join('<i>←</i>')}</div>`;

const S=[
{t:'الافتتاح',c:0,b:[['lg c-k','منظومة الشبراوي'],['c-r','الدرس الخامس']],p:[['h','الدرس الخامس في النحو'],['p','وصلنا إلى أحوال الفعل'],['r','من يرغب في حفظ المنظومة فليأتِ في الأسبوع القادم وقد حفظ خمسة أبيات أو أكثر']]},
{t:'مراجعة الماضي',c:60,b:[['c-k','قرأَ · كتبَ · فهمَ'],['c-r','قرآ · كتبا · فهما'],['c-b','قرؤوا · كتبوا · فهموا']],p:[['h','آخر حرف من الفعل'],['p','الهمزة في «قرأ»، والباء في «كتب»، والميم في «فهم»: عليها فتحة'],['x',tbl(['الفاعل','الفعل','على آخره'],[['الرجل','قرأَ · كتبَ · فهمَ','فتحة'],['الطالبان','قرآ · كتبا · فهما','فتحة'],['الطلاب','قرؤوا · كتبوا · فهموا','ضمة']])]]},
{t:'أين الضمة يا عادل؟',c:164,b:[['lg c-k','قرأْتُ · كتبْتُ · فهمْتُ'],['c-r','السؤال عن الهمزة والباء والميم']],p:[['h','أين الضمة؟'],['p','قال عادل: عليها ضمة! فكتبها الشيخ على السبورة'],['x',duo(card('التاء','عليها ضمة، ونحن متفقان على هذا'),card('الهمزة والباء والميم','عليها سكون','ok'))],['r','نسأل عن آخر حرف من الفعل نفسه، لا عن التاء']]},
{t:'سبع حالات للماضي',c:400,b:[['c-k','قرأَ · قرآ'],['c-r','قرؤوا'],['c-b','قرأْتُ · قرأْنَ · قرأْنا'],['sm c-k','سعى · دعا · رمى']],p:[['h','الماضي: سبع حالات'],['x',tbl(['يأتي','مثال'],[['مفتوحًا','قرأَ · كتبا'],['مضمومًا','قرؤوا · كتبوا'],['ساكنًا','أنا قرأْتُ · النساء قرأْنَ · نحن قرأْنا'],['السابعة: المعتلّ','سعى · دعا · رمى']])]]},
{t:'مراجعة الأمر',c:479,b:[['c-k','اقرأْ · اكتبْ · افهمْ'],['c-r','اقرآ · اقرؤوا · اقرئي'],['c-b','اقرأَنّ يا محمد']],p:[['h','أحوال فعل الأمر'],['x',tbl(['يُبنى على','مثال'],[['السكون','اقرأْ · للمفرد المذكر'],['السكون','اقرأْنَ · لنون النسوة'],['حذف النون','اقرآ · اقرؤوا · اقرئي'],['الفتح','اقرأَنّ · مع نون التوكيد'],['حذف العلّة','اسعَ · ادعُ · ارمِ']])]]},
{t:'متى يُبنى المضارع؟',c:610,b:[['c-r','النساء يقرأْنَ'],['c-b','هل يقرأَنّ؟ هل يكتبَنّ؟']],p:[['h','المضارع مع النونين'],['x',duo(card('يقرأْنَ','مبني على السكون: نون النسوة'),card('يقرأَنّ','مبني على الفتح: نون التوكيد'))],['r','انتهينا من حالات البناء: الماضي، والأمر، والمضارع إذا لحقته إحدى النونين']]},
{t:'المضارع المعتلّ',c:675,b:[['lg c-k','يسعى · يدعو · يرمي'],['c-r','ضمة مقدّرة']],p:[['h','إذا كان معتلّ الآخر'],['p','هل ظهرت الضمة على «يسعى»؟ لا. ويمكن أن تُنطق على الواو والياء، لكنها ثقيلة'],['r','مرفوع بضمة مقدّرة، منع من ظهورها الثقل مع الواو والياء، أو التعذّر مع الألف']]},
{t:'المضارع الصحيح',c:746,b:[['c-k','يقرأُ · يكتبُ · يفهمُ'],['c-r','لن يقرأَ · لن يكتبَ'],['c-b','لم يقرأْ · لم يكتبْ']],p:[['h','إذا كان صحيح الآخر'],['x',tbl(null,[['يُرفع بالضمة','يقرأُ · يكتبُ · يفهمُ'],['يُنصب بالفتحة','لن يقرأَ · لن يكتبَ · لن يفهمَ'],['يُجزم بالسكون','لم يقرأْ · لم يكتبْ · لم يفهمْ']])]]},
{t:'نصب المعتلّ وجزمه',c:836,b:[['c-k','لن يسعى · لن يدعوَ · لن يرميَ'],['c-r','لم يسعَ · لم يدعُ · لم يرمِ']],p:[['h','المعتلّ: ست حالات مع الصحيح'],['x',tbl(null,[['الرفع','بضمة مقدّرة'],['النصب','فتحة مقدّرة على الألف، وظاهرة على الواو والياء'],['الجزم','بحذف حرف العلّة']])],['r','والصحيح يُرفع بالضمة، ويُنصب بالفتحة، ويُجزم بالسكون']]},
{t:'الأفعال الخمسة',c:1009,b:[['c-k','يكتبان · تكتبان'],['c-r','يكتبون · تكتبون'],['c-b','تكتبين']],p:[['h','الأفعال الخمسة'],['p','«هل تقرئين يا هند؟» · «هل تقرآن؟» · «هما يقرآن» · «هم يقرؤون»'],['p','لحقته ياء المؤنثة المخاطبة، أو ألف الاثنين، أو واو الجماعة'],['r','تُرفع بثبوت النون، وتُجزم وتُنصب بحذفها'],['p','لم يقرؤوا · لن يكتبوا']]},
{t:'البقرة ٣٨: قلنا اهبطوا',c:1186,b:[['qr c-r',"قُلْنَا ٱهْبِطُواْ مِنْهَا جَمِيعًاۖ فَإِمَّا يَأْتِيَنَّكُم مِّنِّي هُدًى فَمَن تَبِعَ هُدَايَ فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],['sm c-b','سورة البقرة · الآية ٣٨ · ص ٧']],p:[['h','نستخرج الأفعال في صفحة ٧'],['x',tbl(['الفعل','حاله'],[['قلنا','ماضٍ مبني على السكون · قالوا على الضم · قال على الفتح'],['اهبطوا','أمر مبني على حذف النون · اهبطا · اهبطي']])]]},
{t:'يأتينّكم وتبع ويحزنون',c:1260,b:[['c-r',"فَإِمَّا يَأْتِيَنَّكُم"],['c-k',"فَمَن تَبِعَ"],['c-b',"وَلَا هُمْ يَحْزَنُونَ"]],p:[['h','ثلاثة أفعال'],['x',tbl(['الفعل','حاله'],[['يأتينّكم','مضارع مبني على الفتح؛ اتصلت به نون التوكيد الثقيلة · النساء يأتين: على السكون'],['تبع','ماضٍ مبني على الفتح · تبعوا على الضم'],['يحزنون','مضارع مرفوع بثبوت النون · يحزنان · تحزنين']])]]},
{t:'البقرة ٣٩',c:1381,b:[['qr c-r',"وَٱلَّذِينَ كَفَرُواْ وَكَذَّبُواْ بِـَٔايَٰتِنَآ أُوْلَـٰٓئِكَ أَصْحَٰبُ ٱلنَّارِۖ هُمْ فِيهَا خَٰلِدُونَ"],['sm c-b','سورة البقرة · الآية ٣٩']],p:[['h','كم فعلًا فيها؟ اثنان'],['x',tbl(['الفعل','حاله'],[['كفروا','ماضٍ مبني على الضم · أنا ما كفرتُ: على السكون'],['كذّبوا','ماضٍ مبني على الضم · كذّبَ: على الفتح']])]]},
{t:'البقرة ٤٠',c:1454,b:[['qr c-r',"يَٰبَنِيٓ إِسْرَـٰٓءِيلَ ٱذْكُرُواْ نِعْمَتِيَ ٱلَّتِيٓ أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُواْ بِعَهْدِيٓ أُوفِ بِعَهْدِكُمْ وَإِيَّـٰيَ فَٱرْهَبُونِ"],['sm c-b','سورة البقرة · الآية ٤٠']],p:[['h','خمسة أفعال'],['x',tbl(['الفعل','حاله'],[['اذكروا','أمر مبني على حذف النون · اذكرا · اذكري'],['أنعمتُ','ماضٍ مبني على السكون · أنعمَ: على الفتح'],['أوفوا','أمر مبني على حذف النون · أوفِ · أوفي'],['أُوفِ','مضارع مجزوم بحذف حرف العلّة'],['فارهبون','أمر مبني على حذف النون']])],['r','فعل الأمر لا يُبنى على الضم أبدًا']]},
{t:'نون الوقاية',c:1779,b:[['c-k','الرجال يكرمونني'],['c-r','ولم يكرموني'],['c-b','فارهبون ← فارهبوني']],p:[['h','ما هذه النون؟'],['p','«يكرمونني»: فيها نونان؛ الأولى علامة الرفع، والثانية نون الوقاية، ثم ياء المتكلم'],['p','«ولم يكرموني»: حُذفت نون الرفع للجزم، وبقيت نون الوقاية'],['r','«فارهبون» أصلها «فارهبوني»، فحُذفت الياء تخفيفًا، وهذا كثير في كتاب الله']]},
{t:'البقرة ٤١–٤٦',c:1918,b:[['c-k',"وَءَامِنُواْ بِمَآ أَنزَلْتُ"],['c-r',"وَٱسْتَعِينُواْ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ"],['c-b',"ٱلَّذِينَ يَظُنُّونَ أَنَّهُم مُّلَٰقُواْ رَبِّهِمْ"]],p:[['h','كم فعلًا؟'],['p','«آمنوا» و«استعينوا»: أمر مبني على حذف النون · «يظنون»: مضارع مرفوع بثبوت النون'],['p','قال محمد: «ملاقو» فعل! هل تسبقها «قد»؟ لا. وتقبل أل: «الملاقي»، فهي اسم'],['r','و«راجعون»: «الراجعون» اسم'],['q','إذا أخطأ الطالب فهذا يدل على أنه حيّ معي، أما إذا صار يهزّ رأسه فهو يقلّد الآخرين']]},
{t:'البقرة ٤٧–٤٨',c:2125,b:[['qr c-r',"وَٱتَّقُواْ يَوْمًا لَّا تَجْزِي نَفْسٌ عَن نَّفْسٍ شَيْـًٔا وَلَا يُقْبَلُ مِنْهَا شَفَٰعَةٌ وَلَا يُؤْخَذُ مِنْهَا عَدْلٌ وَلَا هُمْ يُنصَرُونَ"],['sm c-b','سورة البقرة · الآية ٤٨']],p:[['h','خمسة أفعال'],['p','في الآية ٤٧: «اذكروا» أمر على حذف النون، و«أنعمتُ» ماضٍ على السكون'],['x',tbl(['الفعل','حاله'],[['اتقوا','أمر مبني على حذف النون'],['تجزي','مضارع مرفوع بضمة مقدّرة'],['يُقبل · يؤخذ','مضارع مرفوع بالضمة'],['يُنصرون','مضارع مرفوع بثبوت النون']])]]},
{t:'الواجب',c:2230,b:[['lg c-r','صفحة ٣١٦'],['c-k','استخرج الأفعال']],p:[['h','الواجب'],['x',steps(['افتح صفحة ٣١٦ من المصحف','استخرج الأفعال كلها','قل: ماضٍ مبني، مضارع مبني، منصوب، مرفوع… وهكذا'])],['g','درسنا اليوم كان تطبيقًا، وهو أحبّ إليّ من أن نستمر ونحن لم نفهم']]}
];

const $=s=>document.querySelector(s);
const stage=$('#stage'),board=$('#board'),paper=$('#paper'),segs=$('#segs'),toc=$('#toc'),now=$('#now'),playB=$('#play');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const handSVG='<div id="hand" aria-hidden="true"><svg viewBox="0 0 170 110"><defs><linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b13345"/><stop offset=".45" stop-color="#7b1e2c"/><stop offset="1" stop-color="#4d111b"/></linearGradient><linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d39c"/><stop offset="1" stop-color="#9c7a36"/></linearGradient></defs><g transform="translate(10 22) rotate(32)" opacity=".18"><rect x="16" y="-5" width="140" height="13" rx="6.5" fill="#000"/></g><g transform="rotate(32)"><path d="M0 0 L16 -4.5 L16 4.5 Z" fill="url(#pn)"/><path d="M2 0 L16 0" stroke="#5a4520" stroke-width=".8"/><rect x="15" y="-5.5" width="20" height="11" rx="2" fill="#2b2b2b"/><rect x="15" y="-5.5" width="20" height="3" rx="1.5" fill="#555"/><rect x="34" y="-6.5" width="5" height="13" fill="url(#pn)"/><rect x="38" y="-6.5" width="112" height="13" rx="6.5" fill="url(#pb)"/><rect x="44" y="-4.5" width="100" height="2.2" rx="1.1" fill="#fff" opacity=".28"/><path d="M110 -7 H146 Q150 -7 150 -3" fill="none" stroke="url(#pn)" stroke-width="2.6" stroke-linecap="round"/><rect x="146" y="-6.5" width="5" height="13" fill="url(#pn)"/></g></svg></div>';
let cur=0,t=0,total=1,playing=!RM,acts=[],last=0;

function pieces(words){
  const list=[];let html=[];
  words.forEach(w=>{let out='';w.forEach((pc,i)=>{let s=pc;
    if(i>0&&!NJ.includes(strip(w[i-1]).slice(-1)))s='‍'+s;
    if(i<w.length-1&&!NJ.includes(strip(pc).slice(-1)))s+='‍';
    const k=list.length;list.push(pc);out+=`<span class="pc${k%2?'':' bl'}">${s}</span>`});html.push(out)});
  return {html:html.join(' '),list};
}
function build(){
  const s=S[cur];
  let bh='<div class="bh"><span class="c-r">المادة: نحو</span><span class="c-b">بسم الله الرحمن الرحيم</span><span></span></div><div class="bin">';
  if(s.v){const pz=pieces(s.v.w);
    bh+=`<div class="ref">${s.v.ref}</div><div class="vl">${pz.html}</div><div class="chips">${pz.list.map((p,k)=>`<span class="chip${k%2?'':' bl'}"><i>${ar(k+1)}</i>${strip(p).length?p:''}</span>`).join('')}</div><div class="tot"></div>`;
  } else bh+=s.b.map(([c,h])=>`<div class="bw ${c}">${h}</div>`).join('');
  board.innerHTML=bh+'</div>';
  paper.innerHTML='<div class="pin">'+s.p.map(([ty,h])=>{const [k,...x]=ty.split(' '),c=x.join(' ');
    if(k==='B')return '<i class="bm"></i>';
    if(k==='h')return `<h2 class="w">${h}</h2>`;
    if(k==='x')return `<div class="w blk">${h}</div>`;
    return `<p class="w ${k==='p'?'':k} ${c}">${h}</p>`}).join('')+'</div>'+handSVG;
  plan();
}
function dur(el,ms,lo,hi){return Math.max(lo,Math.min(hi,el.textContent.trim().length*ms))}
function plan(){
  acts=[];let at=250;
  const add=(d,fn,h)=>{acts.push({s:at,d,fn,h});at+=d};
  board.querySelectorAll('.bw').forEach(el=>{add(el.classList.contains('noln')?900:dur(el,26,500,2600),p=>clip(el,p));at+=150});
  for(const el of paper.querySelector('.pin').children){
    if(el.classList.contains('bm')){
      const vl=board.querySelector('.vl'),pcs=[...board.querySelectorAll('.pc')],ch=[...board.querySelectorAll('.chip')],tot=board.querySelector('.tot');
      at+=200;add(dur(vl,45,800,3000),p=>clip(vl,p));at+=400;
      add(0,()=>{tot.classList.remove('done');setT(tot,'')});
      pcs.forEach((pc,k)=>add(800,p=>{const on=p>0;pc.classList.toggle('b',on&&pc.classList.contains('bl'));ch[k].classList.toggle('on',on);if(on)setT(tot,'العدد: '+ar(k+1))}));
      at+=200;add(600,p=>{if(p>0){setT(tot,'= '+ar(pcs.length)+(pcs.length>10?' كلمة':' كلمات'));tot.classList.add('done')}});at+=600;
      continue;
    }
    add(el.classList.contains('blk')?1200:dur(el,52,700,4800),p=>clip(el,p),true);at+=300;
  }
  total=at+3000;
  if(RM)t=total;
}
function setT(el,v){if(el.textContent!==v)el.textContent=v}
function clip(el,p){
  const L=el._L;if(!L)return null;let cp,pos;
  if(p>=1){cp='none';const l=L[L.length-1];pos={x:el._x+l.l,y:el._y+(l.t+l.b)/2}}
  else if(p<=0){cp='inset(0 0 0 100%)';const l=L[0];pos={x:el._x+l.r,y:el._y+(l.t+l.b)/2}}
  else{const sum=L.reduce((a,l)=>a+l.r-l.l,0);let g=p*sum,j=0;while(j<L.length-1&&g>L[j].r-L[j].l){g-=L[j].r-L[j].l;j++}
    const l=L[j],x=Math.max(l.l,l.r-g),ct=j?(L[j-1].b+l.t)/2:-4,cb=j<L.length-1?(l.b+L[j+1].t)/2:el._h+8,w=el._w+8;
    cp=`polygon(-8px -8px,${w}px -8px,${w}px ${cb}px,${x}px ${cb}px,${x}px ${ct}px,-8px ${ct}px)`;
    pos={x:el._x+x,y:el._y+l.t+(l.b-l.t)*.62}}
  if(el._cp!==cp){el.style.clipPath=cp;el._cp=cp}
  return pos;
}
function measure(el,ref){
  const er=el.getBoundingClientRect(),rr=ref.getBoundingClientRect();
  el._x=er.left-rr.left;el._y=er.top-rr.top;el._w=er.width;el._h=er.height;
  if(el.classList.contains('blk')||el.classList.contains('noln')){el._L=[{t:0,b:er.height,l:0,r:er.width}];return}
  const rg=document.createRange();rg.selectNodeContents(el);const rows=[];
  for(const q of rg.getClientRects()){if(q.width<1||q.height<1)continue;
    const tp=q.top-er.top,bt=q.bottom-er.top,m=(tp+bt)/2,l=q.left-er.left,r=q.right-er.left;
    const o=rows.find(o=>m>o.t&&m<o.b);
    if(o){o.t=Math.min(o.t,tp);o.b=Math.max(o.b,bt);o.l=Math.min(o.l,l);o.r=Math.max(o.r,r)}else rows.push({t:tp,b:bt,l,r})}
  rows.sort((a,b)=>a.t-b.t);el._L=rows.length?rows:[{t:0,b:er.height,l:0,r:er.width}];
}
function fit(box){let k=1,n=0;box.style.setProperty('--k',k);while(box.scrollHeight>box.clientHeight+1&&n++<14){k-=.05;box.style.setProperty('--k',k)}}
function relayout(){
  const bin=board.querySelector('.bin'),pin=paper.querySelector('.pin');if(!bin||!pin)return;
  fit(bin);fit(pin);
  board.querySelectorAll('.bw,.vl').forEach(el=>measure(el,board));
  pin.querySelectorAll('.w').forEach(el=>measure(el,paper));
  for(const a of acts)a._r=0;
  document.querySelectorAll('[style*="clip-path"]').forEach(el=>{el._cp=null});
  render();
}
function render(){
  let hp=null;
  for(const a of acts){const p=a.d?Math.min(1,Math.max(0,(t-a.s)/a.d)):(t>=a.s?1:0);const r=a.fn(p);if(a.h&&t>=a.s&&t<a.s+a.d+450&&r)hp=r}
  const hand=document.getElementById('hand');
  if(hand){if(hp&&!RM){hand.style.transform=`translate(${hp.x}px,${hp.y}px)`;hand.classList.add('on')}else hand.classList.remove('on')}
  const f=segs.children[cur]?.firstChild;if(f)f.style.width=Math.min(100,t/total*100)+'%';
}
function setPlay(v){playing=v;playB.textContent=v?'❚❚':'▶';playB.setAttribute('aria-label',v?'إيقاف مؤقت':'تشغيل')}
function go(i,keepHash){
  cur=Math.max(0,Math.min(S.length-1,i));t=0;build();
  [...segs.children].forEach((s,k)=>{s.firstChild.style.width=k<cur?'100%':'0'});
  [...toc.querySelectorAll('button')].forEach((b,k)=>b.setAttribute('aria-current',k===cur?'true':'false'));
  now.textContent=`المشهد ${ar(cur+1)} من ${ar(S.length)}: ${S[cur].t}`;
  if(!keepHash&&!synced&&location.hash!=='#s'+(cur+1))try{history.replaceState(null,'','#s'+(cur+1))}catch(e){}
  relayout();
}
/* Sync with the lesson's video player when this page is shown inside the Sheikh's site (same origin).
   The player sends {source:'lesson-player',type:'sync',t,playing,rate}; this page sends back
   {source:'lesson-scenes',type:'ready'|'play'|'pause'|'seek',t?,cues?}. Without a player it runs on its own. */
const FROM='lesson-scenes',TO='lesson-player';
let synced=false,aT=0,aAt=0,aRate=1;
const send=(type,x)=>{try{if(parent!==window&&location.origin!=='null')parent.postMessage(Object.assign({source:FROM,type},x||{}),location.origin)}catch(e){}};
const sceneAt=v=>{let i=0;for(let k=0;k<S.length;k++)if(S[k].c<=v)i=k;return i};
const audioNow=()=>aT+(playing?(performance.now()-aAt)/1000*aRate:0);
addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==location.origin)return;
  const d=e.data;if(!d||d.source!==TO||d.type!=='sync')return;
  synced=true;aT=Math.max(0,+d.t||0);aAt=performance.now();aRate=+d.rate||1;setPlay(!!d.playing);
  const i=sceneAt(aT);if(i!==cur)go(i,true);
});
function pick(i,start){
  i=Math.max(0,Math.min(S.length-1,i));
  if(synced){send('seek',{t:S[i].c});aT=S[i].c;aAt=performance.now();go(i,true)}
  else{go(i);if(start&&!RM)setPlay(true)}
}
function toggle(){
  if(synced){aT=audioNow();aAt=performance.now();send(playing?'pause':'play');setPlay(!playing)}
  else{if(!playing&&t>=total&&cur===S.length-1)go(0);setPlay(!playing)}
}
const clock=v=>ar(Math.floor(v/60)+':'+String(v%60).padStart(2,'0'));
segs.innerHTML=S.map(()=>'<div class="seg"><i></i></div>').join('');
toc.innerHTML=S.map((s,k)=>`<li><button type="button" data-k="${k}"><span>${ar(k+1)}</span>${s.t}<small>${clock(s.c)}</small></button></li>`).join('');
toc.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.k,true)});
$('#prev').addEventListener('click',()=>pick(cur-1));
$('#next').addEventListener('click',()=>pick(cur+1));
$('#again').addEventListener('click',()=>pick(cur,true));
playB.addEventListener('click',toggle);
stage.addEventListener('click',toggle);
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('button,input'))return;
  if(e.key==='ArrowLeft'){pick(cur+1);e.preventDefault()}else if(e.key==='ArrowRight'){pick(cur-1);e.preventDefault()}else if(e.key===' '){toggle();e.preventDefault()}});
addEventListener('hashchange',()=>{const m=/^#s(\d+)$/.exec(location.hash);if(!synced&&m&&+m[1]-1!==cur)go(+m[1]-1,true)});
const ro=new ResizeObserver(()=>relayout());ro.observe(stage);
if(document.fonts){document.fonts.ready.then(relayout);document.fonts.addEventListener?.('loadingdone',relayout)}
function loop(ts){const dt=last?Math.min(100,ts-last):0;last=ts;
  if(synced){const a=audioNow(),i=sceneAt(a);if(i!==cur)go(i,true);t=RM?total:Math.min(total,Math.max(0,(a-S[cur].c)*1000))}
  else if(playing&&!RM){t+=dt;if(t>=total){if(cur<S.length-1)go(cur+1);else{t=total;setPlay(false)}}}
  render();requestAnimationFrame(loop)}
if(/[?&]embed\b/.test(location.search)){document.documentElement.classList.add('embed');playing=false}
const m0=/^#s(\d+)$/.exec(location.hash);
setPlay(playing);go(m0?+m0[1]-1:0,true);
send('ready',{cues:S.map(s=>s.c)});
requestAnimationFrame(loop);
}
