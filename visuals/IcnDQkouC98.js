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

const V=n=>['sm c-b','سورة يوسف · الآية '+ar(n)];
const S=[
{t:'تطبيق على سورة يوسف',c:0,b:[['lg c-k','بسمِ اللهِ الرحمنِ الرحيمِ'],['c-r','الدرس التاسع: تطبيق']],p:[['h','الدرس التاسع في النحو'],['p','جعلنا هذا الدرس تطبيقًا على سورة يوسف: نستخرج المرفوعات والمنصوبات والمجرورات والمجزومات، ولماذا كانت العلامة كذا'],['r','اللهِ · الرحمنِ · الرحيمِ: مجرورة، وعلامة جرّها الكسرة']]},
{t:'يوسف ١',c:62,b:[['qr c-r',"الٓرۚ تِلْكَ ءَايَٰتُ ٱلْكِتَٰبِ ٱلْمُبِينِ"],V(1)],p:[['h','تلك آيات الكتاب'],['x',tbl(['الكلمة','حالها'],[['تلك','اسم إشارة مبني'],['آياتُ','مرفوع بالضمة؛ لأنه جمع مؤنث سالم، مثل «السماوات»'],['الكتابِ · المبينِ','مجرور بالكسرة؛ لأنه مفرد']])]]},
{t:'يوسف ٢',c:120,b:[['qr c-r',"إِنَّآ أَنزَلْنَٰهُ قُرْءَٰنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ"],V(2)],p:[['h','إنّا · قرآنًا · تعقلون'],['x',tbl(['الكلمة','حالها'],[['إنّا','كلمتان: «إنّ» حرف، و«نا» ضمير مبني'],['أنزلناه','كلها مبنية'],['قرآنًا · عربيًّا','منصوب بالفتحة؛ لأنه مفرد'],['لعلّكم','الكاف ضمير مبني'],['تعقلون','مضارع مرفوع بثبوت النون؛ لأنه من الأفعال الخمسة']])]]},
{t:'يوسف ٣',c:165,b:[['qr c-r',"نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ ٱلْقَصَصِ بِمَآ أَوْحَيْنَآ إِلَيْكَ هَٰذَا ٱلْقُرْءَانَ وَإِن كُنتَ مِن قَبْلِهِۦ لَمِنَ ٱلْغَٰفِلِينَ"],V(3)],p:[['h','نحن نقصّ عليك'],['x',tbl(['الكلمة','حالها'],[['نحن · هذا · كنتَ','مبنيّات'],['نقصُّ','مضارع مرفوع بالضمة؛ لم يتصل بآخره شيء'],['أحسنَ · القرآنَ','منصوب بالفتحة؛ لأنه مفرد'],['القصصِ','مجرور بالكسرة'],['قبلِه','مجرور بالكسرة؛ لأنه مفرد'],['الغافلين','علامته الياء؛ لأنه جمع مذكر سالم']])],['p sm','«الغافلين» مجرور أو منصوب؟ لم نصل إليه بعد؛ الآن نعرف العلامات فقط']]},
{t:'يوسف ٤',c:297,b:[['qr c-r',"إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَـٰٓأَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَٱلشَّمْسَ وَٱلْقَمَرَ رَأَيْتُهُمْ لِي سَٰجِدِينَ"],V(4)],p:[['h','رؤيا يوسف'],['x',tbl(['الكلمة','حالها'],[['يوسفُ','مرفوع بالضمة؛ لأنه مفرد'],['لأبيه','مجرور بالياء؛ لأنه من الأسماء الخمسة'],['أحدَ عشرَ','مبني على فتح الجزأين'],['كوكبًا · الشمسَ · القمرَ','منصوب بالفتحة؛ لأنه مفرد'],['ساجدين','منصوب بالياء؛ لأنه جمع مذكر سالم']])],['p sm','و«يا أبتِ» لم ندرسها بعد']]},
{t:'يوسف ٥',c:363,b:[['qr c-r',"قَالَ يَٰبُنَيَّ لَا تَقْصُصْ رُءْيَاكَ عَلَىٰٓ إِخْوَتِكَ فَيَكِيدُواْ لَكَ كَيْدًاۖ إِنَّ ٱلشَّيْطَٰنَ لِلْإِنسَٰنِ عَدُوٌّ مُّبِينٌ"],V(5)],p:[['h','لا تقصص رؤياك'],['x',tbl(['الكلمة','حالها'],[['لا تقصصْ','مجزوم بالسكون؛ لأنه صحيح الآخر'],['إخوتِك','مجرور بالكسرة تحت التاء'],['فيكيدوا','منصوب بحذف النون'],['كيدًا','منصوب بالفتحة؛ لأنه مفرد'],['للإنسانِ','مجرور بالكسرة'],['عدوٌّ مبينٌ','مرفوع بالضمة؛ لأنه مفرد']])],['r','أليس «أخ» من الأسماء الخمسة؟ «لأبيه» مفرد، أما «إخوتك» فجمع، فتُعرب إعراب جمع التكسير']]},
{t:'لماذا نُصب «فيكيدوا»؟',c:480,b:[['lg c-k','لا تقصصْ'],['c-r','فيكيدوا']],p:[['h','رأي الشيخ'],['p','منصوب بالفاء بعد النهي، وسيأتينا في حينه إن شاء الله'],['q','الإنسان وهو يسير إلى هدف سيرى بُنيّات الطريق، فإياك أن تلتفت إليها'],['g','فإن كان لكم رأي آخر فأتوا به، وابحثوها أنتم']]},
{t:'يوسف ٦ (١)',c:603,b:[['qr c-r',"وَكَذَٰلِكَ يَجْتَبِيكَ رَبُّكَ وَيُعَلِّمُكَ مِن تَأْوِيلِ ٱلْأَحَادِيثِ وَيُتِمُّ نِعْمَتَهُۥ عَلَيْكَ وَعَلَىٰٓ ءَالِ يَعْقُوبَ كَمَآ أَتَمَّهَا عَلَىٰٓ أَبَوَيْكَ مِن قَبْلُ إِبْرَٰهِيمَ وَإِسْحَٰقَۚ إِنَّ رَبَّكَ عَلِيمٌ حَكِيمٌ"],V(6)],p:[['h','وكذلك يجتبيك ربك'],['x',tbl(['الكلمة','حالها'],[['يجتبيك','مضارع مرفوع بالضمة المقدّرة على الياء'],['ربُّك','مرفوع بالضمة؛ لأنه مفرد'],['يعلّمُك','مرفوع؛ لم يتصل بآخره شيء'],['تأويلِ','مجرور بالكسرة؛ لأنه مفرد'],['الأحاديثِ','مجرور بالكسرة؛ لأنه جمع تكسير']])]]},
{t:'لوحة نرجع إليها',c:663,b:[['c-k','الأرضُ والجبالُ والسماواتُ تُشفقُ'],['c-r','إنّ الأرضَ والجبالَ والسماواتِ لن تتحمّلَه'],['c-b','من الأرضِ والجبالِ والسماواتِ'],['c-k','لم تتحمّلْ']],p:[['h','لماذا كتبناها؟'],['x',tbl(['السطر','العلامة'],[['الأول','الضمة'],['الثاني','الفتحة، والكسرة في «السماوات»'],['الثالث','الكسرة'],['الرابع','السكون']])],['r','حتى ترجعوا إليها: كلما مرّ بنا شيء قلنا: مثل هذا']]},
{t:'يوسف ٦ (٢)',c:835,b:[['qr c-r',"وَكَذَٰلِكَ يَجْتَبِيكَ رَبُّكَ وَيُعَلِّمُكَ مِن تَأْوِيلِ ٱلْأَحَادِيثِ وَيُتِمُّ نِعْمَتَهُۥ عَلَيْكَ وَعَلَىٰٓ ءَالِ يَعْقُوبَ كَمَآ أَتَمَّهَا عَلَىٰٓ أَبَوَيْكَ مِن قَبْلُ إِبْرَٰهِيمَ وَإِسْحَٰقَۚ إِنَّ رَبَّكَ عَلِيمٌ حَكِيمٌ"],V(6)],p:[['h','نقيس على اللوحة'],['x',tbl(['الكلمة','حالها'],[['يتمُّ','مرفوع بالضمة، مثل «تشفق»'],['نعمتَه · ربَّك','منصوب بالفتحة، مثل «الأرض»'],['يعقوبَ · إبراهيمَ · إسحاقَ','مجرور بالفتحة: ممنوع من الصرف، على وزن «إبراهيم»'],['أبويك','مجرور بالياء؛ لأنه مثنى، ليس مفردًا'],['من قبلُ','مبني على الضم؛ لأنه قُطع عن الإضافة'],['عليمٌ حكيمٌ','مرفوع بالضمة، مثل «الأرض»']])],['p sm','قارن «من قبلُ» هنا بـ«من قبلِه» في الآية الثالثة']]},
{t:'يوسف ٧',c:986,b:[['qr c-r',"۞لَّقَدْ كَانَ فِي يُوسُفَ وَإِخْوَتِهِۦٓ ءَايَٰتٌ لِّلسَّآئِلِينَ"],V(7)],p:[['h','آيات للسائلين'],['x',tbl(['الكلمة','حالها'],[['يوسفَ','مجرور بالفتحة؛ ممنوع من الصرف'],['إخوتِه','مجرور بالكسرة، مثل «الجبال»: جمع تكسير'],['آياتٌ','مرفوع بالضمة، مثل «السماوات»'],['للسائلين','مجرور بالياء']])]]},
{t:'يوسف ٨',c:1037,b:[['qr c-r',"إِذْ قَالُواْ لَيُوسُفُ وَأَخُوهُ أَحَبُّ إِلَىٰٓ أَبِينَا مِنَّا وَنَحْنُ عُصْبَةٌ إِنَّ أَبَانَا لَفِي ضَلَٰلٍ مُّبِينٍ"],V(8)],p:[['h','ليوسف وأخوه أحب'],['x',tbl(['الكلمة','حالها'],[['يوسفُ','مرفوع بالضمة'],['أخوه','مرفوع بالواو: من الأسماء الخمسة'],['أحبُّ · عصبةٌ','مرفوع بالضمة؛ لأنه مفرد'],['أبينا','مجرور بالياء: من الأسماء الخمسة'],['أبانا','منصوب بالألف'],['ضلالٍ مبينٍ','مجرور بالكسرة؛ لأنه مفرد']])]]},
{t:'يوسف ٩',c:1103,b:[['qr c-r',"ٱقْتُلُواْ يُوسُفَ أَوِ ٱطْرَحُوهُ أَرْضًا يَخْلُ لَكُمْ وَجْهُ أَبِيكُمْ وَتَكُونُواْ مِنۢ بَعْدِهِۦ قَوْمًا صَٰلِحِينَ"],V(9)],p:[['h','اقتلوا يوسف'],['x',tbl(['الكلمة','حالها'],[['اقتلوا · اطرحوه','أمر مبني على حذف النون، مثل: اقتلا، اقتلي'],['يوسفَ · أرضًا · قومًا','منصوب بالفتحة؛ لأنه مفرد'],['يخلُ','مجزوم بحذف حرف العلّة'],['وجهُ','مرفوع بالضمة؛ لأنه مفرد'],['أبيكم','مجرور بالياء: من الأسماء الخمسة'],['تكونوا','مجزوم بحذف النون'],['بعدِه','مجرور بالكسرة'],['صالحين','منصوب بالياء: جمع مذكر سالم']])],['p sm','«وجه» كلمة واحدة، والهاء فيها حرف أصلي']]},
{t:'يوسف ١٠',c:1209,b:[['qr c-r',"قَالَ قَآئِلٌ مِّنْهُمْ لَا تَقْتُلُواْ يُوسُفَ وَأَلْقُوهُ فِي غَيَٰبَتِ ٱلْجُبِّ يَلْتَقِطْهُ بَعْضُ ٱلسَّيَّارَةِ إِن كُنتُمْ فَٰعِلِينَ"],V(10)],p:[['h','قال قائل منهم'],['x',tbl(['الكلمة','حالها'],[['قائلٌ · بعضُ','مرفوع بالضمة؛ لأنه مفرد'],['لا تقتلوا','مضارع مجزوم بحذف النون'],['يوسفَ','منصوب بالفتحة'],['ألقوه','مبني على حذف النون'],['غيابتِ · الجبِّ · السيارةِ','مجرور بالكسرة'],['يلتقطْه','مجزوم بالسكون، مثل «لم تتحمّل»'],['فاعلين','منصوب بالياء']])]]},
{t:'يوسف ١١–١٢',c:1269,b:[['c-r',"قَالُواْ يَـٰٓأَبَانَا مَا لَكَ لَا تَأْمَ۬نَّا عَلَىٰ يُوسُفَ وَإِنَّا لَهُۥ لَنَٰصِحُونَ"],['c-b',"أَرْسِلْهُ مَعَنَا غَدًا يَرْتَعْ وَيَلْعَبْ وَإِنَّا لَهُۥ لَحَٰفِظُونَ"]],p:[['h','يا أبانا'],['x',tbl(['الكلمة','حالها'],[['أبانا','منصوب بالألف: من الأسماء الخمسة'],['يوسفَ','مجرور بالفتحة'],['لناصحون · لحافظون','مرفوع بالواو: جمع مذكر سالم'],['أرسلْه','أمر مبني على السكون'],['غدًا','منصوب بالفتحة'],['يرتعْ · يلعبْ','مجزوم بالسكون']])],['p sm','«لا تأمنّا» لا بد فيها من الإشمام؛ أصلها «لا تأمنُنا»']]},
{t:'يوسف ١٣–١٤',c:1336,b:[['c-r',"قَالَ إِنِّي لَيَحْزُنُنِيٓ أَن تَذْهَبُواْ بِهِۦ وَأَخَافُ أَن يَأْكُلَهُ ٱلذِّئْبُ وَأَنتُمْ عَنْهُ غَٰفِلُونَ"],['c-b',"قَالُواْ لَئِنْ أَكَلَهُ ٱلذِّئْبُ وَنَحْنُ عُصْبَةٌ إِنَّآ إِذًا لَّخَٰسِرُونَ"]],p:[['h','أخاف أن يأكله الذئب'],['x',tbl(['الكلمة','حالها'],[['ليحزنُني','مرفوع بالضمة على النون الأولى، والثانية نون الوقاية'],['أن تذهبوا','منصوب بحذف النون'],['أخافُ','مرفوع بالضمة'],['أن يأكلَه','منصوب بالفتحة'],['الذئبُ · عصبةٌ','مرفوع بالضمة'],['غافلون · لخاسرون','مرفوع بالواو: جمع مذكر سالم'],['أكلَه','ماضٍ مبني على الفتح']])]]},
{t:'النحو تطبيق',c:1403,b:[['lg c-k','الصفحتان التاليتان'],['c-r','من سورة يوسف']],p:[['h','واجب الدرس القادم'],['p','يكون كل واحد منكم جاهزًا بصفحتين على الأقل: لماذا نُصبت هذه، ولماذا رُفعت تلك، كما فعلنا'],['r','النحو والفرائض لا بد فيهما من التطبيق؛ فإن حفظتها قواعد ضاعت عليك'],['p sm','ذكر الشيخ صفحتي ٣٧ و٣٨']]},
{t:'تذكير: ستة أعلام',c:1546,b:[['c-k','يزيدُ بنُ معاويةَ بنِ أبي سفيانَ'],['noln',tri(['إبراهيمُ','عمرُ','بعلبكُّ'])]],p:[['h','الممنوع من الصرف ثلاثة أنواع'],['p','أخذنا النوع الأول: العلمية وعلة أخرى'],['x',tbl(['العلم','العلة مع العلمية'],[['يزيد','وزن الفعل'],['معاوية','التأنيث'],['سفيان','زيادة الألف والنون'],['إبراهيم','العجمة'],['عمر','العدل'],['بعلبك','التركيب المزجي']])],['p sm','وألف «ابن» بين علمين: إن كتبتها أو تركتها فالأمر واسع']]},
{t:'الوصفية ووزن الفعل',c:1603,b:[['lg c-k','أليس اللهُ بأعلمَ منك'],['c-r','أليس اللهُ بأرحمَ من غيره']],p:[['h','النوع الثاني: الوصفية'],['r','«أعلم» و«أرحم» ممنوعة من الصرف للوصفية ووزن الفعل'],['p','كتبها الشيخ بجوار «يزيد»؛ لأن العلة الثانية واحدة']]},
{t:'الوصفية والألف والنون',c:1748,b:[['lg c-k','هل مررتَ بغضبانَ أسِفٍ؟']],p:[['h','بجوار «سفيان»'],['r','«غضبان» ممنوع من الصرف للوصفية وزيادة الألف والنون'],['p','و«أسِفٍ» مجرور بالكسرة']]},
{t:'الوصفية والعدل',c:1783,b:[['lg c-k','هل مررتَ بثُلاثَ وأُخَرَ؟']],p:[['h','بمحاذاة «عمر»'],['r','الوصفية والعدل']]},
{t:'تسعة أسماء',c:1809,b:[['noln',duo(card('٦ أعلام','وزن الفعل · التأنيث · الألف والنون · العجمة · العدل · التركيب'),card('٣ أوصاف','وزن الفعل · الألف والنون · العدل','ok'))]],p:[['h','ماذا أمامك الآن؟'],['p','التأنيث والعجمة والتركيب في العلمية فقط'],['p','ووزن الفعل والألف والنون والعدل في العلم وفي الوصف']]},
{t:'إذا أُضيفت أو حُلّيت بأل',c:1853,b:[['qr c-r',"أَلَيْسَ ٱللَّهُ بِأَحْكَمِ ٱلْحَٰكِمِينَ"],['sm c-b','سورة التين · الآية ٨'],['c-k','أليس اللهُ بالأحكمِ'],['c-b','هل مررتَ بالغضبانِ الأسِفِ · بغضبانِ القبيلةِ']],p:[['h','تُجرّ بالكسرة'],['x',tbl(['المثال','الجر'],[['بأحكمَ من غيره','بالفتحة'],['بأحكمِ الحاكمين','بالكسرة؛ لأنها أُضيفت'],['بالأحكمِ','بالكسرة؛ لأنها حُلّيت بأل']])],['r','فإن خلت من «أل» ومن الإضافة معًا جُرّت بالفتحة'],['p sm','والعدل لا تأتي به محلًّى بأل']]},
{t:'الممنوع لعلة واحدة',c:1998,b:[['c-k','هل مررتَ بمساجدَ ذاتِ مصابيحَ منيرةٍ'],['c-r','في صحراءَ واسعةٍ؟']],p:[['h','النوع الثالث'],['x',tbl(['الكلمة','العلة'],[['مساجدَ','صيغة منتهى الجموع (مفاعل)'],['مصابيحَ','صيغة منتهى الجموع (مفاعيل)'],['صحراءَ','ألف التأنيث الممدودة، مثل «حسناء»']])],['r','كلها مجرورة بالفتحة']]},
{t:'بأل أو بالإضافة',c:2104,b:[['c-k','هل مررتَ بالمساجدِ ذاتِ المصابيحِ'],['c-r','بمساجدِ القريةِ · ومصابيحِ الكهرباءِ'],['c-b','في صحراءِ بلدي']],p:[['h','تُجرّ بالكسرة'],['r','إذا حُلّيت بأل أو أُضيفت جُرّت بالكسرة، ولا تنوين فيها'],['g','صوّروا ما على السبورة واضبطوه؛ فإنه يسهّل عليكم استخراج الممنوع من الصرف']]},
{t:'خلاصة الممنوع من الصرف',c:2299,b:[['noln',tri(['العلمية: ست علل','الوصفية: ثلاث علل','علة واحدة'])]],p:[['h','ثلاثة أنواع'],['x',tbl(['النوع','علله'],[['العلمية','وزن الفعل · التأنيث · الألف والنون · العجمة · العدل · التركيب المزجي'],['الوصفية','وزن الفعل · الألف والنون · العدل'],['علة واحدة','صيغة منتهى الجموع · ألف التأنيث الممدودة']])],['r','وإذا حُلّيت بأل أو أُضيفت جُرّت بالكسرة'],['g','إذا ضبطته وطبّقته في سورة يوسف لم تحتج إلى دراسة الممنوع من الصرف مرة أخرى']]},
{t:'إذا سُلب العلم علميته',c:2367,b:[['c-k','هل جلستَ مع عمرَ؟'],['lg c-r','هل تعرف عمرًا آخرَ؟'],['c-b','سفيانٌ آخرُ']],p:[['h','مسألة أخيرة'],['p','لما قلت «عمرًا آخر» نوّنتها؛ لأنه نكرة عندي، فأنا لا أعرفه'],['r','إذا سُلبت الأعلام العلمية صُرفت: تُجرّ بالكسرة وتُنوَّن'],['p','كمن يقرأ في كتب الحديث فيمرّ بسفيان، فيسأل: سفيان الثوري؟ فيقال: لا، هو سفيانٌ آخر']]}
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
