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
{t:'الافتتاح',c:0,b:[['lg c-k','منظومة الشبراوي'],['c-r','الدرس العاشر'],['sm c-k','والخفضُ بالياءِ فيما قد نصبتَ بها'],['sm c-k','كذاك في الخمسةِ الأسماءِ…']],p:[['h','الدرس العاشر في النحو'],['p','وصلنا إلى البيت ٣٦، وهو آخر أحوال الاسم: الخفض'],['p sm','الأبيات كما قرأها الشيخ في الدرس']]},
{t:'تذكير بعلامات الرفع',c:87,b:[['lg c-k','الطالبانِ يسألانِ'],['c-r','وذو علمٍ يُجيبُ']],p:[['h','علامات الرفع أربع'],['x',tbl(['العلامة','موضعها ومثاله'],[['الضمة','الأرضُ والجبالُ والسماواتُ تُشفقُ'],['الواو','أبوك والمسلمون في المسجد'],['ثبوت النون','الأفعال الخمسة'],['الألف','المثنى']])]]},
{t:'تذكير بعلامات النصب',c:153,b:[['lg c-k','إنّ محمدًا أخاكَ'],['c-r','وبناتِه أجمعينَ لن يتخلّفوا'],['c-b','رأيتُ المصلّينَ والمسجدَيْنِ']],p:[['h','علامات النصب خمس'],['x',tbl(['العلامة','موضعها'],[['الفتحة','إنّ الأرضَ والجبالَ لن تتحمّلَ'],['الألف','الأسماء الخمسة فقط'],['الكسرة','جمع المؤنث السالم: السماواتِ'],['الياء','جمع المذكر السالم والمثنى: المصلّين والمسجدَين'],['حذف النون','لن يتخلّفوا']])]]},
{t:'مثال يجمع علامات الجر',c:235,b:[['lg c-k','هل مررتَ بأفضلَ'],['c-r','من رجلٍ'],['c-b','وأخويه؟']],p:[['h','للخفض ثلاث علامات'],['x',tbl(['الكلمة','علامة الجر'],[['أفضلَ','الفتحة: من الأسماء التسعة الممنوعة من الصرف'],['رجلٍ','الكسرة، مثل: من الأرضِ والجبالِ والسماواتِ'],['أخويه','الياء']])],['g','المثال ليس له معنى، لكن الغرض أن نجمع هذه الأسماء كلها']]},
{t:'الخفض بالياء',c:366,b:[['lg c-k','مررتُ بالمسلمَيْنِ'],['c-r','والمؤمنينَ'],['c-b','وأخيكَ']],p:[['h','فيما قد نصبتَ بها'],['r','كلها مجرورة بالياء'],['x',steps(['المثنى','جمع المذكر السالم','الأسماء الخمسة'])]]},
{t:'علامات الجزم',c:474,b:[['sm c-k','والجزمُ في الفعلِ بالتسكينِ ثم أَنِبْ'],['sm c-k','حذفًا لنونٍ خلتْ أو أحرفِ العِلَلِ'],['c-r','لا تكتبْ · لا تجلسْ'],['c-b','لا تجلسا · لا تكتبا'],['c-k','لا ترمِ · لا تسعَ · لا تدعُ غيرَ الله']],p:[['h','ننتقل إلى الجزم'],['x',tbl(['العلامة','مثالها'],[['السكون','لا تكتبْ: الباء عليها سكون'],['حذف النون','لا تجلسا · لا تكتبا'],['حذف حرف العلّة','لا ترمِ · لا تسعَ · لا تدعُ']])],['p sm','الأبيات كما قرأها الشيخ في الدرس']]},
{t:'متى يُجزم بالسكون؟',c:568,b:[['sm c-k','سكّنْ مضارعَ فعلٍ صحَّ آخرُه'],['sm c-k','وحذفُك النونَ مثلُ النصبِ لا تُطِلِ']],p:[['h','الفعل السالم'],['r','يُجزم بالسكون إذا كان صحيح الآخر، ولم تلحقه ألف الاثنين ولا واو الجماعة ولا ياء المؤنثة المخاطبة'],['p','أما «يدعو» و«يرمي» و«يسعى» فقد لحقتها العلّة']]},
{t:'من الأمر إلى النهي',c:611,b:[['c-k','اكتبا · اجلسا · اذهبا'],['c-r','لا تكتبا · لا تجلسوا · لا تفتحي']],p:[['h','وجّه الأمر إلى الرجلين'],['p','ذكر الطلاب: اكتبا، اجلسا، اذهبا، افتحوا… وهذه أفعال أمر مبنية على حذف النون'],['p','فلما نهيناهم صارت: لا تكتبا، لا تجلسوا، لا تفتحي'],['x',tbl(['الفعل','علامة الجزم'],[['صحيح لم يلحقه شيء','السكون، بشرط أن يسبقه الجازم'],['لحقته الألف أو الواو أو الياء','حذف النون'],['معتلّ الآخر','حذف حرف العلّة']])]]},
{t:'يدعو · يرى · يرمي',c:777,b:[['sm c-k','ونحوُ يدعو يرى يرمي إذا جُزمتْ'],['sm c-k','فاحذفْ أواخرَها تسلمْ من الخللِ'],['c-r','لم يدعُ · لم يرَ · لم يسعَ · لم يرمِ']],p:[['h','الجزم بحذف حرف العلّة'],['x',tbl(['الفعل','المحذوف','ما يدل عليه'],[['لم يدعُ','الواو','الضمة قبلها'],['لم يرَ · لم يسعَ','الألف','الفتحة قبلها'],['لم يرمِ','الياء','الكسرة قبلها']])],['r','تبقى على الحرف قبل المحذوف حركةٌ تناسبه']]},
{t:'الرفع والنصب في المعتلّ',c:883,b:[['sm c-k','والنصبُ والرفعُ فانوِهْ على ألفٍ'],['sm c-k','والواوِ والياءِ فانوِ الضمَّ للثقلِ'],['c-r','يسعى المجتهدُ · يرى المبصرُ'],['c-b','لن يدعوَ · لن يرميَ']],p:[['h','حركات مقدّرة'],['x',tbl(['الفعل','الرفع','النصب'],[['يسعى · يرى','مقدّر للتعذّر','مقدّر للتعذّر'],['يدعو · يرمي','مقدّر للثقل','ظاهر']])],['p','«يدعوُ» يمكنك أن تُظهر فيها الضمة لكنها ثقيلة، أما «يرى» فتتعذّر']]},
{t:'علّة الاسم',c:1011,b:[['sm c-k','وعلّةُ الاسمِ إما القصرُ نحوُ فتى'],['sm c-k','أو نقصُه نحوُ راقي…'],['lg c-r','حضر القاضي وفتى قريش']],p:[['h','الاسم المعتلّ'],['x',duo(card('القاضي','آخره ياء: منقوص'),card('فتى','آخره ألف: مقصور','ok'))],['r','يُعرب بحركات مقدّرة: للثقل على الياء، وللتعذّر على الألف'],['p sm','لو أظهرت الضمة لقلت «القاضيُ»، فتثقل']]},
{t:'الأحوال الثلاث',c:1154,b:[['sm c-k','ففي الفتى الحركاتُ الكلُّ قد نُويتْ'],['sm c-k','والفتحُ خفَّ على ذي الياءِ…'],['c-r','أكرمتُ القاضيَ وفتى قريش'],['c-b','مررتُ بالقاضي وفتى قريش']],p:[['h','القاضي وفتى قريش'],['x',tbl(['الحالة','القاضي','فتى'],[['الرفع','مقدّرة','مقدّرة'],['النصب','ظاهرة','مقدّرة'],['الجر','مقدّرة','مقدّرة']])],['r','الفتى لا تظهر عليه حركة أبدًا، والفتحة خفيفة فتظهر على الياء']]},
{t:'المضاف إلى ياء المتكلم',c:1240,b:[['sm c-k','وانوِ الجميعَ على ما قد أُضيفَ لِيا'],['sm c-k','ذي النطقِ نحوُ رفيقي صالحِ العملِ'],['c-r','هذا قلمُك وكتابُك'],['c-b','هذا قلمي وكتابي']],p:[['h','قلمُك وقلمي'],['x',tbl(['المثال','الحركة'],[['هذا قلمُك','ظاهرة'],['انظر إلى قلمِك','ظاهرة'],['هل رأيتَ قلمَك','ظاهرة'],['قلمي · كتابي','لا تظهر في الأحوال الثلاث']])],['r','مُنع من ظهورها اشتغال المحل بالحركة المناسبة لياء المتكلم'],['p sm','الأفعال والحروف جاؤوا لها بنون الوقاية، ولو قلنا «قلمني» لظهرت الضمة، وهذا ليس عربيًّا؛ فالعرب لم يجعلوا للاسم نون وقاية فكسروا آخره']]},
{t:'كيف يُعرب «قلمي»؟',c:1449,b:[['lg c-k','هذا قلمي']],p:[['h','الإعراب'],['q','«قلمي»: خبر مرفوع، وعلامة رفعه الضمة المقدّرة، منع من ظهورها اشتغال المحل بالحركة المناسبة لياء المتكلم'],['x',duo(card('قلمُك','مرفوع بضمة ظاهرة'),card('قلمي','مرفوع بضمة مقدّرة','ok'))],['p','وكذلك: مجرور بكسرة مقدّرة، ومنصوب بفتحة مقدّرة']]},
{t:'نشاط منزلي',c:1484,b:[['sm c-k','الطالبانِ يسألانِ وذو علمٍ يجيبُ'],['sm c-r','إنّ محمدًا أخاكَ وبناتِه أجمعينَ لن يتخلّفوا'],['sm c-b','هل مررتَ بأفضلَ من رجلٍ وأخويه؟'],['sm c-k','هل مررتَ بمدرّسٍ وطلابِه وبناتِه؟']],p:[['h','اكتبوا هذه الأمثلة'],['p','لكل علامة: مثالها الجامع، ثم مواضع كل علامة: الضمة، والواو، والألف…'],['p','ومواضع الكسرة في الجر: المفرد، وجمع التكسير، وجمع المؤنث السالم'],['g','والممنوع من الصرف: تذكرون مثاله، وإن تكلّفتم مثالًا من عندكم فهذا طيب'],['r','الأسبوع القادم: النكرة والمعرفة']]},
{t:'تطبيق: ص ٤٥٤',c:1693,v:{ref:'سورة ص · الآية ١٧ · ص ٤٥٤',w:[["ٱصْبِرْ"], ["عَلَىٰ"], ["مَا"], ["يَقُولُ", "و", "نَ"]]},p:[['h','افتحوا صفحة ٤٥٤'],['p','يزيد يحضر أول مرة: كم كلمة في «اصبر على ما يقولون»؟ قالوا: أربع، خمس…'],['B'],['p','«يقولون»: يقول، والواو، والنون'],['r','ست كلمات'],['p sm','الضمير المستتر في «اصبر» لا نعدّه']]},
{t:'واذكر عبدنا داوود',c:1833,v:{ref:'سورة ص · الآية ١٧',w:[["وَ", "ٱذْكُرْ"], ["عَبْدَ", "نَا"], ["دَاوُۥدَ"], ["ذَا"], ["ٱلْأَيْدِۖ"]]},p:[['h','كم كلمة؟'],['B'],['p','«واذكر» كلمتان · «عبدنا» كلمتان · «داوود» كلمة · «ذا الأيد» كلمتان'],['r','سبع كلمات']]},
{t:'إنه أوّاب',c:1873,v:{ref:'سورة ص · الآية ١٧',w:[["إِنَّ", "هُۥٓ"], ["أَوَّابٌ"]]},p:[['h','أين الوسطى؟'],['B'],['p','الوسطى هي الهاء'],['r','ثلاث كلمات']]},
{t:'اصبر: فعل أمر',c:1895,b:[['qr c-r',"ٱصْبِرْ عَلَىٰ مَا يَقُولُونَ وَٱذْكُرْ عَبْدَنَا دَاوُۥدَ ذَا ٱلْأَيْدِۖ إِنَّهُۥٓ أَوَّابٌ"],['c-k','اصبرْ · اصبري · اصبرا · اصبرْنَ']],p:[['h','كم فعلًا في الآية؟ ثلاثة'],['p','وجّه الأمر إلى البنت فتقول: اصبري؛ فهذه علامة أنه فعل أمر'],['x',tbl(['الفعل','بناؤه'],[['اصبرْ','مبني على السكون'],['اصبري · اصبرا','مبني على حذف النون'],['اصبرْنَ (للنساء)','مبني على السكون']])]]},
{t:'يقولون · اذكر',c:1981,b:[['c-k','يقولونَ'],['c-r','لا يقولوا · لم يقولوا شيئًا'],['c-b','لن يقولوا شيئًا']],p:[['h','الفعلان الآخران'],['x',tbl(['الفعل','حاله'],[['يقولون','مرفوع بثبوت النون، والواو فاعل'],['لم يقولوا','مجزوم بحذف النون'],['لن يقولوا','منصوب بحذف النون'],['اذكرْ','أمر مبني على السكون']])]]},
{t:'فائدة: معاني «ما»',c:2021,b:[['c-r',"لَآ أَعْبُدُ مَا تَعْبُدُونَ"],['c-r',"وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ"],['c-b',"وَلَآ أَنَا۠ عَابِدٌ مَّا عَبَدتُّمْ"],['c-b',"وَلَآ أَنتُمْ عَٰبِدُونَ مَآ أَعْبُدُ"]],p:[['h','«ما» في سورة الكافرون'],['p','«على ما يقولون»: «ما» هنا بمعنى الذي'],['x',duo(card('الأوليان','بمعنى الذي: لا أعبد الذي تعبدون'),card('الأخريان','مصدرية: لا أعبد عبادتكم، ولا تعبدون عبادتي','ok'))],['r','فليس في السورة تكرار'],['p sm','ولـ«ما» عشرة معانٍ نذكرها في فرصة قادمة إن شاء الله']]}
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
