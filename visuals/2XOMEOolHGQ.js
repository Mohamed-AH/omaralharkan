{
const D='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>D[d]);
const NJ='اأإآءؤدذرزوةى';
const strip=s=>s.replace(/[ً-ٰٟۖ-ۭ‍]/g,'');
const bar='<div class="bar"><span style="flex:50">الشبراوي · ٥٠ بيتًا</span><span class="alt" style="flex:66">تكميل حافظ حكمي (ح)</span></div><div class="cap">المجموع ١١٥ أو ١١٦ بيتًا</div>';
const keyD='<div class="duo"><div class="card">أن تَفهَم<small>عبارات المتكلمين</small></div><svg class="key" viewBox="0 0 60 30" aria-hidden="true"><circle cx="48" cy="15" r="9" fill="none" stroke="currentColor" stroke-width="4"/><path d="M39 15H4M14 15v8M22 15v6" stroke="currentColor" stroke-width="4" fill="none"/></svg><div class="card">أن تُفهِم<small>غيرَك بأيسر عبارة</small></div></div>';
const contrast='<div class="duo"><div class="card ok">إن أعطيتَه بعضك<small>فهو من أسهل المواد وألذّها</small></div><div class="card no">إن بقيتَ ممتنعًا عنه<small>فهو أشدّ امتناعًا</small></div></div>';
const nb='<div class="nb"><span>جارة</span><b>الكلمة</b><span>جارة</span></div>';
const tri='<div class="tri"><span>اسم</span><span>فعل</span><span>حرف</span></div>';
const steps='<ol class="steps"><li><b class="c-r">١</b>اكتب العبارة بالقلم الأحمر</li><li><b class="c-b">٢</b>لوّن بالأزرق كلمةً، واترك كلمةً</li><li><b>٣</b>عُدّ الكلمات</li></ol>';
const markers='<svg class="ill" viewBox="0 0 200 70" aria-hidden="true"><rect x="22" y="8" width="128" height="20" rx="10" fill="#cf2638"/><rect x="22" y="8" width="38" height="20" rx="10" fill="#9e1c2b"/><path d="M150 10 L176 18 L150 26 Z" fill="#7e1622"/><rect x="22" y="42" width="128" height="20" rx="10" fill="#1c5cc4"/><rect x="22" y="42" width="38" height="20" rx="10" fill="#15479a"/><path d="M150 44 L176 52 L150 60 Z" fill="#113a7c"/></svg>';
const hcard='<div class="duo"><div class="card" style="font-weight:400;color:var(--nav)">… بيت من أبيات المنظومة <span class="ha">ح</span></div></div>';
const compare='<div class="duo"><div class="card"><div class="big"><span class="c-r">تَنَاصَرُ</span><span class="sep">|</span><span class="c-b">ونَ</span></div><small>فعل: الواو والنون كلمة، فهي كلمتان</small></div><div class="card"><div class="big c-r">الْعَامِلُونَ</div><small>اسم: الواو والنون تابعة له، فهي كلمة واحدة</small></div></div>';
const tl='<ol class="tl">'+[['١٣٤٢هـ','وُلد'],['إلى ١٧ سنة','راعي غنم، يقرأ ويكتب على طريقة الرعاة'],['في ١٧ سنة','تفرّغ لطلب العلم عند الشيخ القرعاوي'],['بعد ٣ سنوات','نظم «سلّم الوصول»'],['ثم','أكمل منظومة الشبراوي'],['٣٥ سنة','عمره كله، رحمه الله']].map(r=>`<li><b>${r[0]}</b>${r[1]}</li>`).join('')+'</ol>';
const comp='<div class="duo"><div class="card no">منافسة سلبية ↓<small>يحرص كل واحد على أن يُفشل منافسه ليرتفع</small></div><div class="card ok">منافسة إيجابية ↑<small>يرتفع ويرفع صاحبه</small></div></div>';
const route='<div class="route"><span>عنيزة</span><i>←</i><span>عند محمد بن إبراهيم</span><i>←</i><span class="c-r">الجنوب: جازان</span></div>';
const house='<svg class="ill" viewBox="0 0 120 80" aria-hidden="true"><path d="M12 40 L60 6 L108 40" fill="none" stroke="#7b1e2c" stroke-width="4" stroke-linejoin="round"/><rect x="24" y="37" width="72" height="39" fill="none" stroke="#222" stroke-width="3"/><rect x="52" y="51" width="16" height="25" fill="none" stroke="#1c5cc4" stroke-width="3"/><rect x="32" y="46" width="12" height="10" fill="none" stroke="#1c5cc4" stroke-width="2.5"/><rect x="76" y="46" width="12" height="10" fill="none" stroke="#1c5cc4" stroke-width="2.5"/></svg>';
const steps2='<ol class="steps"><li><b class="c-r">١</b>اكتب الآيات ١١٦–١١٨ من سورة النحل بالأحمر، ثم لوّن بالأزرق كلمة واترك كلمة</li><li><b class="c-b">٢</b>اكتب قصة من ثلاثة أسطر حدثت لك، بالأحمر، ثم لوّنها بالطريقة نفسها</li></ol>';

const S=[
{t:'الافتتاح',c:0,b:[['lg c-k','منظومة الشبراوي'],['c-r','الدرس الأول']],p:[['h','الدرس الأول في النحو'],['r','منظومة الشبراوي'],['p','منظومة مختصرة في النحو، على مستوى الآجرومية'],['p','ويناسب قراءةَ ما ندرسه فيها: شرحُ «التحفة السنية»']]},
{t:'من نظمها؟',c:121,b:[['c-k','عبد الله بن محمد الشبراوي'],['sm c-b','شيخ الأزهر في زمانه'],['c-r','٥٠ بيتًا ← ١١٦ بيتًا']],p:[['h','قصة المنظومة'],['p','نظمها الشبراوي، شيخ الأزهر في زمانه، في خمسين بيتًا'],['p sm','توفي سنة ١١٧٦هـ أو ١١٧٣هـ، كما ذكر الشيخ'],['x',bar],['p','ثم جاء حافظ حكمي (وُلد ١٣٤٢هـ) فأتمّها حتى بلغت ١١٦ بيتًا']]},
{t:'النحو مفتاح العلوم',c:184,b:[['c-k','يا طالبَ العلمِ خُذْ مني قواعدَه'],['c-k','منظومةً جملةً من أحسن الجُمَلِ']],p:[['h','النحو مفتاح العلوم'],['x',keyD],['p','إذا درست النحو فهمتَ العبارات التي يطلقها المتكلمون، وأفهمتَ الآخرين'],['q','وكلّ صاحب بضاعة يمدح بضاعته: «من أحسن الجُمَل»']]},
{t:'علامة (ح)',c:240,b:[['sm c-k','في ضمن خمسين بيتًا لا تزيد سوى'],['sm c-k','بيتٍ به قد سألتُ العفو عن زللي'],['sm c-r','وزادتِ الضِّعفَ من تكميلِ محتسبٍ'],['sm c-r','وتمّ تفصيلُها مع غالبِ المُثُلِ <span class="ha">ح</span>']],p:[['h','علامة (ح)'],['p','الأصل خمسون بيتًا، مختصرة اختصارًا مُخِلًّا، فزادها حافظ حكمي ضعفها'],['x',hcard],['r','كل بيت في آخره (ح) فهو من تكميل حافظ حكمي']]},
{t:'قبل أن ندخل',c:284,b:[['lg c-k','النحو'],['c-r','بابه ضيّق'],['c-b','وميدانه واسع']],p:[['h','قبل أن ندخل في النحو'],['x',contrast],['p','لست بحاجة إلى قواعد كثيرة، ولا إلى تفاصيله المختلفة'],['r','يكفي أن ترجع إلى ما في نفسك؛ فعندك من القدرة النحوية ما يكفي لتطويرها']]},
{t:'الخطوة الأولى',c:338,b:[['c-k','طريقتي في دراسة النحو'],['lg c-r','أولًا: تمييز الكلمة'],['lg c-b','عن جارتيها']],p:[['h','تمييز الكلمة عن جارتيها'],['x',nb],['p','إذا لم تميّز الكلمة عن جارتيها لم تستطع أن تعرف الاسم من الفعل من الحرف'],['x',tri],['g','اكتبوها عندكم في صفحاتكم']]},
{t:'بالألوان',c:385,b:[['noln',markers],['c-k','قلم أحمر وقلم أزرق']],p:[['h','الطريقة بالألوان'],['x',steps],['g','في الدرس القادم يأتي كل واحد بقلم أحمر معه']]},
{t:'أنلزمكموها',c:484,v:{ref:'هود · ٢٨',w:[['أَ','نُلْزِمُ','كُمُو','هَا']]},p:[['h','مثال: أنلزمكموها'],['p','لفظة واحدة في كتاب الله، فكم كلمة فيها؟'],['B'],['p','الهمزة كلمة، و«نُلزم» كلمة، والكاف وما يتبعها كلمة، والهاء وما يتبعها كلمة'],['r','أربع كلمات في لفظة واحدة']]},
{t:'النبأ ٣٥',c:622,v:{ref:'سورة النبأ · الآية ٣٥ · ص ٥٨٣',w:[['لَا'],['يَسْمَعُ','ونَ'],['فِي','هَا'],['لَغْوًا'],['وَ','لَا'],['كِذَّابًا']]},p:[['h','لا يسمعون فيها لغوًا'],['p','قال الطلاب: عشر، تسع، ثمان، سبع… ولا يزالون مختلفين!'],['B'],['p','«يسمعون»: يسمع، والواو وما يتبعها · «فيها»: في، وها · «ولا»: الواو، ولا'],['r','تسع كلمات']]},
{t:'النازعات ٢٨',c:807,v:{ref:'سورة النازعات · الآية ٢٨',w:[['رَفَعَ'],['سَمْكَ','هَا'],['فَ','سَوَّا','هَا']]},p:[['h','رفع سمكها فسوّاها'],['p','قالوا: سبع، خمس، ست…'],['B'],['p','«رفع» كلمة · «سمكها» كلمتان · «فسوّاها» ثلاث: الفاء، وسوّى، وها'],['r','ست كلمات']]},
{t:'الصافات ٢٥',c:914,v:{ref:'سورة الصافات · الآية ٢٥ · ص ٤٤٨',w:[['مَا'],['لَ','كُمْ'],['لَا'],['تَنَاصَرُ','ونَ']]},p:[['h','ما لكم لا تناصرون'],['p','قالوا: ست، سبع، خمس…'],['B'],['p','«ما لكم» ثلاث: ما، واللام، والكاف والميم · «لا» كلمة · «تناصرون» كلمتان'],['r','ست كلمات']]},
{t:'الصافات ٥٨',c:980,v:{ref:'سورة الصافات · الآية ٥٨',w:[['أَ','فَ','مَا'],['نَحْنُ'],['بِ','مَيِّتِينَ']]},p:[['h','أفما نحن بميّتين'],['p','نعدّها كما عددنا ما قبلها'],['B'],['p','«أفما»: الهمزة، والفاء، وما · «نحن» كلمة · «بميّتين»: الباء، وميّتين'],['r','ست كلمات']]},
{t:'الصافات ٦١',c:1032,v:{ref:'سورة الصافات · الآية ٦١',w:[['لِ','مِثْلِ'],['هَٰذَا'],['فَ','لْ','يَعْمَلِ'],['الْعَامِلُونَ']]},p:[['h','لمثل هذا فليعمل العاملون'],['p','قالوا: سبع'],['B'],['p','«لمثل» كلمتان · «هذا» كلمة · «فليعمل» ثلاث: الفاء، واللام، ويعمل · «العاملون» كلمة واحدة'],['r','سبع كلمات']]},
{t:'سؤال الطالب الذكي',c:1081,b:[['c-r','تناصرون ← كلمتان'],['c-b','العاملون ← كلمة واحدة'],['lg c-k','لماذا؟']],p:[['h','سؤال الطالب الذكي'],['p','قلنا في «تناصرون»: الواو والنون كلمة، فلماذا لم نقل ذلك في «العاملون»؟'],['x',compare],['g','لم نميّز بعدُ الاسم من الفعل من الحرف، وإنما هذا تنبيه']]},
{t:'حافظ حكمي',c:1153,b:[['lg c-k','ترجمة مختصرة'],['c-r','حافظ حكمي رحمه الله']],p:[['h','حافظ حكمي'],['x',tl],['r','عاش نصف عمره راعيًا للغنم، ثم صار من أهل العلم']]},
{t:'شيخه القرعاوي',c:1220,b:[['c-k','عبد الله بن محمد القرعاوي'],['c-r','وُلد ١٣١٥هـ في عنيزة'],['sm c-b','العلم والحَزم']],p:[['h','شيخه: القرعاوي'],['p','كان حريصًا على العلم والدعوة، حتى على تعليم الناس الوضوء'],['q','قال ابن عثيمين لأحد أولاد القرعاوي: «أبوك هو الذي علّمنا الوضوء»'],['p','عنيزة بلدة صغيرة (٥ إلى ١٠ آلاف نسمة)، فيها ابن سعدي وقد تميّز بالعلم والحِلم، وتميّز القرعاوي بالعلم والحَزم، والحزم لا تطيقه كل النفوس'],['r','فمال الناس إلى ابن سعدي، فترك القرعاوي عنيزة، ومن ترك شيئًا لله عوّضه الله خيرًا منه']]},
{t:'فائدة في المنافسة',c:1341,b:[['lg c-b','علِّم منافسك واسبقه'],['c-r','وهو يعلّمك ليسبقك']],p:[['h','فائدة في المنافسة'],['p','لو بقي القرعاوي ينافس ابن سعدي في هذا المجتمع الصغير لأسقط كلٌّ منهما صاحبه'],['x',comp],['r','هكذا كان العلماء رحمهم الله يتنافسون']]},
{t:'الرحلة إلى الجنوب',c:1386,b:[['noln',route],['sm c-k','تاجر جِمال ← طالب علم ← داعية']],p:[['h','الرحلة إلى الجنوب'],['p','كان القرعاوي تاجرًا في الجِمال، ثم استقرّ في طلب العلم عند الشيخ محمد بن إبراهيم، المفتي العام'],['p','جاءت ابنَ إبراهيم الأخبارُ أن أهل جازان بحاجة إلى عالم، فقال: من يذهب؟ فسكت القرعاوي خشية أن يطلبها فيُمنع منها'],['p','فرأى تلك الليلة في المنام النبيَّ ﷺ يشير إلى الجنوب'],['r','فقال له شيخه: «هذه الرؤيا قد فسّرت نفسها، اذهب إلى الجنوب»'],['p sm','حدّث بها الشيخ النجمي']]},
{t:'مدرسة في بيت',c:1602,b:[['noln',house],['c-r','بيت ناصر خلوفة = المدرسة'],['sm c-b','في صامطة']],p:[['h','مدرسة في بيت'],['p','في الجنوب كان القرعاوي يبيع ويشتري على طريقة التجار، ويتفرّس في وجوه الشباب: من يصلح لطلب العلم؟'],['p','انضمّ إليه الشيخ ناصر خلوفة، وهو رجل مُقعَد مات أبواه'],['r','فقال: «فليكن بيتي هو المدرسة»، فصار بيت خلوفة مدرسةَ القرعاوي']]},
{t:'الشيخ يرتحل إلى التلميذ',c:1656,b:[['sm c-k','إنّ الذي رقم الكتابَ بكفّه'],['sm c-k','يُلقي السلامَ على الذي يقرؤه'],['sm c-b','بيتان بخطٍّ جميل، كما تذكّرهما الشيخ']],p:[['h','الشيخ يرتحل إلى التلميذ'],['p','كان حافظ حكمي في بلدة قريبة من صامطة، فأرسل إلى القرعاوي رسالة فيها بيتان من الشعر بخطٍّ جميل'],['p','فعزم الشيخ أن يرتحل إلى التلميذ؛ لأن التلميذ كان مشغولًا بأبويه ورعي أغنامهم'],['r','تكررت الزيارات، ثم مات أبواه، فباع الغنم وتفرّغ لطلب العلم وعمره ١٧ سنة']]},
{t:'سلّم الوصول',c:1736,b:[['c-k','أبدأُ باسمِ اللهِ مستعينا'],['c-k','راضٍ به مُدبِّرًا مُعينا'],['sm c-r','سلّم الوصول · ٢٧٠ بيتًا']],p:[['h','سلّم الوصول'],['p','بعد ثلاث سنوات قال له شيخه:'],['q','«قد تعلّمتَ منّا علمًا، فانظم لنا أبياتًا في العلم»'],['r','فنظم «سلّم الوصول»'],['p','ثم ما زال ينظم العلم ويحرص على التعليم، حتى عثر على منظومة الشبراوي فأضاف إليها ما عنده']]},
{t:'الواجب',c:1806,b:[['qr c-r','وَلَا تَقُولُوا لِمَا تَصِفُ أَلْسِنَتُكُمُ الْكَذِبَ هَٰذَا حَلَالٌ وَهَٰذَا حَرَامٌ لِّتَفْتَرُوا عَلَى اللَّهِ الْكَذِبَ ۚ إِنَّ الَّذِينَ يَفْتَرُونَ عَلَى اللَّهِ الْكَذِبَ لَا يُفْلِحُونَ ﴿١١٦﴾ مَتَاعٌ قَلِيلٌ وَلَهُمْ عَذَابٌ أَلِيمٌ ﴿١١٧﴾ وَعَلَى الَّذِينَ هَادُوا حَرَّمْنَا مَا قَصَصْنَا عَلَيْكَ مِن قَبْلُ ۖ وَمَا ظَلَمْنَاهُمْ وَلَٰكِن كَانُوا أَنفُسَهُمْ يَظْلِمُونَ ﴿١١٨﴾'],['sm c-b','سورة النحل · ص ٢٨٠']],p:[['h','الواجب'],['x',steps2],['q','مثال القصة: سمعتُ بإعلانٍ في مسجدنا عن درسٍ في النحو، فركبتُ سيارتي، وعقدتُ عزمي، فحضرتُ الدرس'],['g','موعدنا الثلاثاء القادم إن شاء الله']]},
{t:'الخلاصة',c:2022,b:[['c-k','أول خطوة في دراسة النحو'],['lg c-r','ميِّز الكلمة'],['lg c-b','عن جارتيها']],p:[['h','الخلاصة'],['p','إذا ميّزت الكلمة عن جارتيها فإنك ستدرك خيرًا كثيرًا'],['r','ننهي المنظومة في نحو ١٤ جلسة، ومن سار على هذه الطريقة ونفّذ الواجب استغنى عن دراسة الألفية'],['p','وفّق الله الجميع لما يحب ويرضى']]}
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
      at+=200;add(600,p=>{if(p>0){setT(tot,'= '+ar(pcs.length)+' كلمات');tot.classList.add('done')}});at+=600;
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
stage.addEventListener('click',e=>{if(swiped){swiped=false;return}toggle()});
/* swipe on the stage: towards the left = next scene, towards the right = previous (the page reads right to left) */
let sx=null,sy=0,swiped=false;
stage.addEventListener('touchstart',e=>{const p=e.changedTouches[0];sx=p.clientX;sy=p.clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(sx==null)return;const p=e.changedTouches[0],dx=p.clientX-sx,dy=p.clientY-sy;sx=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=true;setTimeout(()=>{swiped=false},400);pick(dx<0?cur+1:cur-1)}},{passive:true});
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
