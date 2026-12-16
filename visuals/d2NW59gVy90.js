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
{t:'الافتتاح',c:0,b:[['lg c-k','منظومة الشبراوي'],['c-r','الدرس الثالث']],p:[['h','الدرس الثالث في النحو'],['p','وصلنا إلى علامات الفعل، فنسمع المنظومة من أولها'],['r','ثم نبدأ باب البناء']]},
{t:'مراجعة علامات الاسم',c:57,b:[['c-r','علامات الاسم خمس'],['noln',tri(['الجر','التنوين','النداء','أل','الإسناد'])]],p:[['h','ما مضى في الدرس الماضي'],['x',steps(['الجرّ','التنوين','النداء','التعريف بأل','الإسناد'])],['r','واليوم نأخذ علامات الفعل']]},
{t:'علامات الفعل خمس',c:107,b:[['lg c-r','علامات الفعل'],['noln',tri(['قد','التاء','السين','سوف','افعلي'])]],p:[['h','علامات الفعل خمس'],['x',steps(['تسبقه «قد»','تلحقه التاء المربّعة','تسبقه السين','تسبقه «سوف»','الطلب مع ياء المؤنثة المخاطبة'])]]},
{t:'قد',c:135,b:[['c-r','قد عمل · قد كتب · قد درس'],['c-b','قد يفلح · قد يكتب · قد يجلس']],p:[['h','العلامة الأولى: قد'],['p','كل واحد أتى بفعل: نصر، ذهب، درس، كتب، أفلح… فسبقناه بـ«قد»'],['x',duo(card('قد أفلح','ماضٍ'),card('قد يفلح','مضارع'))],['r','«قد» تميّز الماضي والمضارع، وبقي الاسم وفعل الأمر']]},
{t:'التاء المربّعة',c:230,b:[['noln',tri(['فعلتُ','فعلتَ','فعلتِ','فعلتْ'])],['sm c-r','ضم · فتح · كسر · سكون']],p:[['h','العلامة الثانية: التاء المربّعة'],['p','سمّاها الشيخ «المربّعة» لأنها تأتي على أربعة أحوال: ضم، وفتح، وكسر، وسكون'],['x',tbl(['التاء','مثال'],[['مضمومة للمتكلم','فعلتُ · نصرتُ · ذهبتُ'],['مفتوحة للمخاطب','هل فعلتَ؟'],['مكسورة للمخاطبة','هل أفلحتِ؟'],['ساكنة للغائبة','درستْ · كتبتْ · أفلحتْ']])],['r','أي تاء تلحق اللفظة تدلّ على أنها فعل ماضٍ'],['p sm','جرّبها مع المضارع: «يفلح» و«يكتب» لا تقبلها']]},
{t:'السين وسوف',c:392,b:[['c-r','سأفعل · سوف أفعل'],['c-b','ستكتب · سيكتب · سنفلح']],p:[['h','العلامة الثالثة والرابعة'],['p','هاتان تخصّان الفعل المضارع'],['x',tbl(null,[['عن نفسي','سأكتب'],['عنك','ستكتب'],['عن جارك','سيكتب'],['عنّا','سنفلح']])],['r','السين وسوف تسبقان الفعل المضارع']]},
{t:'علامة الأمر',c:490,b:[['c-r','طلب + ياء المؤنثة المخاطبة'],['lg c-k','اِفعلْ ← اِفعلي'],['c-b','كاعتزلي']],p:[['h','العلامة الخامسة'],['p','علامة مركّبة من أمرين: طلب، وياء المؤنثة المخاطبة'],['x',duo(card('اذهبْ · اكتبْ · ادرسْ','الأمر إليّ'),card('اذهبي · اكتبي','الأمر إلى البنت','ok'))],['r','إذا قَبِل الطلبُ ياءَ المخاطبة فالفعل أمر'],['p sm','نبّه الشيخ: ضعوا الياء بعد اللام في «اعتزلي»؛ ففي الطبعة التي عندكم خطأ']]},
{t:'لماذا لم نذكر «لم»؟',c:614,b:[['c-k','سيقومُ · سوف يقومُ'],['c-r','لم يقمْ']],p:[['h','لماذا تركنا «لم»؟'],['x',duo(card('سيقوم · سوف يقوم','حافظ الفعل على صيغته','ok'),card('لم يقم','تغيّرت صيغة الفعل','no'))],['r','وهذا يُشكل على الطالب في بداية دراسته للنحو، فضربتُ عنها صفحًا']]},
{t:'أنواع اللفظ',c:692,b:[['c-k','خالد قلم'],['c-r','لِخالد قلم']],p:[['h','اللفظ أربعة أشياء'],['x',tbl(null,[['اسم','ما دلّ على مسمّى، وعلاماته خمس'],['فعل','ما دلّ على حدث واقترن بزمن، وعلاماته خمس'],['حرف مبنى','ليس له معنى: حروف «خالد قلم» السبعة'],['حرف معنى','اللام في «لخالد قلم»']])],['r','إذا لم تقبل اللفظة شيئًا من العلامات العشر فهي حرف']]},
{t:'ما نوع كل كلمة؟',c:956,b:[['qr c-r',"وَلَا تَقُولُواْ لِمَا تَصِفُ أَلْسِنَتُكُمُ ٱلْكَذِبَ هَٰذَا حَلَٰلٌ وَهَٰذَا حَرَامٌ لِّتَفْتَرُواْ عَلَى ٱللَّهِ ٱلْكَذِبَۚ إِنَّ ٱلَّذِينَ يَفْتَرُونَ عَلَى ٱللَّهِ ٱلْكَذِبَ لَا يُفْلِحُونَ"],['sm c-b','سورة النحل · ص ٢٨٠']],p:[['h','مراجعة الواجب'],['p','«ولا»: هل هي كلمة أم كلمتان؟ الواو لها معنى، و«لا» لها معنى، فهي كلمتان'],['x',mk([['وَ','h'],['لا','h'],['تقولُ','v2'],['وا','n'],['لِ','h'],['ما','n'],['تصفُ','v2'],['ألسنتُ','n'],['كم','n'],['الكذبَ','n']])],['r','الواو في «تقولوا» اسم، و«ما» اسم، والكاف والميم اسم']]},
{t:'علامات التخطيط',c:992,b:[['noln',legend]],p:[['h','حتى يسهل النظر'],['x',tbl(null,[['الاسم','خط واحد تحته'],['الفعل','خطان تحته'],['الماضي','نقطة بين الخطين'],['المضارع','نقطتان بين الخطين'],['الأمر','ثلاث نقاط بين الخطين'],['الحرف','نقطة كبيرة تحته']])]]},
{t:'قصة محمد',c:1108,v:{ref:'قصة محمد',w:[['تَأَخَّرَ'],['شَيْخُ','نَا'],['فَ','قَدَّمَ','نِي'],['الْمُؤَذِّنُ'],['فَ','صَلَّيْ','تُ'],['بِ','الْجَمَاعَةِ']]},p:[['h','قصة من المجلس'],['p','كتبها الطلاب بالأحمر، ومعها تاريخ اليوم'],['B'],['p','«فقدّمني»: الفاء، وقدّم، والنون مع الياء · «بالجماعة»: الباء، والجماعة'],['r','اثنتا عشرة كلمة']]},
{t:'النحو موجود عندك',c:1532,b:[['c-k','لن آتيك بجديد'],['lg c-r','النحو عندك'],['c-b','أفتح لك الدُّرج']],p:[['h','النحو موجود عندك'],['p','هذا التطبيق هو الذي يفتح آفاق النحو بالنسبة لك'],['r','لن آتيك بجديد؛ أريد فقط أن أبيّن لك في أيّ دُرج من ذاكرتك هذا النحو']]},
{t:'ما نوع كل كلمة في القصة؟',c:1569,b:[['noln',mk([['تأخّرَ','v1'],['شيخُ','n'],['نا','n'],['فَ','h'],['قدّمَ','v1'],['ني','n'],['المؤذّنُ','n'],['فَ','h'],['صلّيْ','v1'],['تُ','n'],['بِ','h'],['الجماعةِ','n']])]],p:[['h','كيف عرفنا؟'],['x',tbl(null,[['تأخّر','فعل ماضٍ: قد تأخّر، وتأخّرتُ'],['شيخ · نا','اسمان: لشيخنا، والدرس لنا'],['قدّم','فعل ماضٍ: قد قدّم، وقدّمتُ'],['ني','النون للوقاية، والياء اسم: القلم لي'],['المؤذّن','اسم: فيه أل'],['التاء في صلّيت','اسم: أُسند إليها فعل الصلاة'],['الفاء · الباء','حرفان']])]]},
{t:'البناء والإعراب',c:1794,b:[['c-r','الباب الثاني'],['c-k','في البناء والمبنيات'],['sm c-b','إن لزمت الأواخرُ حالةً واحدة فهو البناء']],p:[['h','البناء والإعراب'],['x',tbl(null,[['شيخُنا','رأيتُ شيخَنا · نظرتُ إلى شيخِنا'],['المؤذّنُ','رأيتُ المؤذّنَ · نظرتُ إلى المؤذّنِ'],['الجماعةِ','الجماعةُ حاضرة · أمّ الجماعةَ']])],['r','إذا تغيّر آخر الكلمة فهي معربة، وإن لزم حالةً واحدة فهو البناء']]},
{t:'اثنا عشر اسمًا مبنيًّا',c:1956,b:[['sm c-k','يا محمدُ كيفَ أكرمتَ هذا الذي متى'],['sm c-k','هكذا قالت حذامِ، صدق سيبويهِ'],['sm c-k','خمسةَ عشرَ مرة، وقد بدأ الدرسُ أمسِ'],['sm c-r','فدراكِ العلمَ حيثُ يُنشَر']],p:[['h','مثال جمع اثني عشر مبنيًّا'],['p','كتبه الشيخ على السبورة سطرًا سطرًا، وقال: مثال متكلَّف، لكنه جمع لك اثني عشر اسمًا مبنيًّا'],['r','والمهم أن نعرف أنها مبنية']]},
{t:'أنواع المبنيات',c:2244,b:[['noln',tri(['محمدُ','كيفَ','التاء','هذا','الذي','متى'])],['noln',tri(['حذامِ','سيبويهِ','خمسةَ عشرَ','أمسِ','دراكِ','حيثُ'])]],p:[['h','لماذا هي مبنية؟'],['x',tbl(null,[['١ محمدُ','منادى مبني على الضم'],['٢ كيفَ','اسم استفهام'],['٣ التاء','ضمير'],['٤ هذا','اسم إشارة'],['٥ الذي','اسم موصول'],['٦ متى','اسم شرط'],['٧ حذامِ','علم على وزن فَعالِ'],['٨ سيبويهِ','علم مختوم بـ«ويه»'],['٩ خمسةَ عشرَ','مركّب عددي مبني على فتح الجزأين'],['١٠ أمسِ','ظرف زمان'],['١١ دراكِ','اسم فعل'],['١٢ حيثُ','ظرف مكان']])],['p sm','من ١١ إلى ١٩ كلها مبنية على فتح الجزأين، وبعض الظروف يُبنى وبعضها يُعرب']]},
{t:'المبني في قصة محمد',c:2420,b:[['noln',mk([['شيخُ','n'],['نا','n'],['قدّمَ','v1'],['ني','n'],['صلّيْ','v1'],['تُ','n']])],['c-r','الضمير: رقم ٣']],p:[['h','كم مبنيًّا في القصة؟'],['p','«شيخ» اسم لكنه معرب، و«نا» مبني'],['p','«نا» والياء والتاء: كلها ضمائر، رقم ٣'],['r','الضمير هو أكثر المبنيات شيوعًا'],['p','وفي الآية: الواو في «تقولوا» ضمير (٣)، و«ما» موصول (٥)، والكاف في «ألسنتكم» ضمير']]},
{t:'الواجب',c:2587,b:[['c-r','أحمر وأزرق'],['c-k','خط · خطان ونقاط · نقطة كبيرة'],['c-b','علامة البناء ورقم المبني']],p:[['h','الواجب'],['x',steps(['اكتب آيات صفحة ٢٨٠ بالأحمر، ولوّن بالأزرق كلمة واترك كلمة','ضع العلامات: خط للاسم، وخطان مع النقاط للفعل، ونقطة كبيرة للحرف','بيّن علامة البناء، واكتب رقم المبني','اكتب قصة جديدة حدثت لك'])],['g','وأحبّ أن تحفظوا المنظومة']]},
{t:'تطبيق من البقرة',c:2689,v:{ref:'سورة البقرة · الآية ٥٨ · ص ٩',w:[["وَ", "إِذْ"], ["قُلْ", "نَا"], ["ٱدْخُلُ", "واْ"], ["هَٰذِهِ"], ["ٱلْقَرْيَةَ"]]},p:[['h','افتحوا صفحة ٩'],['B'],['p','«قلنا» فعل ماضٍ: قد قلنا. وقد يظنه بعض الطلاب أمرًا مثل «قل هو الله أحد»، لكن «قد» لا تسبق الأمر'],['p','«ادخلوا» فعل أمر: ادخلي · و«نا» والواو مبنيان (٣) · «هذه» اسم إشارة (٤) · «القرية» اسم معرّف'],['r','ثماني كلمات']]}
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
