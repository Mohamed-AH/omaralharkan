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
{t:'المرفوعات في الشورى ١٧',c:0,b:[['qr c-r',"ٱللَّهُ ٱلَّذِيٓ أَنزَلَ ٱلْكِتَٰبَ بِٱلْحَقِّ وَٱلْمِيزَانَۗ وَمَا يُدْرِيكَ لَعَلَّ ٱلسَّاعَةَ قَرِيبٌ"],['sm c-b','سورة الشورى · الآية ١٧ · ص ٤٨٥']],p:[['h','الدرس السابع في النحو'],['p','نبدأ بالواجب: نستخرج المرفوعات من صفحة ٤٨٥'],['x',tbl(['المرفوع','علامته'],[['اللهُ','لفظ الجلالة مرفوع، وعلامة رفعه الضمة'],['قريبٌ','مرفوع بالضمة']])]]},
{t:'الشورى ١٨',c:60,b:[['qr c-r',"يَسْتَعْجِلُ بِهَا ٱلَّذِينَ لَا يُؤْمِنُونَ بِهَاۖ وَٱلَّذِينَ ءَامَنُواْ مُشْفِقُونَ مِنْهَا وَيَعْلَمُونَ أَنَّهَا ٱلْحَقُّۗ أَلَآ إِنَّ ٱلَّذِينَ يُمَارُونَ فِي ٱلسَّاعَةِ لَفِي ضَلَٰلِۭ بَعِيدٍ"],['sm c-b','سورة الشورى · الآية ١٨']],p:[['h','الواو وثبوت النون'],['x',tbl(['الكلمة','حالها'],[['مشفقون','مرفوع بالواو؛ لأنه جمع مذكر سالم'],['يؤمنون · يعلمون · يمارون','مضارع مرفوع بثبوت النون، والواو فاعل مبني في محل رفع'],['الحقُّ','مرفوع بالضمة؛ لأنه مفرد']])],['g','وستأتينا بقية المرفوعات إن شاء الله']]},
{t:'الشورى ١٩: كم مرفوعًا؟',c:117,b:[['qr c-r',"ٱللَّهُ لَطِيفُۢ بِعِبَادِهِۦ يَرْزُقُ مَن يَشَآءُۖ وَهُوَ ٱلْقَوِيُّ ٱلْعَزِيزُ"],['sm c-b','سورة الشورى · الآية ١٩']],p:[['h','سبعة مرفوعات'],['x',tbl(['المرفوع','علامته'],[['اللهُ · لطيفٌ','الضمة؛ لأنه مفرد'],['يرزقُ · يشاءُ','الضمة؛ لأنه لم يتصل بآخره شيء'],['هو','ضمير مبني في محل رفع'],['القويُّ · العزيزُ','الضمة الظاهرة على الياء وعلى الزاي']])]]},
{t:'الشورى ٢٠',c:188,b:[['qr c-r',"مَن كَانَ يُرِيدُ حَرْثَ ٱلْأٓخِرَةِ نَزِدْ لَهُۥ فِي حَرْثِهِۦۖ وَمَن كَانَ يُرِيدُ حَرْثَ ٱلدُّنْيَا نُؤْتِهِۦ مِنْهَا وَمَا لَهُۥ فِي ٱلْأٓخِرَةِ مِن نَّصِيبٍ"],['sm c-b','سورة الشورى · الآية ٢٠']],p:[['h','مَن · يريد · نزد · نؤته'],['x',tbl(['الكلمة','حالها'],[['مَن','اسم شرط مبني على السكون في محل رفع'],['يريدُ','مرفوع بالضمة؛ لم يتصل بآخره شيء'],['نزدْ','مجزوم'],['نؤتِهِ','مجزوم، وعلامة جزمه حذف حرف العلّة']])],['p sm','و«مَن كان» الثانية مثل الأولى']]},
{t:'الشورى ٢١',c:245,b:[['qr c-r',"أَمْ لَهُمْ شُرَكَـٰٓؤُاْ شَرَعُواْ لَهُم مِّنَ ٱلدِّينِ مَا لَمْ يَأْذَنۢ بِهِ ٱللَّهُۚ وَلَوْلَا كَلِمَةُ ٱلْفَصْلِ لَقُضِيَ بَيْنَهُمْۗ وَإِنَّ ٱلظَّـٰلِمِينَ لَهُمْ عَذَابٌ أَلِيمٌ"],['sm c-b','سورة الشورى · الآية ٢١']],p:[['h','شركاء جمع تكسير'],['x',tbl(['الكلمة','حالها'],[['شركاءُ','مرفوع بالضمة؛ لأنه جمع تكسير'],['الواو في «شرعوا»','مبنية'],['اللهُ','مرفوع بالضمة'],['كلمةُ · عذابٌ · أليمٌ','مرفوعة بالضمة؛ لأنها مفردة']])]]},
{t:'الشورى ٢٢',c:284,b:[['qr c-r',"تَرَى ٱلظَّـٰلِمِينَ مُشْفِقِينَ مِمَّا كَسَبُواْ وَهُوَ وَاقِعُۢ بِهِمْۗ وَٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ فِي رَوْضَاتِ ٱلْجَنَّاتِۖ لَهُم مَّا يَشَآءُونَ عِندَ رَبِّهِمْۚ ذَٰلِكَ هُوَ ٱلْفَضْلُ ٱلْكَبِيرُ"],['sm c-b','سورة الشورى · الآية ٢٢']],p:[['h','المبنيّات والمعربات'],['x',tbl(['الكلمة','حالها'],[['واقعٌ · الفضلُ · الكبيرُ','مرفوعة بالضمة؛ لأنها مفردة'],['هو · ذلك · الذين','مبنيّات'],['الواو في «آمنوا» و«عملوا»','مبنية'],['يشاءون','مرفوع بثبوت النون، والواو فاعل']])]]},
{t:'مثال خليل',c:334,b:[['lg c-k','الطالبانِ يسألانِ'],['c-r','وذو علمٍ يُجيبُ']],p:[['h','نكمل من البيت ٢٤'],['p','عرفنا أن للضمة أربعة مواضع، ونكتب المثال ثم نشرحه'],['x',tbl(['الكلمة','علامة الرفع'],[['الطالبان','الألف'],['يسألان','ثبوت النون'],['ذو','الواو'],['يُجيبُ','الضمة']])]]},
{t:'مواضع الضمة الأربعة',c:398,b:[['lg c-k','الأرضُ والجبالُ'],['c-r','والسماواتُ تُشفقُ']],p:[['h','مثال يجمع مواضع الضمة'],['x',tbl(['الكلمة','لماذا رُفعت بالضمة؟'],[['الأرضُ','اسم مفرد'],['الجبالُ','جمع تكسير'],['السماواتُ','جمع مؤنث سالم'],['تُشفقُ','مضارع لم يتصل بآخره شيء']])],['g','اكتبوها بهذا الشكل حتى تسهل عليكم المراجعة']]},
{t:'الواو في الأسماء الخمسة',c:467,b:[['sm c-k','وسالمُ الجمعِ في الأنثى وملحقُه'],['sm c-k','أبٌ أخٌ وحمٌ ذو حكمةٍ وفمٌ'],['sm c-k','يخلو من الميمِ وافهمْ شرطَ ذا العملِ'],['sm c-r','إن أُفردتْ لم تُصغَّرْ مع إضافتِها'],['sm c-r','لغيرِ ياءٍ كفُو ذي العدلِ لم يَمِلِ']],p:[['h','دخلنا في مواضع الواو'],['p','«وسالم الجمع في الأنثى» هو «السماوات» في مثالنا'],['r','ترفع الأسماء الخمسة بالواو، ولها أربعة شروط'],['p sm','الأبيات كما قرأها الشيخ في الدرس']]},
{t:'ما هي الأسماء الخمسة؟',c:517,b:[['noln',tri(['أبٌ','أخٌ','حمٌ'])],['noln',tri(['ذو','فو'])]],p:[['h','الأسماء الخمسة'],['x',steps(['أب','أخ','حم','ذو (بمعنى صاحب)','فو: الفم إذا خلا من الميم'])]]},
{t:'أمثلة على «أب»',c:543,b:[['c-k','جاء أبو حمدٍ'],['c-r','أكرمني أبي'],['c-b','جاء أبَوايَ'],['c-k','جاء أُبَيُّكَ'],['c-r','جاء أبٌ للطلاب']],p:[['h','أعطوني أمثلة فيها «أب»'],['p','جمع الشيخ أمثلة الطلاب على السبورة'],['p','وكل واحد منا إذا أحب شيئًا صغّره تمليحًا، فقلنا: جاء أُبَيُّك'],['g','نريد أمثلة صحيحة']]},
{t:'الشروط الأربعة',c:715,b:[['lg c-k','جاء أبو حمدٍ'],['c-r','اجتمعت فيه الشروط فرُفع بالواو']],p:[['h','متى ترفع بالواو؟'],['x',tbl(['المثال','لماذا لم يُرفع بالواو؟'],[['أكرمني أبي','أُضيف إلى ياء المتكلم'],['جاء أبٌ للطلاب','لم يُضف'],['جاء أُبَيُّك','صُغِّر'],['جاء أبواي','ليس مفردًا، فأُعرب إعراب المثنى'],['جاء آباؤكم','جمع، فأُعرب إعراب جمع التكسير']])],['x',steps(['أن تكون مفردة','أن تكون مكبّرة','أن تكون مضافة','أن تكون إضافتها لغير ياء المتكلم'])]]},
{t:'والآن «أخ»',c:846,b:[['c-k','جاء أخوكَ'],['c-r','جاء أخي · جاء إخوانُكَ'],['c-b','جاء أخٌ لكَ']],p:[['h','نضع «أخ» مكان «أب»'],['x',tbl(['المثال','الحكم'],[['جاء أخوكَ','اجتمعت فيه الشروط فرُفع بالواو'],['جاء أخي','أُضيف إلى ياء المتكلم'],['جاء إخوانُك','ليس مفردًا'],['جاء أخٌ لك','لم يُضف']])],['g','وستقرؤون سورة يوسف وتستخرجون الأسماء الخمسة فيها: لماذا أُعربت بالحروف، ولماذا لم تُعرب']]},
{t:'جمع المذكر السالم',c:923,b:[['sm c-k','وسالمُ الجمعِ تذكيرًا وملحقُه'],['sm c-k','كالمؤمنونَ أولو التصديقِ للرسلِ'],['c-r','المسلمون · المؤمنون · المعلّمون'],['c-b','المدرّسون · المرسلون · الحافظون']],p:[['h','البيت ٢٧: الموضع الثاني للواو'],['r','كلها مرفوعة، وعلامة رفعها الواو'],['p','والنون عوض عن التنوين في الاسم المفرد']]},
{t:'المؤمنون يصلّون',c:1016,b:[['lg c-k','المؤمنونَ يُصلّونَ'],['noln',duo(card('المؤمنون','اسم'),card('يصلّون','فعل'))]],p:[['h','فرّقوا بين الواو والنون'],['x',tbl(['','الواو','النون'],[['المؤمنون (اسم)','علامة الرفع','عوض عن التنوين'],['يصلّون (فعل)','فاعل','علامة الرفع']])]]},
{t:'لماذا «عوض عن التنوين»؟',c:1068,b:[['c-k','هذا كتابٌ للنحو · هذا كتابُ النحو'],['c-r','هذان كتابانِ للنحو · هذان كتابا النحو']],p:[['h','التنوين والإضافة'],['x',tbl(['المثال','ما حدث'],[['كتابٌ للنحو','غير مضاف، فيه تنوين'],['كتابُ النحو','أُضيف، فحُذف التنوين وبقيت الضمة'],['كتابانِ للنحو','النون مكان التنوين'],['كتابا النحو','أُضيف، فحُذفت النون']])],['r','التنوين والإضافة لا يجتمعان أبدًا']]},
{t:'مواضع الضمة والواو',c:1146,b:[['c-k','الأرضُ والجبالُ والسماواتُ تُشفقُ'],['c-r','أبوكَ والمسلمونَ في المسجد'],['c-b','أخوكَ والمسلمونَ في المسجد']],p:[['h','انتهينا من اثنين'],['x',duo(card('الضمة','أربعة مواضع'),card('الواو','موضعان','ok'))],['p','مثال يجمع مواضع الواو: «أبوك» من الأسماء الخمسة، و«المسلمون» جمع مذكر سالم']]},
{t:'الألف في المثنى',c:1263,b:[['c-k','جاء الرجلانِ والمرأتانِ'],['c-r','الأبوانِ · الابنانِ · البنتانِ'],['c-b','الجداران · الشجرتان · الطالبان']],p:[['h','البيت ٢٨: موضع واحد'],['r','كل مثنى فهو مرفوع بالألف'],['p','والنون عوض عن التنوين في الاسم المفرد']]},
{t:'ثبوت النون',c:1331,b:[['sm c-k','والنونُ بالخمسةِ الأفعالِ…'],['sm c-k','يفعلانِ… تفعلونَ بتاءٍ أو بياءٍ… والأنثى تفعلينَ'],['c-r','يذهبانِ · تذهبانِ'],['c-b','يذهبونَ · تذهبونَ'],['c-k','تذهبينَ']],p:[['h','الأفعال الخمسة'],['p','أخبرني عن هذين بفعلك، ثم اسألهما: يذهبان، تذهبان'],['p','أخبرنا عن هؤلاء، ثم اسألهم: يذهبون، تذهبون'],['p','واسأل البنت: تذهبين'],['r','كل مضارع لحقته ألف الاثنين أو واو الجماعة أو ياء المؤنثة المخاطبة'],['p sm','الأبيات كما قرأها الشيخ في الدرس']]},
{t:'مثال رأسي',c:1536,b:[['c-k','يسألُ'],['c-r','الطالبانِ'],['c-b','وأبوكَ'],['c-k','والمسلمونَ'],['c-r','وهم يصلّونَ']],p:[['h','انتهينا من علامات الرفع'],['x',tbl(['الكلمة','علامة الرفع'],[['يسألُ','الضمة'],['الطالبانِ','الألف'],['أبوكَ','الواو'],['المسلمونَ','الواو'],['يصلّونَ','ثبوت النون']])]]},
{t:'مثال أفقي على الضمة',c:1687,b:[['c-k','يُجيبُ العلماءُ والعالماتُ والمديرُ'],['c-r','يجتهدُ المعلمُ والطلابُ والطالباتُ']],p:[['h','من أمثلة الطلاب'],['x',tbl(['الكلمة','لماذا الضمة؟'],[['يجيبُ · يجتهدُ','مضارع لم يتصل بآخره شيء'],['المديرُ · المعلمُ','مفرد'],['العلماءُ · الطلابُ','جمع تكسير'],['العالماتُ · الطالباتُ','جمع مؤنث سالم']])]]},
{t:'أمثلة على الحروف',c:1880,b:[['c-k','الطالبانِ والطالبتانِ'],['c-r','أخوكَ والمسلمونَ يصلّونَ الفجرَ'],['c-b','المسلمونَ يحجّونَ'],['c-k','وأنتِ يا مريمُ تدرسينَ']],p:[['h','الآن على الحروف'],['x',tbl(['المثال','العلامة'],[['الطالبان والطالبتان','الألف'],['أخوك · المسلمون','الواو'],['يصلّون · يحجّون · تدرسين','ثبوت النون']])],['g','بقي المثنى في الأفعال، فأتى الشيخ بمثال']]},
{t:'مثال الشيخ',c:2000,b:[['c-k','الضيوفُ يأكلونَ'],['c-r','وأنتما تخدمانِ'],['c-b','وأنتِ تطبخينَ']],p:[['h','ثلاثة من الأفعال الخمسة'],['x',tbl(null,[['يأكلون','واو الجماعة'],['تخدمان','ألف الاثنين'],['تطبخين','ياء المخاطبة']])],['p','ويمكن أن نعكس الأمر: أنتم تأكلون، والضيوف يخدمون، وأنتِ تطبخين'],['r','انتهينا من علامات الرفع وأشبعناها']]},
{t:'الواجب',c:2089,b:[['lg c-k','سورة يوسف'],['c-r','الأسماء الخمسة والمرفوعات']],p:[['h','واجب الدرس القادم'],['p','مُرّوا على سورة يوسف مرورًا سريعًا، واستخرجوا الأسماء الخمسة والمرفوعات'],['g','ليس من الضروري أن تكتبها، فإذا سألتك وجدتُ الجواب حاضرًا']]}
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
