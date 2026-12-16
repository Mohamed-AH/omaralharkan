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
{t:'الافتتاح',c:0,b:[['lg c-k','منظومة الشبراوي'],['c-r','الدرس الثامن'],['sm c-k','والنصبُ بالفتحِ أو بالكسرِ أو ألفٍ'],['sm c-k','أو ياءٍ او حذفِ نونِ الرفعِ في الأُوَلِ']],p:[['h','الدرس الثامن في النحو'],['p','وصلنا إلى البيت الثلاثين: علامات النصب']]},
{t:'علامات النصب خمس',c:49,b:[['noln',tri(['الفتحة','الكسرة','الألف'])],['noln',tri(['الياء','حذف النون'])]],p:[['h','علامات النصب'],['x',steps(['الفتحة','الكسرة','الألف','الياء','حذف النون'])],['r','نكتبها على السبورة حتى نحفظها']]},
{t:'تذكير بمثال الرفع',c:124,b:[['lg c-k','الطالبانِ يسألانِ'],['c-r','وذو علمٍ يُجيبُ']],p:[['h','مثال جمع علامات الرفع'],['x',tbl(['الكلمة','علامة الرفع'],[['الطالبان','الألف'],['يسألان','ثبوت النون'],['ذو','الواو'],['يجيبُ','الضمة']])],['p','فنأتي بمثال مشابه يجمع علامات النصب كاملة']]},
{t:'مثال يجمع علامات النصب',c:161,b:[['lg c-k','إنّ محمدًا أخاكَ'],['c-r','وبناتِه أجمعينَ'],['c-b','لن يتخلّفوا']],p:[['h','نتكلّفه تكلّفًا'],['x',tbl(['الكلمة','علامة النصب'],[['محمدًا','الفتحة'],['أخاكَ','الألف'],['بناتِه','الكسرة'],['أجمعينَ','الياء'],['لن يتخلّفوا','حذف النون']])],['g','نجعل العلامات باللون الأخضر']]},
{t:'الواجب',c:278,b:[['lg c-k','سورة يوسف'],['c-r','المرفوعات والمنصوبات'],['c-b','وعلامات الرفع والنصب']],p:[['h','واجب الأسبوع بعد القادم'],['p','الأسبوع القادم إجازة، وبعده: استخراج المرفوعات والمنصوبات، وعلامة الرفع وعلامة النصب في السورة كاملة'],['q','النحو ضيف مزعج: إن أعطيته قِراه سكت، وإن بخلت عليه ظل يزعجك. أو قل: طفل رضيع يبكي حتى يُلقَم الثدي، وثدي النحو هو هذه الواجبات'],['r','إذا أكثرت من الواجبات سهل عليك أن تفهم القواعد']]},
{t:'الأرض والجبال منصوبة',c:364,b:[['c-k','الأرضُ والجبالُ والسماواتُ تُشفقُ'],['lg c-r','إنّ الأرضَ والجبالَ'],['c-r','والسماواتِ لن تُشفقَ']],p:[['h','ننصب مثال الضمة'],['x',tbl(['الكلمة','علامة النصب'],[['الأرضَ','الفتحة'],['الجبالَ','الفتحة'],['لن تُشفقَ','الفتحة: فعل مضارع منصوب'],['السماواتِ','الكسرة']])],['p','هذا المثال أخذناه في مواضع الضمة، ونأخذه هنا في مواضع الفتحة والكسرة']]},
{t:'مواضع الفتحة والكسرة',c:455,b:[['sm c-k','والفتحُ فيما بضمٍّ قد رفعتَ سوى'],['sm c-k','جمعِ الإناثِ ففيه الكسرُ لم يَمِلِ'],['noln',duo(card('الفتحة','ثلاثة مواضع'),card('الكسرة','موضع واحد','ok'))]],p:[['h','الفتحة والكسرة'],['p','الفتحة: المفرد، وجمع التكسير، والمضارع'],['r','الكسرة: جمع المؤنث السالم وما يلحق به']]},
{t:'الألف في الأسماء الخمسة',c:508,b:[['sm c-k','والنصبُ في الخمسةِ الأسما أَنِبْ ألِفًا'],['sm c-k','كيا أخانا اتّبِعْ ذا العلمِ والعمَلِ'],['lg c-k','إنّ أخاكَ'],['noln',tri(['أب','أخ','حم'])],['noln',tri(['فو','ذو'])]],p:[['h','العلامة الثالثة: الألف'],['p','الألف في الأسماء الخمسة، بالشروط نفسها التي ذكرناها في الرفع بالواو'],['x',steps(['أن تكون مفردة','مكبّرة','مضافة','لغير ياء المتكلم'])]]},
{t:'حذف النون',c:545,b:[['c-k','هم يتخلّفونَ'],['lg c-r','لن يتخلّفوا']],p:[['h','العلامة الأخيرة في البيت'],['x',duo(card('الرفع','بثبوت النون'),card('النصب','بحذف النون','ok'))],['p','رفعنا المضارع بثبوت النون إذا اتصلت به ألف الاثنين أو واو الجماعة أو ياء المؤنثة المخاطبة، وننصبه بحذفها'],['p sm','وهذا معنى قوله: «أو حذفِ نونِ الرفعِ في الأُوَلِ»، وقد اختصر اختصارًا شديدًا لكنه يكفي']]},
{t:'الياء: هل يميّز أحمد؟',c:596,b:[['sm c-k','واليا لجمعِ ذكورٍ مع سلامتِهِ'],['sm c-k','كذا بتثنيةٍ أو مُلحَقٍ كأُولي'],['c-k','المسلمين · المؤمنين'],['lg c-r','مسلمَيْنِ · مسلمِينَ']],p:[['h','بقيت الياء'],['p','كتب الشيخ الكلمات، ودعا أحمد ليعرف أين الاثنان وأين الثلاثة، فلم يستطع'],['r','المثنى وجمع المذكر السالم رسمهما واحد'],['x',duo(card('مسلمَيْن','فتحة قبل الياء: مثنى'),card('مسلمِين','كسرة قبل الياء: جمع','ok'))]]},
{t:'الرفع والنصب معًا',c:815,b:[['c-k','الطالبانِ يسألانِ وذو علمٍ يجيبُ'],['c-r','إنّ محمدًا أخاكَ وبناتِه أجمعينَ لن يتخلّفوا']],p:[['h','انتهينا من النصب'],['x',tbl(['العلامة','موضعها'],[['الألف (رفع)','المثنى فقط'],['ثبوت النون','الأفعال الخمسة: يسألان، تسألون، تسألين'],['الواو','الأسماء الخمسة'],['الضمة','الأرض والجبال والسماوات تشفق']])],['g','خذوا هذا واكتبوه في مذكراتكم أو صوّروه']]},
{t:'علامات الجر (الخفض)',c:928,b:[['sm c-k','والخفضُ بالكسرِ أو بفتحةٍ وبِيا'],['sm c-k','فاكسرْ لما ضُمَّ رفعًا سالمَ العِلَلِ'],['noln',tri(['الكسرة','الفتحة','الياء'])]],p:[['h','ثلاث علامات'],['p','يسمّيه الناظم الخفض، ونسمّيه الجر، ولا مشكلة في الاسمين']]},
{t:'مثال يجمع علامات الجر',c:1000,b:[['lg c-k','مررتُ بزيدٍ'],['c-r','وأحمدَ'],['c-b','وأبويهما']],p:[['h','مثال على السبورة'],['x',tbl(['الكلمة','علامة الجر'],[['زيدٍ','الكسرة'],['أحمدَ','الفتحة'],['أبويهما','الياء']])]]},
{t:'مواضع الكسرة',c:1091,b:[['c-k','الأرضُ والجبالُ والسماواتُ تُشفقُ'],['c-r','إنّ الأرضَ والجبالَ والسماواتِ لن تُشفقَ'],['c-b','في الأرضِ والجبالِ والسماواتِ آياتٌ']],p:[['h','المثال نفسه في الأحوال الثلاث'],['r','في الأرضِ والجبالِ والسماواتِ: كلها مجرورة بالكسرة، فللكسرة ثلاثة مواضع'],['p','والجر لا يدخل على الأفعال']]},
{t:'مواضع الياء',c:1199,b:[['sm c-k','والخفضُ بالياءِ فيما قد نصبتَ بها'],['sm c-k','كذاك في الخمسةِ الأسما كذي الخَوَلِ'],['lg c-k','في المسلمَيْنِ'],['c-r','والمؤمنينَ'],['c-b','وأخيكَ']],p:[['h','البيت ٣٦'],['p','ماذا نصبنا بالياء؟ المسلمين والمؤمنين، ونضيف إليها «أخيك»'],['x',tbl(['الموضع','مثاله'],[['المثنى','المسلمَيْن'],['جمع المذكر السالم','المؤمنِين'],['الأسماء الخمسة','أخيك']])],['p sm','سأل طالب عن جمع التكسير، فبيّن الشيخ أن الياء في المثنى وجمع المذكر السالم']]},
{t:'خلاصة الإعراب',c:1292,b:[['sm c-k','الطالبانِ يسألانِ وذو علمٍ يجيبُ'],['sm c-r','إنّ محمدًا أخاكَ وبناتِه أجمعينَ لن يتخلّفوا'],['sm c-b','مررتُ بزيدٍ وأحمدَ وأبويهما']],p:[['h','ثلاثة أمثلة'],['x',tbl(['النوع','المثال'],[['الرفع','الطالبان يسألان وذو علم يجيب'],['النصب','إن محمدًا أخاك وبناته أجمعين لن يتخلفوا'],['الجر','مررت بزيد وأحمد وأبويهما']])],['r','بقيت الفتحة']]},
{t:'الفتحة: الممنوع من الصرف',c:1343,b:[['sm c-k','وإن تجدْ علّةً للصرفِ مانعةً'],['sm c-k','فالفتحَ عوِّضْ كإبراهيمَ تعتدِلِ'],['lg c-r','الممنوع من الصرف'],['c-k','يزيدُ بنُ معاويةَ بنِ أبي سفيانَ'],['noln',tri(['إبراهيمُ','عمرُ','بعلبكُّ'])]],p:[['h','من الخليفة الثاني من بني أمية؟'],['p','يزيد بن معاوية بن أبي سفيان، وجدّه الأعلى من ذرية إبراهيم عليه السلام'],['r','ستة أعلام كلها ممنوعة من الصرف']]},
{t:'أنواع الممنوع من الصرف',c:1500,b:[['noln',tri(['علمية وعلة أخرى','وصفية وعلة أخرى','علة واحدة'])]],p:[['h','ثلاثة أنواع'],['x',steps(['ممنوع من الصرف للعلمية وعلة أخرى','ممنوع من الصرف للوصفية وعلة أخرى','ممنوع من الصرف لعلة واحدة'])],['p','والأسماء الستة أمامكم كلها من النوع الأول: أعلام وفيها صفة أخرى']]},
{t:'العلمية ووزن الفعل',c:1594,b:[['lg c-k','يزيدُ'],['c-r','أحمدُ · تغلبُ · تدمرُ']],p:[['h','العلة الأولى'],['p','إذا قلنا «يزيد» فهم السامع فعلًا؛ فهذا ما يسمى وزن الفعل'],['p','و«أحمدُ ربي» يقولها كل مسلم جملة فعلية'],['r','أسماء نقلها العرب من الأفعال وجعلوها أعلامًا']]},
{t:'العلمية والتأنيث',c:1740,b:[['lg c-k','معاويةُ'],['c-r','طلحةُ · حمزةُ · أسامةُ'],['c-b','عائشةُ · خديجةُ · فاطمةُ · زينبُ']],p:[['h','كل علم مؤنث ممنوع من الصرف'],['x',duo(card('مؤنث حقيقي','فاطمة'),card('مؤنث لفظي','معاوية · طلحة','ok'))]]},
{t:'العلمية وزيادة الألف والنون',c:1798,b:[['lg c-k','أبو سفيانَ'],['c-r','سليمانُ · سلمانُ · عثمانُ']],p:[['h','لماذا مُنع «سفيان»؟'],['r','كل علم زيدت فيه الألف والنون فهو ممنوع من الصرف'],['p','ذكر الطلاب: سليمان، وسلمان، وعثمان']]},
{t:'العلمية والعجمة',c:1861,b:[['lg c-k','إبراهيمُ'],['c-r','يوسفُ · يعقوبُ · إسحاقُ · إسماعيلُ'],['c-b','جبريلُ · ميكائيلُ']],p:[['h','العلم الأعجمي'],['r','كل علم أعجمي ممنوع من الصرف، يُجرّ بالفتحة'],['p','وأسماء الأنبياء من بني إسرائيل أعلام أعجمية']]},
{t:'العلمية والعدل',c:1900,b:[['lg c-k','عمرُ ← عامر'],['c-r','زُفَرُ ← زافر'],['c-b','زُحَلُ ← زاحل']],p:[['h','ما معنى العدل؟'],['p','كلنا إذا خاطب الطفل ملّح اسمه، فعمر كان اسمه عامرًا، فلما أراد أهله أن ينادوه قالوا: عمر'],['r','عُدل من «عامر» إلى «عمر»، وهي أسماء قليلة'],['p sm','وقيل: لأنها على وزن «فُعَل» المعدول من «فاعل»']]},
{t:'العلمية والتركيب المزجي',c:2024,b:[['lg c-k','بعلبكُّ'],['c-r','بعل + بك'],['c-b','نابلسُ']],p:[['h','العلم الأخير'],['p','«بعل» صنم من الأصنام، و«بك» معنى من المعاني، فدمجوهما وقالوا: بعلبك'],['r','فإن كان من اسمين فهو علم ممنوع من الصرف']]},
{t:'التراكيب في العربية أربعة',c:2100,b:[['noln',tri(['إضافي','عددي','إسنادي'])],['noln',tri(['مزجي'])]],p:[['h','أنواع التركيب'],['x',tbl(['التركيب','مثاله'],[['إضافي','عبد الله · شيخ الإسلام'],['عددي','أحد عشر · تسعة عشر'],['إسنادي','تأبّط شرًّا'],['مزجي','بعلبك · نابلس']])],['p sm','في الإضافي: المضاف يُعرب وحده، والمضاف إليه مجرور بالكسرة']]},
{t:'لكل اسم مركّب مناسبة',c:2177,b:[['lg c-k','حَبا ودَلَّ'],['c-r','مركّب من فعلين: إسنادي']],p:[['h','قصة من عنيزة'],['p','أسرة كان اسمها «الفرج»، ندب الملك عبد العزيز رحمه الله جدّهم إبراهيم في مهمة، ثم تحرّك الجيش، فوصل إبراهيم إلى المكان الجديد'],['p','فقال الملك: حبا ودلّ؛ «حبا» مشى على الأربع، و«دلّ» عرف الطريق، فأخذوا هذا الاسم'],['g','والغالب أن الاسم المركّب واللقب لا يأتيان إلا لمناسبة، كالصدّيق والفاروق']]},
{t:'الإسنادي يُعرب على الحكاية',c:2597,b:[['c-k','قرأتُ سورةَ «المؤمنون» والنورِ'],['c-r','قرأتُ سورةَ الناسِ والفلقِ']],p:[['h','على الحكاية'],['x',duo(card('سورة «المؤمنون»','بالواو على الحكاية'),card('سورة الناسِ','مضاف إليه مجرور','ok'))],['p','وكذلك «تأبّط شرًّا» يُعرب على الحكاية'],['r','نقف عند هذا، وبقي النوع الثاني: الوصفية وعلة أخرى']]}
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
