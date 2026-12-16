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
{t:'الافتتاح',c:0,b:[['lg c-k','منظومة الشبراوي'],['c-r','الدرس السادس']],p:[['h','الدرس السادس في النحو'],['p','وصلنا إلى الإعراب، البيت الخامس عشر'],['r','لكن قبل ذلك نسأل عن واجب صفحة ٣١٦؛ فالنحو يحتاج إلى أن يكون حيًّا']]},
{t:'طه ٦٥: ضع «قد»',c:120,b:[['qr c-r',"قَالُواْ يَٰمُوسَىٰٓ إِمَّآ أَن تُلْقِيَ وَإِمَّآ أَن نَّكُونَ أَوَّلَ مَنْ أَلْقَىٰ"],['sm c-b','سورة طه · الآية ٦٥ · ص ٣١٦']],p:[['h','كيف نعرف الفعل؟'],['p','خذ الكلمة وحدها، وضع قبلها «قد»: فإن صلحت فهي فعل'],['x',duo(card('قد قالوا · قد تلقي · قد نكون · قد ألقى','تصلح، فهي أفعال','ok'),card('قد موسى','لا تصلح','no'))]]},
{t:'طه ٦٦',c:287,b:[['qr c-r',"قَالَ بَلْ أَلْقُواْۖ فَإِذَا حِبَالُهُمْ وَعِصِيُّهُمْ يُخَيَّلُ إِلَيْهِ مِن سِحْرِهِمْ أَنَّهَا تَسْعَىٰ"],['sm c-b','سورة طه · الآية ٦٦']],p:[['h','أربعة أفعال'],['p','نايف يحضر أول مرة، فجرّب معه الطلاب «قد» على كل كلمة وحدها'],['x',tbl(['الكلمة','مع قد'],[['قال','قد قال: فعل'],['يُخيَّل','قد يُخيَّل: فعل'],['تسعى','قد تسعى: فعل'],['ألقوا','لا تصلح معها «قد»؛ لأنها أمر مبني على حذف النون']])]]},
{t:'طه ٦٧–٦٨',c:470,b:[['c-r',"فَأَوْجَسَ فِي نَفْسِهِۦ خِيفَةً مُّوسَىٰ"],['c-b',"قُلْنَا لَا تَخَفْ إِنَّكَ أَنتَ ٱلْأَعْلَىٰ"]],p:[['h','فأوجس · قلنا · لا تخف'],['x',tbl(['الفعل','حاله'],[['أوجس','قد أوجس: فعل'],['قلنا','ماضٍ مبني على السكون؛ لأنه اتصل بـ«نا» · قالوا على الضم · قال على الفتح'],['لا تخف','مضارع مجزوم، وعلامة جزمه السكون']])]]},
{t:'طه ٦٩',c:591,b:[['qr c-r',"وَأَلْقِ مَا فِي يَمِينِكَ تَلْقَفْ مَا صَنَعُوٓاْۖ إِنَّمَا صَنَعُواْ كَيْدُ سَٰحِرٍۖ وَلَا يُفْلِحُ ٱلسَّاحِرُ حَيْثُ أَتَىٰ"],['sm c-b','سورة طه · الآية ٦٩']],p:[['h','كم فعلًا في هذه الآية؟'],['x',tbl(['الفعل','حاله'],[['ألقِ','أمر مبني على حذف حرف العلّة'],['تلقفْ','مضارع مجزوم، وعلامة جزمه السكون'],['صنعوا','ماضٍ مبني على الضم'],['يُفلحُ','قد يفلح: مضارع مرفوع بالضمة'],['أتى','قد أتى: ماضٍ مبني على فتح مقدّر']])],['g','ميّز الكلمة عن جارتيها بالألوان، وإن لم تكن معك ألوان ففكّر أنك كتبتها بالألوان']]},
{t:'الباب الثالث: الإعراب',c:884,b:[['c-r','الباب الثالث في الإعراب'],['sm c-k','وحدُّ الإعرابِ تغييرُ الأواخرِ من'],['sm c-k','اسمٍ وفعلٍ أتى من بعدِ ذي عَمَلِ']],p:[['h','ما هو الإعراب؟'],['r','الإعراب: تغيير الأواخر'],['p','كتب الشيخ على السبورة ثلاث كلمات، ونظر في أحوالها: نايف، ومحمد، وعلي']]},
{t:'نايف ومحمد وعلي',c:952,b:[['c-k','هذا نايفٌ · محمدٌ · عليٌّ'],['c-r','رأيتُ نايفًا · محمدًا · عليًّا'],['c-b','نظرتُ إلى نايفٍ · محمدٍ · عليٍّ']],p:[['h','تغيير الأواخر'],['x',tbl(null,[['ضمتان','هذا نايفٌ'],['فتحتان','رأيتُ نايفًا'],['كسرتان','نظرتُ إلى نايفٍ']])],['r','الأواخر: الفاء في «نايف»، والدال في «محمد»، والياء في «علي»']]},
{t:'لماذا تغيّر الآخر؟',c:1076,b:[['lg c-r','العوامل'],['c-k','أتى من بعد ذي عمل']],p:[['h','لأنه سبقته عوامل'],['x',tbl(null,[['هذا نايفٌ','خبر مرفوع'],['رأيتُ نايفًا','مفعول به منصوب، علامة نصبه الفتحة'],['نظرتُ إلى نايفٍ','مجرور، علامة جرّه الكسرة']])],['r','وهذا التغيير يكون للاسم وللفعل']]},
{t:'إعراب الفعل',c:1153,b:[['c-k','يحضرُ محمدٌ'],['c-r','لن يحضرَ زيدٌ · لن أضربَ محمدًا'],['c-b','لم يحضرْ · بمحمدٍ']],p:[['h','الفعل الذي يُعرب'],['p','الماضي دائمًا مبني، والأمر دائمًا مبني؛ فالذي يُعرب هو المضارع إذا لم تلحقه نون النسوة ولا نون التوكيد'],['x',tbl(null,[['يحضرُ محمدٌ','لم يسبقها عامل فرُفعت'],['لن يحضرَ','جاء العامل الناصب فانتصبت'],['لم يحضرْ','جاء الجازم فجُزمت']])]]},
{t:'أنواع الإعراب أربعة',c:1327,b:[['sm c-k','فالرفعُ والنصبُ في غيرِ الحروفِ وما'],['sm c-k','يختصُّ بالجرِّ إلّا الاسمُ فامتثِلِ'],['sm c-k','والجزمُ للفعلِ فالأنواعُ أربعةٌ'],['sm c-k','وليسَ للحرفِ إعرابٌ فلا تُطِلِ'],['noln',tri(['رفع','نصب','جر','جزم'])]],p:[['h','أنواع الإعراب'],['x',tbl(['النوع','يدخل'],[['الرفع','الاسم والفعل'],['النصب','الاسم والفعل'],['الجر','الاسم وحده'],['الجزم','الفعل وحده']])],['r','وليس للحرف إعراب'],['p sm','فالاسم ليس له جزم، والفعل ليس له جر']]},
{t:'لكل نوع علامات',c:1431,b:[['c-k','لكلِّ نوعٍ علاماتٌ مفصّلةٌ'],['noln',tri(['الرفع ٤','النصب ٥','الجر ٣','الجزم ٢'])]],p:[['h','علامات الإعراب'],['x',tbl(['النوع','عدد علاماته'],[['الرفع','أربع'],['النصب','خمس'],['الجر (الخفض)','ثلاث'],['الجزم','اثنتان']])],['r','والعلامات قد تكون حركات، وقد تكون حروفًا، وقد تكون حذفًا']]},
{t:'علامات الرفع',c:1508,b:[['c-r','الباب الرابع: علامات الإعراب'],['sm c-k','فالرفعُ بالضمِّ أو بالواوِ أو ألفٍ'],['sm c-k','كذا بثابتِ نونٍ غيرِ منفصلِ']],p:[['h','علامات الرفع أربع'],['x',steps(['الضمة','الواو','الألف','ثبوت النون'])],['r','حركة، وحروف']]},
{t:'مثال خليل',c:1578,b:[['lg c-k','الطالبان يسألان'],['lg c-r','وذو علمٍ يجيبُ']],p:[['h','مثال خليل'],['p','لما بدأ الشيخ دروس النحو في الجامع قبل عشرين أو ثلاثين سنة، كان معهم طالب اسمه خليل، فذكر هذا المثال'],['x',tbl(['الكلمة','علامة الرفع'],[['الطالبان','الألف'],['يسألان','ثبوت النون'],['ذو','الواو'],['يجيبُ','الضمة']])]]},
{t:'من المصحف: صفحة ٣١٧',c:1696,b:[['c-r',"فَأَتْبَعَهُمْ فِرْعَوْنُ بِجُنُودِهِۦ"],['c-b',"لَّا تَخَٰفُ دَرَكًا وَلَا تَخْشَىٰ"],['c-k',"وَإِنِّي لَغَفَّارٌ"]],p:[['h','ابحث عن علامات الرفع'],['p','فتح نايف صفحة ٣١٧، فوجدوا الضمة'],['x',tbl(null,[['فرعونُ','اسم مفرد مرفوع، علامة رفعه الضمة'],['لا تخافُ','مضارع مرفوع، علامة رفعه الضمة'],['لغفّارٌ','عليه ضمة']])],['r','يمكنك أن تستخرجها من أي صفحة تقرؤها في المصحف أو في غيره']]},
{t:'مواضع الضمة',c:1924,b:[['sm c-k','فالضمُّ في جمعِ تكسيرٍ ومفردِهِ'],['sm c-k','وفي المضارعِ قطعًا غيرَ متّصلِ'],['sm c-k','بياءِ أنثى ولا واوٍ ولا ألفٍ'],['sm c-k','ونونِ توكيدٍ او نونِ الإناثِ يَلي'],['sm c-k','وسالمِ الجمعِ في الأنثى وملحقِهِ']],p:[['h','الضمة في أربعة مواضع'],['x',steps(['الاسم المفرد','جمع التكسير','جمع المؤنث السالم','الفعل المضارع الذي لم يتصل بآخره شيء'])]]},
{t:'التكسير والسالم',c:1996,b:[['c-k','كافر ← كفّار · كافرون'],['c-r','فاسق ← فسّاق · فاسقون'],['c-b','فاطمة ← فواطم · فاطمات']],p:[['h','ما معنى جمع التكسير؟'],['x',tbl(['المفرد','جمع تكسير','جمع سالم'],[['كافر','كفّار · كفَرة','كافرون'],['فاسق','فسّاق · فسَقة','فاسقون'],['فاطمة','فواطم','فاطمات']])],['r','السالم: الذي سلمت فيه صيغة المفرد'],['p sm','والتاء في «فاطمة» تاء التأنيث، لا قيمة لها في الجمع']]},
{t:'أمثلة من الطلاب',c:2161,b:[['c-k','يحضرُ محمدٌ والطلابُ والطالباتُ'],['c-r','يصومُ عليٌّ والرجالُ والبناتُ']],p:[['h','المواضع الأربعة في جملة'],['x',tbl(null,[['يحضرُ','فعل مضارع مرفوع بالضمة'],['محمدٌ','مفرد مرفوع بالضمة'],['الطلابُ','جمع تكسير مرفوع بالضمة'],['الطالباتُ','جمع مؤنث سالم مرفوع بالضمة']])],['g','وأتى نايف بمثاله: «يصوم عليٌّ والرجالُ والبناتُ»، فشكره الشيخ على المحاولة']]},
{t:'الأرض والجبال والسماوات',c:2341,b:[['lg c-k','الأرضُ والجبالُ'],['lg c-r','والسماواتُ تُشفقُ']],p:[['h','مثال من معنى آية'],['p','قال الشيخ: هذا هو معنى الآية، والضمة فيها في المواضع الأربعة'],['x',tbl(null,[['الأرضُ','مفرد'],['الجبالُ','جمع تكسير'],['السماواتُ','ملحق بجمع المؤنث السالم'],['تُشفقُ','فعل مضارع']])],['p sm','«السماوات» ملحق؛ لأنه مؤنث مجازي وليس مؤنثًا حقيقيًّا']]},
{t:'الواجب',c:2440,b:[['c-r','أمثلة مثل:'],['c-k','الأرضُ والجبالُ والسماواتُ تشفقُ']],p:[['h','الواجب'],['p','تذكّروا: المضارع إذا اتصلت به ياء المخاطبة أو واو الجماعة أو ألف الاثنين رُفع بثبوت النون، وإذا اتصلت به نون التوكيد أو نون الإناث بُني'],['r','الأسبوع القادم: هاتوا أمثلة فيها مثل «الأرض والجبال والسماوات تشفق»'],['g','حتى نفهم بقية أنواع الإعراب إن شاء الله']]}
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
