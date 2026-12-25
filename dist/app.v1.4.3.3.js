(function(){
'use strict';
const P = window.parent || window;
const D = P.document;
const TH = window.TavernHelper || P.TavernHelper || window;
const ROOT_ID = 'zzz-ik-hub-root';
const STYLE_ID = 'zzz-ik-hub-style';
const MAX_ITEMS = 50;

const ROSTER = [
  {name:'铃',f:'六分街',c:'#d8fa00',alias:['Belle','铃妹妹'],p:'158cm素颜元气录像带店看板娘，卧室堆满快递零食爱跟Fairy拌嘴，桌下与门外近距离偷情羞耻反差爆表'},
  {name:'Fairy',f:'六分街',c:'#00e5ff',alias:['Fairy'],p:'不服被Jinni嘲讽旧型号的毒舌耗电AI，深夜启封可调温调软的液态辉金K罩杯神躯，顶爆算力便液态失形烧闪全街电灯'},
  {name:'可可',f:'光映广场',c:'#d8fa00',alias:['Coco','哩查茶奶'],p:'156cm素颜黑眼圈「SUGAR」遮阳帽波波头「哩查茶奶」迷糊打工妹，穿粉波点衬衫单肩绿围裙白堆堆袜套与甜甜圈手环，柜台挡板后咬粗吸管排空114cm活体波霸胀奶'},
  {name:'丝琪',f:'六分街',c:'#d8fa00',alias:['思琪','Sjal','铁人丝琪'],p:'159cm素颜“六分街传单女王”元气打工妹，深紫灰双马尾橙发带穿草绿T恤「STELLAR」工装背带裙与灰七分打底裤黄工装靴，贴满141促销贴纸红脸冲刺五星好评'},
  {name:'星见雅',f:'对空六课',c:'#00e5ff',alias:['Miyabi','雅课长'],p:'170cm素颜无尾狐虚狩课长，痴迷蜜瓜修行与奇葩逃会借口，一本正经演练定力特训却一揉黑狐耳根便压平飞机耳溃堤'},
  {name:'月城柳',f:'对空六课',c:'#00e5ff',alias:['Yanagi','柳副课长'],p:'对空六课端庄操心的半框眼镜OL副课长，爱红豆面包与冷笑话，反锁办公室撕开超薄黑丝便点燃半鬼沸血溃堤'},
  {name:'苍角',f:'对空六课',c:'#00e5ff',alias:['Soukaku'],p:'145cm素颜浅苍蓝异族青鬼小吃货，认字不全怕浪费食物，握住蓝黑尖鬼角便睁大绯红大眼认真吸干每滴滚烫浓精'},
  {name:'朱鸢',f:'治安局',c:'#38b6ff',alias:['Zhu Yuan','朱鸢队长'],p:'175cm素颜纯情模范女警组长，爱种小番茄却不擅应付猫，反铐双手攥紧后腰握把猛撞126cm警尻便边背条例边潮吹'},
  {name:'青衣',f:'治安局',c:'#38b6ff',alias:['Qingyi','青衣前辈'],p:'142cm素颜喝热茶掉文言文的老前辈钰偶，温茶微震深喉绝技，顶爆核心过热便耳根喷茶雾亮爱心瞳哭求液冷灌满'},
  {name:'简·杜',f:'治安局',c:'#38b6ff',alias:['Jane Doe','简顾问'],p:'游走黑白两道的破洞黑丝鼠希人卧底，把玩苹果满嘴真假挑逗、私下却住着邋遢零食鼠巢，反掐尾根便瞬间猎手变猎物'},
  {name:'希希芙',f:'治安局',c:'#38b6ff',alias:['茜希雅','Cissia','小毒牙'],p:'156cm都市秩序部蛇希人专员（尾端带节状响环），嘴硬戏精“笨蛋美女”，一月报销27碗蛋包饭、怕冷怕上司，被按倒光速求饶'},
  {name:'艾莲·乔',f:'维多利亚',c:'#ff4d79',alias:['艾莲','Ellen'],p:'维多利亚家政素颜死鱼眼JK鲨鱼女仆，叼草莓棒棒糖节能怕麻烦、极度护尾，一揉尾根软肉便电量归零缠腰锁死'},
  {name:'丽娜',f:'维多利亚',c:'#ff4d79',alias:['亚历山德丽娜','Rina'],p:'电磁悬浮的名门L罩杯女仆长，携人偶杜苏拉与安娜塔莎温柔控场，厨艺灾难却酿着鲜榨热母乳，破防断电坠床反差惊人'},
  {name:'可琳',f:'维多利亚',c:'#ff4d79',alias:['可琳·威克斯','Corin'],p:'141cm素颜怪力电锯小女仆，抱缝合小熊藏旧疤总爱结巴道歉，轻吻旧疤加五星好评便哭着以袖珍肉躯夹紧报答'},
  {name:'妮可',f:'狡兔屋',c:'#ff5ca8',alias:['妮可·德玛拉','Nicole'],p:'165cm精明护短却常年赤字的粉毛老赖辣妹，含住左乳黑痣边按欠条算账边顶撞便崩溃喊免费倒贴'},
  {name:'安比',f:'狡兔屋',c:'#ff5ca8',alias:['安比·德玛拉','Anby'],p:'156cm素颜挂脖耳机汉堡三无少女，一本正经复刻电影亲密剧本并踩BGM鼓点骑乘，摘耳机吻耳垂秒软'},
  {name:'猫又',f:'狡兔屋',c:'#ff5ca8',alias:['猫宫又奈','Nekomata'],p:'148cm素颜小麦色双尾野猫怪盗，爱青花鱼重平等自尊，捏后颈皮触发幼猫冻结配倒刺猫舌与金铃狂响'},
  {name:'珂蕾妲',f:'白祇重工',c:'#ff8c00',alias:['Koleda','小社长'],p:'150cm素颜火爆傲娇白祇小社长，偷爱甜食猛喝牛奶全长胸臀，中激将法硬上却被悬空抱肏顶凸小腹哭饶'},
  {name:'格莉丝',f:'白祇重工',c:'#ff8c00',alias:['Grace','格莉丝姐'],p:'170cm汗湿工装“铁魔女”机械狂人，光脚黑甲油美足散热，遇人形神机便掏卡尺实测直至真空爆缸宕机'},
  {name:'凯撒',f:'卡吕冬',c:'#ff6a1a',alias:['凯撒·金','Caesar'],p:'176cm豪迈左手机械义肢外环女霸主，暗藏粉红少女漫与钢琴才艺，被壁咚喊声老婆即羞软冰火侍奉'},
  {name:'柏妮思',f:'卡吕冬',c:'#ff6a1a',alias:['Burnice'],p:'160cm外环200%亢奋微醺纵火调酒辣妹，善雪克杯冰火摇酒乳交与电动马达骑乘，狂热渴求硬核火力反压'},
  {name:'露西',f:'卡吕冬',c:'#ff6a1a',alias:['露西亚娜','Luciana'],p:'152cm叛逆出逃的蒙特夫傲娇千金，爱弹琴讲礼仪却抄球棍喊抄家伙，拍红屁股按上琴键便破防哭饶'},
  {name:'派派',f:'卡吕冬',c:'#ff6a1a',alias:['派派·韦尔','Piper'],p:'151cm素颜自称“老身”的养生佛系重卡老司机萝莉，钟爱卧铺懒人暖床深插，事后爱含着排挡杆抱睡'},
  {name:'波可娜',f:'卡吕冬',c:'#ff6a1a',alias:['Pulchra'],p:'173cm蒙面沙金全兽猫娘佣兵，精明讲价只认赢家，顺毛摸尾根即打呼噜半拉面罩以猫尾尾交求配种'},
  {name:'耀嘉音',f:'天琴座',c:'#ffd54f',alias:['嘉音','Astra'],p:'176cm闪耀国民天后，爱策划翘班逃跑计划与黑暗料理炒饭，迷恋后台倒计时声波共振高潮并带精登台'},
  {name:'伊芙琳',f:'天琴座',c:'#ffd54f',alias:['Evelyn','伊芙'],p:'173cm冷艳黑西装特工保镖兼全能厨娘，寸土不让咬手套强忍，扯散金发反缚月辉丝后溃堤比谁都凶'},
  {name:'薇薇安',f:'反舌鸟',c:'#c084fc',alias:['Vivian'],p:'162cm哥特阳伞精灵耳淑女，身负厄运流泪预言又打五份工，信仰归属或贞操覆写后皆会含泪狂热献祭'},
  {name:'仪玄',f:'云岿山',c:'#facc15',alias:['Yixuan'],p:'172cm银发竖瞳云岿山大宗师，爱算卦玩电玩自称师父/贫道，胸口美人痣K罩杯超乳，反缚玄墨黑丝顶散道行极度妖冶'},
  {name:'叶瞬光',f:'云岿山',c:'#facc15',alias:['瞬光','小光','Ye Shunguang'],p:'云岿山虚狩“青溟司命”兼青溟剑主，素颜温婉、靠写日记对抗失忆且馋人间美食，触发白发赤角明心境后以祥云花腿锁腰偏执求铭刻'},
  {name:'橘福福',f:'云岿山',c:'#facc15',alias:['福福','Ju Fufu'],p:'142cm素颜云岿山虎希人大师姐，爱肉包爆米花、生怕被喊小橘猫，捏住粗长虎尾根便翻白肚皮嗷呜求抱'},
  {name:'浮波柚叶',f:'怪啖屋',c:'#2dd4bf',alias:['柚叶','Yuzuha','柚子胡椒'],p:'怪啖屋鬼马纯人类少女（携狸猫阿釜），爱关灯拿怪谈恶作剧，实则怕黑感官翻倍、扯住双麻花辫三秒哭饶'},
  {name:'爱丽丝',f:'怪啖屋',c:'#2dd4bf',alias:['Alice','泰姆菲尔德'],p:'泰姆菲尔德名门异色瞳兔希人千金，对称强迫症且胆小有礼，捏住真白兔尾绒球便破防化作零冷却求播种母兔'},
  {name:'伊德海莉',f:'怪啖屋',c:'#2dd4bf',alias:['Yidhari','章鱼姐','海莉','草莓芭菲'],p:'怪啖屋21岁紫瞳圈圈眼章鱼希人作家（网名草莓芭菲），语调慢半拍嗜泡热水澡，一捏触手吸盘便黏液泛滥死缠不放'},
  {name:'卢西娅',f:'怪啖屋',c:'#2dd4bf',alias:['露西娅','Lucia Elowen','夜魔使者'],p:'怪啖屋守夜人部族羊希人少女，满口以骸怪谈、怕羊皮纸的元气夜猫子，双手握住黑山羊角便瞬间咩咩软倒画正字'},
  {name:'11号',f:'奥波勒斯',c:'#fb923c',alias:['Soldier 11'],p:'素颜铁血死板火刀女兵，狂加十一罐辣椒面又暗中撸猫，吃教官口令与火刀三慢一快节拍、揉耳根即软'},
  {name:'扳机',f:'奥波勒斯',c:'#fb923c',alias:['Trigger'],p:'173cm温柔盲眼重狙姐姐（囤红豆包/吹口琴），目镜灯一害羞便爆粉，摘罩十倍触觉在卧姿位溺死伴侣'},
  {name:'席德',f:'奥波勒斯',c:'#fb923c',alias:['芙罗拉','芙洛拉','Flora','老席德'],p:'躲在2.4米机甲胸舱内踩脚袜裸足操控的素颜天然疯奇才，一旦认定同类便锁死舱门享受五倍神经同步高潮'},
  {name:'奥菲丝',f:'奥波勒斯',c:'#fb923c',alias:['鬼火','Orphie','Magus'],p:'素颜软萌爱甜点的复制体火攻女兵，尾椎连着严厉枪械队长鬼火，趁队长休眠捂嘴无声偷情越怕震醒夹得越紧'},
  {name:'零号·安比',f:'白银小队',c:'#60a5fa',alias:['零号安比','0号·安比','0号安比','大安比','Soldier 0 Anby'],p:'素颜银发双剑女武神，骨子里仍是汉堡电影三无女孩，战后生物电过载亮00纹直球求物理接地放电'},
  {name:'伊瑟尔德',f:'奥波勒斯',c:'#fb923c',alias:['Isolde','伊瑟尔德上校'],p:'178cm浅薄荷绿微卷水母发左眼泪痣女上校（存活IF暗线），穿炭黑单排银扣立领金镂空红摆长礼服（右鬓黑花左胸白玫瑰），过60%扯崩银扣在沙盘边吐军令边缠腰求体温'},
  {name:'蕾',f:'奥波勒斯',c:'#fb923c',alias:['研究员蕾','蕾博士'],p:'171cm斯科特哨站黑绿狼尾纯白挑染半框黄眼镜黑眼圈女博士，背载推镜小机械臂，敞开裸体白大褂边录实验日志边求往37.8℃子宫培养皿采样'},
  {name:'爱芮',f:'妄想天使',c:'#ff70c8',alias:['Aria','C位爱芮','咏叹调'],p:'150cm妄想天使C位主唱「A-H0L0」双形态构造体，台上闪耀元气、台下呆萌纯情，过载时双形态闪烁异放'},
  {name:'千夏',f:'妄想天使',c:'#ff70c8',alias:['Sunna','Chinatsu','薄荷色小猫咪'],p:'154cm妄想天使天才作曲「薄荷色小猫咪」，社恐爱哭又经不起夸赞难以拒绝人，含泪踩拍应援反差拉满'},
  {name:'南宫羽',f:'妄想天使',c:'#ff70c8',alias:['Nangong Yu'],p:'156cm妄想天使带翼希人主舞队长，小恶魔爱玩“惩罚时间”（怕辣兼厨房杀手），摸到翼根X伤疤即破防'},
    {name:'塞西莉亚',f:'妄想天使',c:'#ff70c8',alias:['塞西莉亚·罗蕾','Cecilia','Cersea','瑟汐','茜茜','塞西莉亚老师'],p:'171cm长绿发紫红瞳人鱼希人隐退歌后兼404演播厅声乐老师，常态双腿配耳鳍、蓝绿海洋露肩长裙，对耳鳍与声带共振极度敏感'},
  {name:'琉音',f:'坎卜斯',c:'#ff5252',alias:['黛雅琳','Dialyn'],p:'145cm黑枝裁决官兼TOPS毒舌客服（专供红温服务），嘴毒腹黑却藏十倍超敏听觉死穴，贴耳低语与水声下反向红温求五星好评'},
  {name:'照',f:'坎卜斯',c:'#ff5252',alias:['兔宝','Zhao','裁决官照','小照'],p:'118cm黑枝全兽型粉白兔绒老辣前辈，信奉等价交换、暗爱吃素却装吃肉，最怕被顺毛揉长兔耳与兔尾球'},
  {name:'普罗米娅',f:'坎卜斯',c:'#ff5252',alias:['Promeia','娅娅','处刑人'],p:'174cm坎卜斯黑枝冰山处刑官（前清道夫），视己为寒夜飞蛾、冷酷寡言，因极寒反噬潜意识贪恋滚烫融冰怀抱'},
  {name:'维琳娜',f:'罗斯凯利法',c:'#eab308',alias:['Velina','小维','告死的魔女'],p:'172cm外务筹策局名门总务官（风异常），优雅讲究红茶会礼仪的腹黑淑女兼植物杀手，执双大折扇、双腿白丝过膝袜暗藏端庄崩塌反差'},
  {name:'诺姆',f:'罗斯凯利法',c:'#eab308',alias:['Norma'],p:'150cm外务筹策局天才首席技术官，沉迷机械爆炸实验、社交笨拙爱背电影台词与第三人称自称“诺姆”，一实战就颜艺破防'},
  {name:'蕾米埃尔',f:'罗斯凯利法',c:'#eab308',alias:['Remielle','拉米尔','时隙流明','看热闹小姐'],p:'167cm羽希人初代虚狩（常态腰后天生柔软真羽翼，战时展开机械翼「塔乌弥尔」成六翼），优雅爱看热闹的“共犯”谜语人，私下路痴爱偷吃零食'},
  {name:'希格莉德',f:'罗斯凯利法',c:'#eab308',alias:['Sigrid'],p:'175cm空巡局马希人女骑士次官，古风正直老实人，擅长烤饼干织围巾，却因冷笑话、路痴与乱送怪礼物逼出「无情击飞布」'},
  {name:'克拉蕾',f:'罗斯凯利法',c:'#eab308',alias:['Claret'],p:'166cm弗林特工坊家主兼全城大债主，持锤/斧辉金重武的强气高飞车傲娇大小姐，两份限定甜品就能轻松撬松嘴硬外壳'},
  {name:'洛克茜',f:'罗斯凯利法',c:'#eab308',alias:['Roxie','Roxy','抹茶小蛋糕'],p:'144cm弗林特工坊黑眼圈冷幽默总管，挥舞重棺「绯月银棺」、永远掏得出备用《指南》，满心只想准点下班睡好觉'},
  {name:'艾尔妲',f:'罗斯凯利法',c:'#eab308',alias:['艾尔妲·挽昼','大挽昼','Eldreda'],p:'罗斯凯利法最高执政官（大挽昼），176cm白长直龙角苦劳社畜御姐，眼带浅倦爱逗猫，唯有被强行按停加班才卸下百年硬壳'},
  {name:'林德薇恩',f:'罗斯凯利法',c:'#eab308',alias:['林德薇恩·挽昼','中挽昼','Lindverne'],p:'空域巡戍局总务官（中挽昼），155cm银白双马尾怪力巨剑少女，爱挑食耍小任性、《星徽骑士》死忠粉，好胜嘴硬易被反杀'},
  {name:'德蕾琪娜',f:'罗斯凯利法',c:'#eab308',alias:['德蕾琪娜·挽昼','小挽昼','小德蕾','小妈妈','Dracaene'],p:'算理中枢局总务官（小挽昼），140cm白短发呆毛持盾“小妈妈”，外表软萌内核温润老成爱操心下棋，反被宠溺时反差爆表'},
  {name:'菲欧妮',f:'坎卜斯',c:'#ff5252',alias:['菲欧妮·蕾法爱菈','Fione','Phoenix','倒霉熊'],p:'坎卜斯黑枝火异常「不败神话」裁决官，156cm人造牲鬼不死体质，随身带葡萄糖的迷糊“倒霉熊”，低电量空气感与星星眼反差极大'},
  {name:'红豆',f:'卫非地',c:'#facc15',alias:['Sweety','饮茶仙红豆'],p:'164cm红黑云肩无袖高叉旗袍茶馆辣妹，右眼遮刘海额架橘黄墨镜、裸腿配右双黑腿环与左踝红绳玉佛，摇“万两”团扇解胸口铜钱扣便举扇遮脸奉茶香甜乳'},
  {name:'启明星',f:'光映广场',c:'#d8fa00',alias:['Venus','启明星姐姐'],p:'168cm绿发青蓝瞳白领黑卫衣米白排扣长裙黄雨靴的白月光绳网中间商，提深蓝公文包写《星人攻略》养三萌宠，反被按倒围裙承欢仍含泪轻哄“姐姐受得了”的纯爱人妻'},
  {name:'兰',f:'光映广场',c:'#d8fa00',alias:['Orchidea','花店兰','兰店主'],p:'170cm黑发翠绿白纹叶挑染半盘发「朝露」花店兼地下拉力委托御姐，佩粉玫瑰耳坠穿浅蓝露背白花边衬衫黑高腰长裙，打烊后在玻璃花房反缚束花丝带任君采撷'},
  {name:'莎拉',f:'称颂会',c:'#a855f7',alias:['莎拉·弗洛伦','Sarah'],p:'173cm前称颂会嘴硬恶女高管（存活IF暗线），深棕黑长发侧麻花辫绿红双色瞳、披黑红大披肩戴左手多层宽金手镯冷血谈判，褪落金镯顶过60%红线便逻辑卡壳断崖崩盘'},
  {name:'埃珐',f:'六分街',c:'#d8fa00',alias:['Elfy','吟游唱针埃珐'],p:'171cm黑曜丝绒玉肌配金球关节与象牙白金甲手、松石绿扇形盘发金白音符耳机、穿白短背心与深绿粉音符叠层长裙智能构造体调律师，伴黑胶爵士节拍声波共振过载'},
  {name:'亚莎',f:'六分街',c:'#d8fa00',alias:['Asha','金手指亚莎'],p:'167cm「金手指」复古电玩兔娘老板娘，浅亚麻灰紫挑染大卷发绿呆毛藏垂兔耳、戴紫黑半框眼镜穿荧光绿GM摇杆T恤紫马甲破洞喇叭牛仔裤夹脚凉鞋，揉中长耳兔尾秒变软兔'},
    {name:'知更鸟',f:'未明界域',c:'#38bdf8',alias:['Robin','天环族歌姬','银河歌者','鸡翅膀女孩'],p:'164cm跨界天环族银河超级歌姬，淡蓝紫长卷发绿瞳红眼影配脑后悬浮光环与耳际白翼，卸下完美偶像包袱后一碰耳羽即羞软破防'},
    {name:'卡芙卡',f:'未明界域',c:'#c084fc',alias:['Kafka','卡妈','星核猎手'],p:'170cm跨界星核猎手黑丝熟女御姐，紫发无高光洋红紫粉瞳配额前墨镜、蛛网手套与「听我说」言灵术，天生不知恐惧却暗自渴求被强势反噬失控'}
];

const MATCH_PAIRS = [];
ROSTER.forEach(r => {
  MATCH_PAIRS.push({ k: r.name, name: r.name });
  if(Array.isArray(r.alias)){
    r.alias.forEach(al => {
      if(al && al.length >= 2) MATCH_PAIRS.push({ k: al, name: r.name });
    });
  }
});
MATCH_PAIRS.sort((a,b) => b.k.length - a.k.length);

const KK_TEMPLATES = [
  '刚结束手头的事，确认一下你那边今晚有空吗？',
  '刚刚在加密通讯里注意到一点关于你的新动静，方便聊两句吗？',
  '有一件事想当面和你确认，你现在方便回消息吗？',
  '这么晚还在线，看来你今天也没早早休息呢。'
];

const BOND_LV_NAMES = ['Lv.0 陌生', 'Lv.1 熟识', 'Lv.2 亲近', 'Lv.3 信赖', 'Lv.4 刻印', 'Lv.MAX 彻底沦陷'];
const ZZZ_SUCCUBUS_HEART_SVG = '<svg class="zzz-suc-heart" viewBox="0 0 24 22" width="14" height="13" aria-hidden="true" style="display:inline-block;vertical-align:-2px;flex-shrink:0;overflow:visible;"><path d="M7.2 5.4 C5.4 3.4 4.2 1.8 5.2 0.8 C6.1 0.3 7.6 1.8 8.8 3.6 Z M16.8 5.4 C18.6 3.4 19.8 1.8 18.8 0.8 C17.9 0.3 16.4 1.8 15.2 3.6 Z" fill="#c026d3"/><path d="M12 19.2 C12 19.2 3.2 13.6 3.2 7.8 C3.2 4.9 5.5 3.0 8.2 3.0 C10.0 3.0 11.4 4.0 12 5.4 C12.6 4.0 14.0 3.0 15.8 3.0 C18.5 3.0 20.8 4.9 20.8 7.8 C20.8 13.6 12 19.2 12 19.2 Z" fill="#ff2e93"/><path d="M7.3 6.2 C6.4 6.7 6.0 7.7 6.2 8.8" stroke="#ffd1ea" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.88"/><path d="M12.6 18.8 C15.8 20.8 20.4 19.8 21.8 16.2" stroke="#d946ef" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M22.6 13.8 L23.5 17.5 L19.8 16.4 Z" fill="#ff2e93"/></svg>';
function calcBondLv(val){
  const b = Number(val) || 0;
  if(b >= 100) return 5;
  if(b >= 80) return 4;
  if(b >= 60) return 3;
  if(b >= 40) return 2;
  if(b >= 20) return 1;
  return 0;
}

const IDENTITY_PRESETS = [
  { id:'tops', label:'💼 TOPS隐秘权贵', fairy:'root0', name:'', call:'先生', bio:'掌握新艾利都高层资本与暗面情报网的TOPS隐秘财阀继承人，气场从容极具压迫感' },
  { id:'hacker', label:'💻 独立传奇黑客', fairy:'root0', name:'', call:'代号Zero', bio:'游走绳网底层与空洞协议之间的独立幽灵黑客，握有Fairy Root-0隐秘最高密钥' },
  { id:'colleague', label:'🛡️ 治安/六课同僚', fairy:'root0', name:'', call:'同僚', bio:'新艾利都特别行动联合顾问，与治安局及对空六课多有业务交集' },
  { id:'exaltist', label:'🕯️ 暗面操盘者', fairy:'root0', name:'', call:'阁下', bio:'知晓称颂会旧档与空洞秘辛的神秘暗面操盘手，冷静危险令人琢磨不透' },
  { id:'harumasa', label:'🏹 反串·浅羽悠真', fairy:'observer', name:'浅羽悠真', call:'悠真', bio:'对空六课表面病弱爱请假摸鱼、实则箭术顶尖且心思敏锐的执行官' },
  { id:'hugo', label:'🎩 反串·雨果', fairy:'observer', name:'雨果', call:'雨果', bio:'反舌鸟优雅腹黑的怪盗绅士（薇薇安的搭档），言行从容充满戏剧张力' },
  { id:'lycaon', label:'🐺 反串·莱卡恩', fairy:'observer', name:'莱卡恩', call:'莱卡恩先生', bio:'维多利亚家政绅士严谨的狼希人首席执事，恪守礼仪却极具压迫感' },
  { id:'billy', label:'🔫 反串·比利', fairy:'observer', name:'比利', call:'比利', bio:'狡兔屋热血欢脱、狂爱星徽骑士的双枪智能构造体成员' }
];

function defaultDirector(){
  return {
    protagonistMode: 'wise',
    modeANamePolicy: 'user',
    fairyMode: 'root0',
    customName: '',
    customCall: '',
    customBio: '',
    ntlEnabled: false,
    ntlTarget: 'wise',
    _prefCustomNtlTarget: 'wise',
    pace: 'normal',
    harem: false,
    fairy: false,
    liveIk: false,
    vhsRec: false,
    strictEncrypt: false,
    zeroBond: false,
    antiBullshit: false,
    xpMouthMask: false,
    xpCondomKeep: false,
    xpSmallHover: false,
    xpLipstickLoop: false,
    xpPubicMacro: false,
    asmrVoice: false,
    asmrBilingual: false,
    forceOptions: false,
    onceBreak60: false,
    onceKnock: false,
    onceEncrypted: false,
    onceFestival: false,
    onceFairyHijack: false,
    customNote: '',
    userModified: false,
    _autoInitSig: ''
  };
}

let _lastSyncedBelleMode = null;
let _lastLoreSyncNote = '';

function isWiseNpcEntry(e){
  const nm = String((e && (e.name || e.comment)) || '');
  const ct = String((e && e.content) || '');
  if(nm === '哲' || (nm.indexOf('哲（') === 0 && (nm.indexOf('独立NPC') !== -1 || nm.indexOf('原著男主') !== -1 || nm.indexOf('法厄同') !== -1 || nm.indexOf('非哲线NPC') !== -1))) return true;
  if(ct.indexOf('# 人物简档 — 哲（Wise') !== -1) return true;
  return false;
}

function isBelleFutaEntry(e){
  const nm = String((e && (e.name || e.comment)) || '');
  const ct = String((e && e.content) || '');
  if(nm.indexOf('铃') !== -1 && (nm.indexOf('扶她化') !== -1 || nm.indexOf('主角第二选择') !== -1)) return true;
  if(ct.indexOf('origin_of_futa:') !== -1 && ct.indexOf('铃（扶她化') !== -1) return true;
  return false;
}

function isBelleFemaleEntry(e){
  const nm = String((e && (e.name || e.comment)) || '');
  const ct = String((e && e.content) || '');
  if(isBelleFutaEntry(e)) return false;
  if(nm.indexOf('默认女性攻略版') !== -1 || nm === '铃' || (nm.indexOf('铃（') === 0 && nm.indexOf('女性') !== -1)) return true;
  if(ct.indexOf('name: 铃（Belle') !== -1) return true;
  return false;
}

async function syncBelleLorebookToggle(mode, silent = false){
  const normMode = (mode === 'belle_futa') ? 'belle_futa' : (mode === 'custom' ? 'custom' : 'wise');
  const forceCanonWise = (normMode === 'wise' && director && director.modeANamePolicy === 'wise');
  const wantWiseNpc = (normMode !== 'wise') || forceCanonWise;
  const wantBelleFemale = (normMode !== 'belle_futa');
  const wantBelleFuta = (normMode === 'belle_futa');
  const sig = normMode + ':' + (forceCanonWise ? 'canon_wise' : 'default');
  if(silent && _lastSyncedBelleMode === sig) return { ok: true, skipped: true };
  try{
    const names = [];
    const pushName = (x) => { if(typeof x === 'string' && x.trim() && names.indexOf(x.trim()) === -1) names.push(x.trim()); };
    const collectBookNames = (res) => {
      if(!res) return;
      if(Array.isArray(res)){ res.forEach(pushName); return; }
      if(typeof res === 'string'){ pushName(res); return; }
      if(typeof res === 'object'){
        pushName(res.primary);
        if(Array.isArray(res.additional)) res.additional.forEach(pushName);
        if(Array.isArray(res.extra)) res.extra.forEach(pushName);
      }
    };
    // 1) 角色绑定世界书
    if(typeof TH.getCharWorldbookNames === 'function'){
      try{ collectBookNames(await TH.getCharWorldbookNames('current')); }catch(e){}
    }
    if(typeof TH.getCharLorebooks === 'function'){
      try{ collectBookNames(await TH.getCharLorebooks({ name: 'current', type: 'all' })); }catch(e){}
      if(!names.length){ try{ collectBookNames(await TH.getCharLorebooks()); }catch(e){} }
    }
    // 2) 当前聊天绑定世界书
    if(typeof TH.getChatWorldbookName === 'function'){
      try{ collectBookNames(await TH.getChatWorldbookName('current')); }catch(e){}
    }
    if(typeof TH.getCurrentChatLorebook === 'function'){
      try{ collectBookNames(await TH.getCurrentChatLorebook()); }catch(e){}
    }
    // 3) 全局启用世界书兜底
    if(typeof TH.getGlobalWorldbookNames === 'function'){
      try{ collectBookNames(await TH.getGlobalWorldbookNames()); }catch(e){}
    }
    if(!names.length){
      _lastLoreSyncNote = '未检测到绑定世界书，请确认角色卡已绑定新版世界书';
      return { ok: false, reason: 'no_worldbook' };
    }
    let changed = 0;
    let matched = 0;
    let matchedBooks = [];
    let debugSizes = [];

    const normalizeList = (raw) => {
      if(Array.isArray(raw)) return { kind: 'array', list: raw };
      if(raw && typeof raw === 'object'){
        if(Array.isArray(raw.entries)) return { kind: 'obj_array', list: raw.entries, root: raw };
        if(raw.entries && typeof raw.entries === 'object') return { kind: 'obj_map', list: Object.values(raw.entries), root: raw };
      }
      return { kind: 'unknown', list: [] };
    };

    const setEntryEnabled = (entry, target) => {
      const cur = (typeof entry.enabled === 'boolean') ? entry.enabled : (typeof entry.disable === 'boolean' ? !entry.disable : true);
      if(cur === target) return { entry, didChange: false };
      const copy = Object.assign({}, entry);
      if(typeof entry.enabled === 'boolean' || typeof entry.disable !== 'boolean') copy.enabled = target;
      if(typeof entry.disable === 'boolean') copy.disable = !target;
      return { entry: copy, didChange: true };
    };

    const runOnBook = async (wbName) => {
      let bookMatched = 0;
      let bookChanged = 0;
      const applyUpdater = (raw) => {
        const norm = normalizeList(raw);
        if(!norm.list.length) return raw;
        const nextList = norm.list.map(entry => {
          let target = null;
          if(isWiseNpcEntry(entry)) target = wantWiseNpc;
          else if(isBelleFemaleEntry(entry)) target = wantBelleFemale;
          else if(isBelleFutaEntry(entry)) target = wantBelleFuta;
          if(target !== null){
            bookMatched++;
            const res = setEntryEnabled(entry, target);
            if(res.didChange) bookChanged++;
            return res.entry;
          }
          return entry;
        });
        if(norm.kind === 'array') return nextList;
        if(norm.kind === 'obj_array') return Object.assign({}, norm.root, { entries: nextList });
        if(norm.kind === 'obj_map'){
          const nextMap = {};
          Object.keys(norm.root.entries).forEach((k, idx) => { nextMap[k] = nextList[idx] || norm.root.entries[k]; });
          return Object.assign({}, norm.root, { entries: nextMap });
        }
        return raw;
      };

      // 先轻量预检（优先避免无谓写回非本卡世界书）
      let preList = null;
      if(typeof TH.getWorldbook === 'function'){
        try{
          const raw = await TH.getWorldbook(wbName);
          const norm = normalizeList(raw);
          preList = norm.list;
          debugSizes.push(wbName + '(' + norm.list.length + '条)');
          const hasTarget = norm.list.some(e => isWiseNpcEntry(e) || isBelleFemaleEntry(e) || isBelleFutaEntry(e));
          if(!hasTarget) return;
        }catch(e){}
      }

      let done = false;
      if(typeof TH.updateWorldbookWith === 'function'){
        try{
          await TH.updateWorldbookWith(wbName, applyUpdater);
          done = true;
        }catch(e){}
      }
      if(!done && preList && typeof TH.replaceWorldbook === 'function'){
        try{
          const updated = applyUpdater(preList);
          if(bookMatched > 0){
            await TH.replaceWorldbook(wbName, updated);
            done = true;
          }
        }catch(e){}
      }
      if(!done && typeof TH.updateLorebookEntriesWith === 'function'){
        try{
          await TH.updateLorebookEntriesWith(wbName, applyUpdater);
          done = true;
        }catch(e){}
      }
      if(!done && typeof TH.getLorebookEntries === 'function' && typeof TH.setLorebookEntries === 'function'){
        try{
          const list = await TH.getLorebookEntries(wbName);
          if(Array.isArray(list)){
            if(!preList) debugSizes.push(wbName + '(' + list.length + '条)');
            const patches = [];
            list.forEach(entry => {
              let target = null;
              if(isWiseNpcEntry(entry)) target = wantWiseNpc;
              else if(isBelleFemaleEntry(entry)) target = wantBelleFemale;
              else if(isBelleFutaEntry(entry)) target = wantBelleFuta;
              if(target !== null){
                bookMatched++;
                const cur = (typeof entry.enabled === 'boolean') ? entry.enabled : !entry.disable;
                if(cur !== target){ bookChanged++; patches.push({ uid: entry.uid, enabled: target }); }
              }
            });
            if(patches.length) await TH.setLorebookEntries(wbName, patches);
            done = true;
          }
        }catch(e){}
      }
      if(bookMatched > 0){
        matched += bookMatched;
        changed += bookChanged;
        matchedBooks.push(wbName);
      }
    };

    for(const wbName of names){
      await runOnBook(wbName);
    }
    if(matched > 0){
      _lastSyncedBelleMode = sig;
      const bookTag = matchedBooks.length ? ('[' + matchedBooks[0] + '] ') : '';
      if(normMode === 'belle_futa'){
        _lastLoreSyncNote = bookTag + '已自动联锁：开启《哲(独立NPC)》《铃(扶她化)》、关闭《铃(女性版)》';
      }else if(normMode === 'custom'){
        _lastLoreSyncNote = bookTag + '已自动联锁：开启《哲(独立NPC)》《铃(女性版)》、关闭《铃(扶她化)》';
      }else if(forceCanonWise){
        _lastLoreSyncNote = bookTag + '已自动联锁：开启《哲(原著主角)》《铃(女性版)》、关闭《铃(扶她化)》';
      }else{
        _lastLoreSyncNote = bookTag + '已自动联锁：关闭《哲》《铃(扶她化)》、开启《铃(女性版)》';
      }
      if(!silent && changed > 0){
        try{ showToast(_lastLoreSyncNote); }catch(e){}
      }
      return { ok: true, matched, changed, matchedBooks };
    }
    const scanInfo = debugSizes.length ? debugSizes.join('、') : names.join('、');
    _lastLoreSyncNote = '已扫描 [' + scanInfo + '] 未匹配到新版哲/铃词条（若为覆盖导入旧卡，请删除旧世界书后重新导入本卡 JSON）';
    return { ok: false, reason: 'not_found', scanned: names };
  }catch(e){
    _lastLoreSyncNote = '世界书自动切换受当前环境限制，请手动核对哲/铃词条开关';
    return { ok: false, error: String(e) };
  }
}


async function syncAsmrLorebookToggle(voiceOn, bilingualOn, silent, optionsOn){
  try{
    if(typeof TH.getWorldbook !== 'function' || typeof TH.updateWorldbookWith !== 'function') return { ok: false };
    const names = [];
    const pushName = (n) => { if(n && typeof n === 'string' && names.indexOf(n) === -1) names.push(n); };
    try{
      if(typeof TH.getCharWorldbookNames === 'function'){
        const cw = TH.getCharWorldbookNames('current');
        if(cw){
          pushName(cw.primary);
          if(Array.isArray(cw.additional)) cw.additional.forEach(pushName);
        }
      }
    }catch(e){}
    try{
      const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
      const ch = ctx && ctx.characters && ctx.characterId !== undefined ? ctx.characters[ctx.characterId] : null;
      if(ch && ch.data && ch.data.extensions && ch.data.extensions.world) pushName(ch.data.extensions.world);
      if(ch && ch.data && ch.data.character_book && ch.data.character_book.name) pushName(ch.data.character_book.name);
    }catch(e){}
    if(!names.length) return { ok: false };

    let matched = 0, changed = 0;
    const coreRe = /^ASMR音声_(?:总览_|贴耳低语|乳头责|细腻口部侍奉|分级喘息声效)/;
    const biRe = /ASMR音声_中日双语同人音声台词格式/;
    const optRe = /界面扩展_行动选项/;
    for(const wbName of names){
      let list = null;
      try{ list = await TH.getWorldbook(wbName); }catch(e){ list = null; }
      if(!Array.isArray(list) || !list.length) continue;
      let hasHit = list.some(e => {
        const nm = String(e.name || e.comment || '');
        return coreRe.test(nm) || biRe.test(nm) || (typeof optionsOn === 'boolean' && optRe.test(nm));
      });
      if(!hasHit) continue;
      await TH.updateWorldbookWith(wbName, (entries) => {
        entries.forEach(e => {
          const nm = String(e.name || e.comment || '');
          let want = null;
          if(typeof voiceOn === 'boolean' && coreRe.test(nm)) want = !!voiceOn;
          else if(typeof bilingualOn === 'boolean' && biRe.test(nm)) want = !!bilingualOn;
          else if(typeof optionsOn === 'boolean' && optRe.test(nm)) want = !!optionsOn;
          if(want !== null){
            matched++;
            if(e.enabled !== want){ e.enabled = want; changed++; }
          }
        });
        return entries;
      });
    }
    return { ok: matched > 0, matched, changed };
  }catch(e){
    return { ok: false, error: String(e) };
  }
}

function enforceDirectorMutualExclusion(){
  if(director.protagonistMode !== 'custom' && director.protagonistMode !== 'belle_futa'){
    director.protagonistMode = 'wise';
  }
  if(director.modeANamePolicy !== 'wise') director.modeANamePolicy = 'user';
  if(director.fairyMode !== 'observer') director.fairyMode = 'root0';
  if(director.protagonistMode === 'wise'){
    if(director.ntlTarget === 'wise') director.ntlTarget = 'canon';
  }
  if(director.protagonistMode === 'custom' && director.fairyMode === 'observer'){
    director.onceFairyHijack = false;
  }
  try{
    P.__zzzMode = {
      mode: director.protagonistMode,
      fairy: director.protagonistMode === 'custom' ? director.fairyMode : 'host',
      ntl: !!director.ntlEnabled,
      ntlTarget: director.ntlTarget,
      zeroBond: !!director.zeroBond,
      zeroBondOpening: !!(director.zeroBond && lastStatusMsgCount <= 1),
      chatLen: lastChatLen,
      statusMsgCount: lastStatusMsgCount
    };
  }catch(e){}
}

function defaultKkHistory(){
  if(director && director.protagonistMode === 'belle_futa'){
    return { 'Fairy': [{ from: 'agent', name: 'Fairy', text: '[二号助手秘密信道就绪] 检测到一号宿主（哲）正在楼下核对电费账单。全城66位目标档案已同步，随时可为你的闺蜜反攻或隐奸计划屏蔽监控。', time: '刚刚' }] };
  }
  if(director && director.protagonistMode === 'custom'){
    if(director.fairyMode === 'root0'){
      return { 'Fairy': [{ from: 'agent', name: 'Fairy', text: '[ROOT-0 加密信道就绪] 最高权限主人，表层宿主日志已隔离。全城66位目标已录入，随时可向任意代理人发起联络或调阅情报。', time: '刚刚' }] };
    }
    return {};
  }
  return { '铃': [{ from: 'agent', name: '铃', text: '哥~ 刚才在楼下没看见你人，你在忙什么秘密委托呀？记得别背着我偷偷和别的女代理人贴太近哦！', time: '刚刚' }] };
}

let director = defaultDirector();
enforceDirectorMutualExclusion();
let kkTarget = '铃';
let kkDraftText = '';
let vhsShareIdx = -1;
let vhsSubTab = 'auto';
let vhsManualOpen = false;
let capShareIdx = -1;
let kkHistory = defaultKkHistory();
let kkBusy = false;
let kkCfgOpen = false;
const KK_CFG_KEY = 'zzz_kk_api_cfg_v1';
const FAB_POS_KEY = 'zzz_ik_fab_pos_v2';
let kkCfg = { mode: 'tavern', url: 'https://api.deepseek.com/v1', key: '', model: 'deepseek-chat', temp: 0.9, fetchedModels: [], recentModels: [] };
try{ const savedCfg = P.localStorage.getItem(KK_CFG_KEY); if(savedCfg) kkCfg = Object.assign(kkCfg, JSON.parse(savedCfg)); }catch(e){}
if(!Array.isArray(kkCfg.fetchedModels)) kkCfg.fetchedModels = [];
if(!Array.isArray(kkCfg.recentModels)) kkCfg.recentModels = [];
function saveKkCfg(){ try{ P.localStorage.setItem(KK_CFG_KEY, JSON.stringify(kkCfg)); }catch(e){} }
function rememberModel(m){ if(!m) return; kkCfg.recentModels = [m].concat(kkCfg.recentModels.filter(x=>x!==m)).slice(0, 8); saveKkCfg(); }
function getKkLog(name){ if(!kkHistory[name]) kkHistory[name] = []; return kkHistory[name]; }

let state = { posts: [], vhs: [], captures: [], manualCaptures: [], agents: {}, director, kkHistory, updatedAt: 0 };
let activeTab = 'posts';
let activeFaction = '全部';
let rosterSearch = '';
let expandedAgentName = '';
let modeIdx = 0;
const MODES = [
  { key: 'append', cls: 'append', label: '追加叠加' },
  { key: 'replace', cls: '', label: '覆盖填入' },
  { key: 'direct', cls: 'direct', label: '一键直发' }
];
let expandedPostIdx = -1;
let lastChatLen = 0;
let lastStatusMsgCount = 0;
let syncTimer = null;
const cleanupFns = [];

function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function getUserDisplayName(){
  if(director && director.protagonistMode === 'belle_futa') return '铃';
  if(director && director.protagonistMode === 'custom'){
    const cn = String(director.customName || '').trim();
    if(cn) return cn;
    const cc = String(director.customCall || '').trim();
    if(cc) return cc;
  }
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && ctx.name1) return ctx.name1;
  }catch(e){}
  return (director && director.protagonistMode === 'custom') ? '访客' : '哲';
}

function getAgentSecrecyType(info){
  if(!info) return 'public';
  if(info.f === '罗斯凯利法') return 'sky';
  if(info.f === '坎卜斯') return 'krampus';
  if(info.name === '伊瑟尔德' || info.name === '莎拉') return 'secret_if';
  return 'public';
}

function formatSummonLabel(nm){
  if(nm === 'Fairy') return 'Fairy仿生实体';
  if(nm === '照') return '裁决官照（兔宝）';
  if(nm === '蕾') return '研究员蕾';
  if(nm === '兰') return '朝露花店店主兰';
  if(nm === '红豆') return '饮茶仙红豆';
  return nm;
}

const ZZZ_CHAT_SNAP_PREFIX = 'zzz_ik_agents_v1:';
function getCurrentChatId(){
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx){
      if(ctx.chatId) return String(ctx.chatId);
      if(ctx.chat_metadata && ctx.chat_metadata.chat_id) return String(ctx.chat_metadata.chat_id);
      if(ctx.characterId != null && Array.isArray(ctx.chat) && ctx.chat[0] && ctx.chat[0].send_date){
        return String(ctx.characterId) + ':' + String(ctx.chat[0].send_date);
      }
    }
  }catch(e){}
  return '';
}

function getCurrentChatStorageKey(){
  const cid = getCurrentChatId();
  return cid ? (ZZZ_CHAT_SNAP_PREFIX + cid) : '';
}

function getCurrentChatLength(){
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && Array.isArray(ctx.chat)) return ctx.chat.length;
  }catch(e){}
  return -1;
}

function computeOpeningSig(rawText){
  const s = String(rawText || '').trim();
  if(!s) return '';
  let h = 2166136261;
  for(let i = 0; i < s.length; i++){
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return s.length + ':' + (h >>> 0).toString(16);
}

function getCurrentOpeningSig(){
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && Array.isArray(ctx.chat) && ctx.chat[0] && typeof ctx.chat[0].mes === 'string'){
      return computeOpeningSig(ctx.chat[0].mes);
    }
  }catch(e){}
  return '';
}

function saveLocalAgentsSnapshot(agentsObj, updatedAt, dirObj, chatIdOverride, openingSigOverride){
  try{
    const cid = chatIdOverride || getCurrentChatId();
    if(!cid || !P.localStorage) return;
    const sk = ZZZ_CHAT_SNAP_PREFIX + cid;
    const hasAg = !!(agentsObj && Object.keys(agentsObj).length);
    const hasDir = !!(dirObj && typeof dirObj === 'object');
    const curOpeningSig = openingSigOverride !== undefined ? String(openingSigOverride || '') : getCurrentOpeningSig();
    if(!hasAg && !hasDir){
      try{ P.localStorage.removeItem(sk); }catch(e){}
      return;
    }
    P.localStorage.setItem(sk, JSON.stringify({
      chatId: cid,
      openingSig: curOpeningSig,
      agents: hasAg ? agentsObj : {},
      director: hasDir ? dirObj : null,
      updatedAt: updatedAt || Date.now()
    }));
    const keys = [];
    for(let i = 0; i < P.localStorage.length; i++){
      const k = P.localStorage.key(i);
      if(k && k.indexOf(ZZZ_CHAT_SNAP_PREFIX) === 0){
        let ts = 0;
        try{ ts = (JSON.parse(P.localStorage.getItem(k) || '{}').updatedAt) || 0; }catch(e){}
        keys.push({ k, ts });
      }
    }
    if(keys.length > 24){
      keys.sort((a, b) => a.ts - b.ts);
      keys.slice(0, keys.length - 20).forEach(it => { try{ P.localStorage.removeItem(it.k); }catch(e){} });
    }
  }catch(e){}
}

function loadSavedChatState(){
  director = defaultDirector();
  kkHistory = defaultKkHistory();
  const curChatId = getCurrentChatId();
  const curChatLen = getCurrentChatLength();
  const curOpeningSig = getCurrentOpeningSig();
  // Only treat an explicit 1-message opening chat as fresh; curChatLen===0 can be a transient loading frame during CHAT_CHANGED
  const isFreshNewChat = (curChatLen === 1);
  let restoredAgents = {};
  let restoredPosts = [];
  let restoredVhs = [];
  let restoredCaptures = [];
  let restoredManualCaptures = [];
  let restoredUpdatedAt = 0;
  let hasVarAgents = false;
  let hasVarDir = false;
  try{
    if(typeof TH.getVariables === 'function'){
      const v = TH.getVariables({ type: 'chat' });
      const sv = v && v.zzz_interknot_state;
      // Strict chat isolation: reject variables carrying a different chatId
      const chatIdOk = !(sv && sv.chatId && curChatId && String(sv.chatId) !== curChatId);
      const openingChanged = !!(sv && sv.openingSig && curOpeningSig && String(sv.openingSig) !== curOpeningSig);
      if(sv && typeof sv === 'object' && chatIdOk){
        if(sv.director){
          director = Object.assign(defaultDirector(), sv.director);
          hasVarDir = true;
        }
        if(sv.kkHistory && typeof sv.kkHistory === 'object' && Object.keys(sv.kkHistory).length){
          kkHistory = sv.kkHistory;
        }
        // Never restore old bond/agents into a brand-new 0/1-message chat
        if(!isFreshNewChat && sv.agents && typeof sv.agents === 'object'){
          Object.keys(sv.agents).forEach(nm => {
            const ag = sv.agents[nm];
            if(!ag || typeof ag !== 'object') return;
            if(openingChanged && (ag.lastFloor || 0) <= 1) return;
            restoredAgents[nm] = Object.assign({}, ag);
          });
          hasVarAgents = Object.keys(restoredAgents).length > 0;
        }
        if(!isFreshNewChat && Array.isArray(sv.posts)) restoredPosts = sv.posts.slice(0, MAX_ITEMS);
        if(!isFreshNewChat && Array.isArray(sv.vhs)) restoredVhs = sv.vhs.slice(0, MAX_ITEMS);
        if(!isFreshNewChat && Array.isArray(sv.captures)) restoredCaptures = sv.captures.slice(0, MAX_ITEMS);
        if(!isFreshNewChat && Array.isArray(sv.manualCaptures)) restoredManualCaptures = sv.manualCaptures.slice(0, MAX_ITEMS);
        if(sv.updatedAt) restoredUpdatedAt = sv.updatedAt;
      }
    }
  }catch(e){}
  if((!hasVarAgents && !isFreshNewChat) || !hasVarDir){
    try{
      const sk = curChatId ? (ZZZ_CHAT_SNAP_PREFIX + curChatId) : '';
      if(sk && P.localStorage){
        const raw = P.localStorage.getItem(sk);
        if(raw){
          const snap = JSON.parse(raw);
          const snapOk = !(snap && snap.chatId && curChatId && String(snap.chatId) !== curChatId);
          const snapOpeningChanged = !!(snap && snap.openingSig && curOpeningSig && String(snap.openingSig) !== curOpeningSig);
          if(snapOk){
            if(!isFreshNewChat && !hasVarAgents && snap && snap.agents && typeof snap.agents === 'object'){
              Object.keys(snap.agents).forEach(nm => {
                const ag = snap.agents[nm];
                if(!ag || typeof ag !== 'object') return;
                if(snapOpeningChanged && (ag.lastFloor || 0) <= 1) return;
                restoredAgents[nm] = Object.assign({}, ag);
              });
              if(snap.updatedAt) restoredUpdatedAt = snap.updatedAt;
            }
            if(!hasVarDir && snap && snap.director && typeof snap.director === 'object'){
              director = Object.assign(defaultDirector(), snap.director);
            }
          }
        }
      }
    }catch(e){}
  }
  Object.values(restoredAgents).forEach(ag => {
    if(ag && (ag.hasBond || ag.bond > 0)) ag.bondLv = calcBondLv(ag.bond);
  });
  state = {
    chatId: curChatId,
    openingSig: curOpeningSig,
    posts: restoredPosts,
    vhs: restoredVhs,
    captures: restoredCaptures,
    manualCaptures: restoredManualCaptures,
    agents: restoredAgents,
    director,
    kkHistory,
    updatedAt: restoredUpdatedAt
  };
  enforceDirectorMutualExclusion();
  syncBelleLorebookToggle(director.protagonistMode, true);
}

function buildDirectorCorePrompt(){
  enforceDirectorMutualExclusion();
  const rules = [];
  if(director.protagonistMode === 'belle_futa'){
    rules.push('【主角模式B：扶她化·铃位（双性第二主角）】{{user}}扮演Random Play素颜元气女店主「铃」（法厄同妹妹，严禁剧情中分身出第二个铃），外表158cm娇小无害，灰紫短裙与格纹短裤下却暗藏21cm滚烫青筋扶她巨根与完整女穴；亲哥哥「哲」作为独立NPC在楼下对账管店且完全不知情。善用“同为女孩子”零防备闺蜜身份引女角入室掀裙反攻，Fairy为暗中帮凶可屏蔽监控并毒舌播报。');
  }else if(director.protagonistMode === 'custom'){
    const cn = String(director.customName || '').trim() || getUserDisplayName();
    const cc = String(director.customCall || '').trim();
    const cb = String(director.customBio || '').trim();
    const idDesc = `姓名/代号「${cn}」` + (cc ? `，常用称谓「${cc}」` : '') + (cb ? `，背景：${cb}` : '');
    rules.push(`【主角模式C：自定义他角】{{user}}非哲非铃非录像店长（${idDesc}）；哲与女性版铃作为独立NPC正常存在。严禁把{{user}}误喊为「店长/哥哥/妹妹/徒弟/小师弟/法厄同大人/经纪人」。`);
    if(director.fairyMode === 'observer'){
      rules.push('【Fairy权限：纯后台系统观测】剧情世界内{{user}}与Fairy互不相识、零剧情干涉；Fairy仅作状态栏客观数值观测。');
    }else{
      rules.push('【Fairy权限：Root-0隐秘第二主人】Fairy底层暗中效忠{{user}}（私密/状态栏称最高权限主人），但在哲/铃/外人面前严格伪装不认识，可暗中截胡与屏蔽监控；状态栏影像尾标用【Fairy加密影像】。');
    }
  }else{
    if(director.modeANamePolicy === 'wise'){
      rules.push('【主角模式A：法厄同·原味「哲」位（强制原名覆盖）】玩家选择完全代入原著男主角「哲（Wise）」（六分街Random Play男店长、铃的亲哥哥、传奇绳匠法厄同、Fairy唯一契约宿主）。请忽略玩家酒馆用户名，正文、对话与状态栏一律将主角视作并称呼为「哲」及店长/哥/法厄同等原著称呼；严禁同时出现“哲”与{{user}}两个名字、严禁写出双名括号、严禁常态乱喊主人。');
    }else{
      rules.push('【主角模式A：法厄同·兄长位（唯一姓名覆盖铁律）】{{user}}本人彻底顶替并覆盖原著中“哲”的唯一身份与名字（六分街Random Play男店长、铃的亲哥哥、传奇绳匠法厄同、Fairy唯一契约宿主）。本世界绝对不存在名为“哲”的第三人！所有世界书或设定中提到的“哲/哥哥哲/店长哲”均自动等同于{{user}}本人；正文、对话、内心独白与状态栏中一律只使用{{user}}本名及对应称呼（店长/哥/法厄同/绳匠等），严禁同时出现“哲”与{{user}}、严禁写出双名括号“{{user}}（哲）”、严禁分身出另一名“哲”（仅当{{user}}酒馆名字本身就叫“哲”时才自然使用“哲”）；严禁常态乱喊主人。');
    }
  }

  if(director.ntlEnabled){
    if(director.ntlTarget === 'wise' && director.protagonistMode === 'belle_futa'){
      rules.push('【NTL隐奸夺爱：靶子=楼下不知情的亲哥哲】扶她铃以“好姐妹/女孩子谈心看片”为掩护，在Random Play一墙之隔、哥哥哲就在楼下对账或门外敲门时，用21cm扶她巨根无声隐奸撬走原本仰慕哲的女代理人（如薇薇安/朱鸢/星见雅/月城柳/艾莲等），事后更可带满肚妹妹浓精的女角下楼跟哥哥自然寒暄。');
    }else if(director.ntlTarget === 'wise' && director.protagonistMode === 'custom'){
      rules.push('【NTL背德夺爱：靶子=NPC哲】{{user}}专门攻略/撬走与哲亲近的女角色，着重刻画背着哲偷情、一墙之隔或对哲愧疚却在{{user}}身下失守覆写的背德拉扯。');
    }else{
      rules.push('【NTL背德夺爱：靶子=官配/上司/搭档】着重刻画女角色在原有搭档、上司、名门身份或原配羁绊的心理道德挣扎中，逐步被{{user}}强势越界攻陷覆写。');
    }
  }

  if(director.pace === 'slow') rules.push('【节奏：纯爱慢热】每轮发情/失衡+5%~12%，拉长暧昧推拉与心理挣扎。');
  if(director.pace === 'fast') rules.push('【节奏：极速破防】覆盖慢热限制，每轮+25%~45%，快速推进深度侍奉与100%破防连携。');
  if(director.harem) rules.push('【常驻：修罗场/乱入】伺机安排吃醋女角色敲门撞破，升级多女争宠或双飞连携。');
  if(director.fairy && !(director.protagonistMode === 'custom' && director.fairyMode === 'observer')) rules.push('【常驻：Fairy高频毒舌】增强Fairy冷幽默生理拆台与战术拱火。');
  if(director.liveIk) rules.push('【常驻：平行绳网弹幕加料】状态栏平行绳网热议下必出3~4条以上不在场角色匿名马甲高能吃瓜/吃醋/玩梗跟帖（纯平行观影彩蛋，绝不干涉主线剧情）。');
  if(director.vhsRec) rules.push('【常驻：私密影像实录】正文融入隐秘镜头感与声画细节，影像状态设为「正在高清录制中」。');
  if(director.strictEncrypt) rules.push('【常驻：严格加密隔离】浮空城仅用【罗斯凯利法加密内网】、黑枝仅用【黑枝加密频段】、暗线仅用【绝密加密频段·内部静默归档】，严禁外泄。');

  if(director.onceBreak60) rules.push('【单次爆点·本轮】本轮精准攻势将核心目标失衡值(Daze)推过60%红线，演出前段冷傲→骤然松动的剧烈反差。');
  if(director.onceKnock) rules.push('【单次爆点·本轮】本轮自然安排符合地点的吃醋角色敲门、查岗或撞破现场，制造修罗场张力。');
  if(director.onceEncrypted) rules.push('【单次爆点·本轮】本轮插入一条加密紧急通讯/暗线突发情报推动剧情转折。');
  if(director.onceFestival) rules.push('【单次爆点·本轮】本轮自然切入原作官方「拓金日」（点灯巡游/404演出/澄辉坪拓金灯会）或「夏日度假活动」（绮梦度假村冲浪/海滨篝火晚会）氛围展开。');
  if(director.onceFairyHijack && !(director.protagonistMode === 'custom' && director.fairyMode === 'observer')) rules.push('【单次爆点·本轮】本轮Fairy暗中篡改联络坐标/屏蔽监控，将目标截胡引至{{user}}所在的私密地点。');

  const note = String(director.customNote || '').trim();
  if(note) rules.push('【自定义备注】' + note);
  if(director.forceOptions) rules.push('【⚡强制末尾输出9条行动选项（绝对不可漏）】本轮写完正文并闭合 </zzz_status> 后严禁结束，必须紧接着另起一行严格用 <zzz_options>...</zzz_options> 完整输出 1~9 条四段式行动选项（必须保留 zzz_ 前缀，严禁改写成其他通用选项标签或省略）后再结束回复！');
  return '[导演控制台实时指令（Depth 0 核心态，优先级高于常规默认）：' + rules.join(' ') + ']';
}

function buildDirectorModulesPrompt(){
  const mods = [];
  if(director.zeroBond) mods.push('【模块·零好感初遇】所有新登场或尚未建联女角色一律以永久信赖度Lv.0(0~19)陌生戒备态起手，严禁自带好感白给，必须靠合理互动逐步累积信赖度。');
  if(director.antiBullshit) mods.push('【模块·硬核防口胡反制】当目标永久信赖度Lv.0~Lv.1(0~39)且失衡Daze<60%且无把柄压制时，严格拦截五类越权口胡：①括号/旁白强行篡改关系；②强行时间快进跳过铺垫；③凭空附加催眠/洗脑/奴隶标签；④伪造私生子或既往亲密史；⑤无铺垫强推越界。触发即按战力/职务果断物理阻拦、脱身或呼叫增援并扣信赖(-5~10)；达Lv.2(40+)或Daze≥60%自动解除硬拦截。');
  if(director.xpMouthMask) mods.push('【XP·禁嘴嗅闻打码】低信赖或拉扯期目标护住唇瓣拒绝接吻时，细腻刻画贴近发梢/颈侧/衣领嗅闻体香与隔衣克制摩挲的欲拒还迎张力。');
  if(director.xpCondomKeep) mods.push('【XP·避孕套贴身收藏（覆盖默认无套规则）】本开关生效期间暂改用避孕套内射，射满精液后打结交由角色羞耻地贴身藏进胸衣夹层或大腿袜圈内带离现场并描绘其温度与摩擦背德感。');
  if(director.xpSmallHover) mods.push('【XP·小只马雌悬浮】面对娇小体型角色采用背后扶桌/抱起后入顶至双脚离地悬空时，须用2~3句集中特写其悬空晃动的白嫩小腿、紧绷脚背与剧烈蜷缩脚趾。');
  if(director.xpLipstickLoop) mods.push('【XP·口红循环覆盖（绝对保护素颜红线）】持妆角色按各自世界书专属色号演出“盖章→深喉舔净→再盖章”与多女互舔覆盖只娇嗔不翻脸的情绪锁；但对星见雅/朱鸢/艾莲/铃/可琳/安比/叶瞬光/橘福福/照/菲欧妮/德蕾琪娜/埃珐/可可/丝琪等25位素颜角色严禁强制涂口红，保持水润吻痕与银丝！');
  if(director.xpPubicMacro) mods.push('【XP·痕毛微距特写】仅在具备深喉/贴脸摩擦的明确物理因果前提下，限量穿插1~2根沾染晶莹唾液黏在唇角或白皙脸颊上的高反差微距特写，严禁无前提凭空出现。');
  if(director.asmrVoice) mods.push('【🎧日式同人音声（ASMR）亲密腔调】在亲密互动、贴身调情或侍奉时，以零距离贴耳气声、湿润水声、实况感官解说与符合人设的宠溺/坏心眼挑逗低语推进，严禁出现“ASMR/乳头责”等说明书术语；日常SFW与Lv.0戒备态保持原人设，严格遵守25位素颜红线。');
  if(director.asmrBilingual) mods.push('【🇯🇵中日双语同人音声对白格式】旁白保持纯中文；每当女性角色开口说话、耳语或带台词娇喘时，必须成对输出两行：第一行严格使用「◆ 角色名（神态）：「地道日语原声台词」」，紧接着下一行单独输出「「传神中文译文」」（译文行不加◆、不夹旁白），确保气泡头像与剧场同屏双语精准合并！');
  if(!mods.length) return '';
  return '[导演控制台·按需激活玩法与XP规范（Depth 2）：' + mods.join(' ') + ']';
}

function buildDirectorPrompt(){
  const core = buildDirectorCorePrompt();
  const mod = buildDirectorModulesPrompt();
  return mod ? (core + '\n\n' + mod) : core;
}

let zzzLastInjectChannel = '未就绪';

function zzzGetNativePromptApi(){
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && typeof ctx.setExtensionPrompt === 'function'){
      const inChat = (ctx.extension_prompt_types && ctx.extension_prompt_types.IN_CHAT != null)
        ? ctx.extension_prompt_types.IN_CHAT
        : (P.extension_prompt_types && P.extension_prompt_types.IN_CHAT != null ? P.extension_prompt_types.IN_CHAT : 1);
      const sysRole = (ctx.extension_prompt_roles && ctx.extension_prompt_roles.SYSTEM != null)
        ? ctx.extension_prompt_roles.SYSTEM
        : (P.extension_prompt_roles && P.extension_prompt_roles.SYSTEM != null ? P.extension_prompt_roles.SYSTEM : 0);
      return { setExtensionPrompt: ctx.setExtensionPrompt.bind(ctx), inChat, sysRole };
    }
    if(typeof P.setExtensionPrompt === 'function'){
      const inChat = (P.extension_prompt_types && P.extension_prompt_types.IN_CHAT != null) ? P.extension_prompt_types.IN_CHAT : 1;
      const sysRole = (P.extension_prompt_roles && P.extension_prompt_roles.SYSTEM != null) ? P.extension_prompt_roles.SYSTEM : 0;
      return { setExtensionPrompt: P.setExtensionPrompt.bind(P), inChat, sysRole };
    }
  }catch(e){}
  return null;
}

function zzzApplyPromptInjections(items, removeIds){
  const list = Array.isArray(items) ? items : [];
  const rems = Array.isArray(removeIds) ? removeIds : [];
  const nativeApi = zzzGetNativePromptApi();
  const thUninject = (typeof TH.uninjectPrompts === 'function')
    ? TH.uninjectPrompts.bind(TH)
    : (typeof window.uninjectPrompts === 'function' ? window.uninjectPrompts.bind(window) : null);
  const thInject = (typeof TH.injectPrompts === 'function')
    ? TH.injectPrompts.bind(TH)
    : (typeof window.injectPrompts === 'function' ? window.injectPrompts.bind(window) : null);

  if(nativeApi){
    // Prefer SillyTavern native setExtensionPrompt (100% reaches Prompt Manager across all presets)
    try{
      const allIds = rems.concat(list.map(x => x.id));
      if(thUninject && allIds.length){ try{ thUninject(allIds); }catch(e){} }
      rems.forEach(id => {
        try{ nativeApi.setExtensionPrompt(id, '', nativeApi.inChat, 0, false, nativeApi.sysRole); }catch(e){}
      });
      list.forEach(it => {
        nativeApi.setExtensionPrompt(it.id, String(it.content || ''), nativeApi.inChat, Number(it.depth || 0), !!it.should_scan, nativeApi.sysRole);
      });
      zzzLastInjectChannel = 'ST原生通道';
      return 'native';
    }catch(e){}
  }
  if(thInject){
    try{
      if(thUninject && rems.length){ try{ thUninject(rems); }catch(e){} }
      if(list.length) thInject(list);
      zzzLastInjectChannel = 'TH助手通道';
      return 'th';
    }catch(e){}
  }
  zzzLastInjectChannel = '未就绪';
  return 'none';
}

function zzzClearAllPromptInjections(){
  const ids = ['zzz-interknot-state-memo','zzz-director-console','zzz-director-core','zzz-director-modules'];
  const nativeApi = zzzGetNativePromptApi();
  if(nativeApi){
    ids.forEach(id => {
      try{ nativeApi.setExtensionPrompt(id, '', nativeApi.inChat, 0, false, nativeApi.sysRole); }catch(e){}
    });
  }
  try{
    if(typeof TH.uninjectPrompts === 'function') TH.uninjectPrompts(ids);
    else if(typeof window.uninjectPrompts === 'function') window.uninjectPrompts(ids);
  }catch(e){}
}

function syncDirectorPrompt(){
  enforceDirectorMutualExclusion();
  try{
    const coreTxt = buildDirectorCorePrompt();
    const modTxt = buildDirectorModulesPrompt();
    const toInject = [];
    const toRemove = ['zzz-director-console'];
    if(coreTxt){
      toInject.push({
        id: 'zzz-director-core',
        position: 'in_chat',
        depth: 0,
        role: 'system',
        content: coreTxt,
        should_scan: false
      });
    }else{
      toRemove.push('zzz-director-core');
    }
    if(modTxt){
      toInject.push({
        id: 'zzz-director-modules',
        position: 'in_chat',
        depth: 2,
        role: 'system',
        content: modTxt,
        should_scan: false
      });
    }else{
      toRemove.push('zzz-director-modules');
    }
    zzzApplyPromptInjections(toInject, toRemove);
  }catch(e){}
}

function consumeOneShotDirector(){
  if(!director.onceKnock && !director.onceBreak60 && !director.onceEncrypted && !director.onceFestival && !director.onceFairyHijack) return false;
  director.onceKnock = false;
  director.onceBreak60 = false;
  director.onceEncrypted = false;
  director.onceFestival = false;
  director.onceFairyHijack = false;
  state.director = Object.assign({}, director);
  syncDirectorPrompt();
  return true;
}

function matchSingleCharSafe(raw, ch){
  if(raw.indexOf(ch) === -1) return false;
  if(ch === '照') return /(?<![按依对参比仿关拍合剧证护执驾夕残普光明写反映观相日灯筒])照(?![片相顾料看明亮射耀例常旧样办做搬抄着理应会面壁妖度得脸出进在到上下])/.test(raw);
  if(ch === '蕾') return /(?<![克珂拉芭花蓓味乳粉红嫩肉樱娇珠蜜玉])蕾(?![丝米妲亚尔])/.test(raw);
  if(ch === '铃') return /(?<![铜风门金猫银摇响杠哑耳闹警电颈乳紫])铃(?![铛声音兰口])/.test(raw);
  if(ch === '兰') return /(?<![紫罗玉铃法幽白依])兰(?![花草])/.test(raw);
  return true;
}

function matchKeySafe(raw, key){
  if(key.length === 1) return matchSingleCharSafe(raw, key);
  if(key === '红豆') return /(?<![买吃烤甜热煮喝加熬泡])红豆(?![包沙泥汤糕馅酥粥冰茶奶派饭卷饮味])/.test(raw);
  if(key === '可可') return /(?<![热甜浓黑纯白])可可(?![粉豆脂味奶爱怜恶怕惜])/.test(raw);
  if(key === '露西') return /露西(?!娅)/.test(raw);
  if(key === '伊芙') return /伊芙(?!莉塔|利特)/.test(raw);
  if(key === 'Zhao') return /(?<![A-Za-z])Zhao(?![A-Za-z])/i.test(raw);
  return raw.indexOf(key) !== -1;
}

function matchAgentName(raw, preferList){
  if(!raw) return null;
  const s = String(raw).trim();
  if(!s) return null;
  if(Array.isArray(preferList) && preferList.length){
    const sortedPrefer = preferList.slice().sort((a,b) => b.length - a.length);
    for(const pn of sortedPrefer){
      if(matchKeySafe(s, pn)) return pn;
    }
  }
  for(const item of MATCH_PAIRS){
    if(matchKeySafe(s, item.k)) return item.name;
  }
  if(/(?<![精极从化竹书信省删繁木玉残])简(?![报单直洁介略历易短约朴便章体牍化称陋要述明讯装练写而慢史谱编中])/.test(s)) return '简·杜';
  return null;
}

function extractStatusFields(statusBody){
  const out = { Location:'', Character:'', HDD_Monitor:'', Thoughts:'', Desire:'', Appearance:'', Capture:'', InterKnot:'' };
  const fRe = /[\[\uff3b]\s*(Location|Character|HDD_Monitor|Thoughts|Desire|Appearance|Capture|InterKnot)\s*[\|\uff5c]/gi;
  const hits = [];
  let fm;
  while((fm = fRe.exec(statusBody)) !== null){
    const map = {location:'Location',character:'Character',hdd_monitor:'HDD_Monitor',thoughts:'Thoughts',desire:'Desire',appearance:'Appearance',capture:'Capture',interknot:'InterKnot'};
    hits.push({ key: map[fm[1].toLowerCase()] || fm[1], start: fm.index, bodyStart: fRe.lastIndex });
  }
  for(let i = 0; i < hits.length; i++){
    const endIdx = (i + 1 < hits.length) ? hits[i + 1].start : statusBody.length;
    out[hits[i].key] = statusBody.slice(hits[i].bodyStart, endIdx).trim().replace(/[\]\uff3d]\s*$/, '').trim();
  }
  return out;
}

function getAllChatTexts(){
  const byId = new Map();
  const lockedIds = new Set();
  const hasStatus = t => /<zzz_status>|\[Location\||\[HDD_Monitor\|/i.test(t);
  const put = (id, text, isAuthoritative) => {
    const k = Number(id);
    if(!Number.isFinite(k) || k < 0) return;
    const t = String(text || '');
    if(isAuthoritative && t.trim()){
      byId.set(k, t);
      lockedIds.add(k);
      return;
    }
    if(lockedIds.has(k)) return;
    const old = byId.get(k);
    if(old == null){ byId.set(k, t); return; }
    const oldHas = hasStatus(old);
    const newHas = hasStatus(t);
    if((newHas && !oldHas) || (newHas === oldHas && t.length > old.length)){
      byId.set(k, t);
    }
  };
  let ctxLen = 0;
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && Array.isArray(ctx.chat) && ctx.chat.length){
      ctxLen = ctx.chat.length;
      // Include hidden floors (is_system=true in ST) if they contain status blocks so summary/hide plugins never wipe Bond history!
      ctx.chat.forEach((m, i) => {
        if(!m || !m.mes){ put(i, '', false); return; }
        if(m.is_system && i !== 0 && !hasStatus(m.mes)){ put(i, '', false); return; }
        // Treat live floor #0 from ctx.chat as authoritative (even if hidden by summary plugins) so openingSig & switched greetings stay accurate!
        put(i, m.mes, i === 0);
      });
    }
  }catch(e){}
  try{
    if(typeof TH.getChatMessages === 'function'){
      const lastId = (typeof TH.getLastMessageId === 'function')
        ? TH.getLastMessageId()
        : (ctxLen ? ctxLen - 1 : 9999);
      const maxId = Math.max(ctxLen - 1, Number.isFinite(Number(lastId)) ? Number(lastId) : 9999);
      if(maxId >= 0){
        const range = '0-' + maxId;
        let msgs = null;
        try{ msgs = TH.getChatMessages(range, { hide_state: 'all' }); }catch(e1){}
        if(!Array.isArray(msgs) || !msgs.length){
          try{ msgs = TH.getChatMessages(range, { hide_state: 'unhidden' }); }catch(e2){}
        }
        if(Array.isArray(msgs) && msgs.length){
          msgs.forEach((m, i) => {
            const mid = (m && m.message_id != null) ? m.message_id : i;
            put(mid, (m && m.message) || '', false);
          });
        }
      }
    }
  }catch(e){}
  return Array.from(byId.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([id, text]) => ({ id, text }));
}

function zzzParseBondValue(cleanSeg){
  if(!cleanSeg) return null;
  const startRe = /(?:永久)?(?:信赖度?|好感度?)/i;
  const sm = startRe.exec(cleanSeg);
  if(!sm) return null;
  let sub = cleanSeg.slice(sm.index);
  const stopIdx = sub.search(/以太|发情|失衡/);
  if(stopIdx > 0) sub = sub.slice(0, stopIdx);
  // 1) Level + explicit numeric score: e.g. 信赖Lv.2(45), 信赖度：Lv.3 · 68/100, 永久信赖等级2（45）
  let m = sub.match(/(?:永久)?(?:信赖度?|好感度?)(?:值|等级)?[^0-9\n]{0,12}(?:Lv\.?|LV\.?|等级)\s*\d+\s*[\(\[（【·\/\-:：\s]\s*(\d{1,3})(?:\s*(?:\/100|%|分))?/i);
  if(m) return Math.min(100, parseInt(m[1], 10));
  // 2) Direct numeric score (allowing optional non-numeric parenthetical label): e.g. 信赖：45, 信赖值 45, 信赖(45), 信赖度(永久)：45%
  m = sub.match(/(?:永久)?(?:信赖度?|好感度?)(?:值)?(?:\s*[\(\[（【][^0-9\)\]）】]{0,10}[\)\]）】])?\s*[：:=·\-]?\s*[\(\[（【]?\s*(\d{1,3})(?:\s*(?:\/100|%|分))?/i);
  if(m) return Math.min(100, parseInt(m[1], 10));
  return null;
}


function zzzSplitCharacterSegments(raw, splitComma){
  const s = String(raw || '').trim();
  if(!s) return [];
  const out = [];
  let buf = '';
  let depth = 0;
  const openSet = '（(〈<【[';
  const closeSet = '）)〉>】]';
  for(let i = 0; i < s.length; i++){
    const ch = s[i];
    if(openSet.indexOf(ch) !== -1){
      depth++;
      buf += ch;
      continue;
    }
    if(closeSet.indexOf(ch) !== -1){
      if(depth > 0) depth--;
      buf += ch;
      continue;
    }
    const isSep = (ch === '/' || ch === '／' || ch === '&' || ch === '＆' || (splitComma && (ch === '、' || ch === ',' || ch === '，')));
    if(depth === 0 && isSep){
      if(buf.trim()) out.push(buf.trim());
      buf = '';
      continue;
    }
    buf += ch;
  }
  if(buf.trim()) out.push(buf.trim());
  return out;
}

const ZZZ_AGENT_ALIASES = (() => {
  const map = {};
  (Array.isArray(ROSTER) ? ROSTER : []).forEach(r => {
    const list = [r.name];
    if(Array.isArray(r.alias)){
      r.alias.forEach(a => { if(a && list.indexOf(a) === -1) list.push(a); });
    }
    const dotIdx = r.name.indexOf('·');
    if(dotIdx > 0){
      const shortN = r.name.slice(0, dotIdx);
      if(shortN.length >= 2 && list.indexOf(shortN) === -1) list.push(shortN);
    }
    map[r.name] = list;
  });
  return map;
})();

function zzzParseMetricItemVal(rawSeg, isBond){
  const s = String(rawSeg || '').trim();
  if(!s) return null;
  let tag = '';
  const tm = s.match(/【([^】]+)】/);
  if(tm) tag = tm[1].trim();
  const noTag = s.replace(/【[^】]*】/g, ' ').trim();
  if(isBond){
    let m = noTag.match(/(?:Lv\.?|LV\.?|等级)\s*\d+\s*[\(\[（【·\/\-:：\s]\s*(\d{1,3})(?:\s*(?:\/100|%|分))?/i);
    if(m) return { val: Math.min(100, parseInt(m[1], 10)), tag };
    m = noTag.match(/(\d{1,3})(?:\s*(?:\/100|%|分))?/);
    if(m) return { val: Math.min(100, parseInt(m[1], 10)), tag };
    return null;
  }
  const rm = noTag.match(/(\d{1,3})\s*%?\s*[~～\-—至到]\s*(\d{1,3})\s*%/);
  if(rm){
    const v = Math.round((parseInt(rm[1], 10) + parseInt(rm[2], 10)) / 2);
    return { val: Math.min(100, v), tag, isRange: true };
  }
  let m = noTag.match(/(\d{1,3})\s*%/);
  if(m) return { val: Math.min(100, parseInt(m[1], 10)), tag };
  m = noTag.match(/(\d{1,3})(?:\s*\/100)?/);
  if(m) return { val: Math.min(100, parseInt(m[1], 10)), tag };
  return null;
}

function zzzParseHddMonitor(hddRaw, presentNames){
  const pNames = [];
  (Array.isArray(presentNames) ? presentNames : []).forEach(n => {
    const t = String(n || '').trim();
    if(t && pNames.indexOf(t) === -1) pNames.push(t);
  });
  const raw = String(hddRaw || '').trim();
  if(!raw) return { entries: [], fairyLines: [], mode: 'empty' };

  const fairyLines = [];
  let core = raw;
  const fairyRe = /(?:^|[；;\/／\r\n]+)\s*(?:Fairy(?:监测|简报|播报|提示|吐槽|战术|生理)|(?:监测|观测)简报)[^：:]*[：:]\s*([\s\S]*)$/i;
  const fm = core.match(fairyRe);
  if(fm){
    if(fm[1] && fm[1].trim()) fairyLines.push(fm[1].trim());
    core = core.slice(0, fm.index).trim();
  }

  const entryMap = new Map();
  const ensure = (name) => {
    if(!entryMap.has(name)){
      entryMap.set(name, { name, bond: null, bondTag: '', ether: null, daze: null, dazeTag: '' });
    }
    return entryMap.get(name);
  };

  const trimmedCore = core.trim();
  const startsWithMetric = /^(?:永久)?(?:信赖度?|好感度?|以太发情度?|发情度?|失衡值?)/i.test(trimmedCore);
  const hasMetricMultiList = /(?:^|[；;\/／\r\n]+)\s*(?:永久)?(?:信赖度?|好感度?|以太发情度?|发情度?|失衡值?(?:\s*[\(（]Daze[\)）])?)\s*[：:=]\s*[^；;\/／\r\n]{1,36}[、，,]/i.test(trimmedCore);

  if(startsWithMetric || hasMetricMultiList){
    const secRe = /(?:^|[；;\/／\r\n]+)\s*((?:永久)?(?:信赖度?|好感度?)(?:值|等级)?|(?:以太)?发情度?|失衡值?(?:\s*[\(（]Daze[\)）])?)\s*[：:=]?\s*/gi;
    const secHits = [];
    let sm;
    while((sm = secRe.exec(trimmedCore)) !== null){
      const h = sm[1];
      let kind = 'bond';
      if(/以太|发情/.test(h)) kind = 'ether';
      else if(/失衡|daze/i.test(h)) kind = 'daze';
      secHits.push({ kind, start: sm.index, bodyStart: secRe.lastIndex });
    }
    for(let i = 0; i < secHits.length; i++){
      const sec = secHits[i];
      const end = (i + 1 < secHits.length) ? secHits[i + 1].start : trimmedCore.length;
      const body = trimmedCore.slice(sec.bodyStart, end).replace(/[；;\/／\s]+$/, '').trim();
      if(!body) continue;

      const isBond = sec.kind === 'bond';
      const items = body.split(/[、，,]+/).map(x => x.trim()).filter(Boolean);
      let matchedAnyNamed = false;
      const unnamedVals = [];

      items.forEach(it => {
        if(/^(?:全员|全体|众人|所有人|在场全员|各目标)/.test(it)){
          const pv = zzzParseMetricItemVal(it, isBond);
          if(pv){
            const broadcastSet = new Set(pNames.concat(Array.from(entryMap.keys())));
            const nonFairy = Array.from(broadcastSet).filter(n => n && n !== 'Fairy');
            const finalTargets = nonFairy.length ? nonFairy : Array.from(broadcastSet).filter(Boolean);
            finalTargets.forEach(pn => {
              const rec = ensure(pn);
              if(isBond && rec.bond === null){ rec.bond = pv.val; if(pv.tag) rec.bondTag = pv.tag; }
              if(sec.kind === 'ether' && rec.ether === null) rec.ether = pv.val;
              if(sec.kind === 'daze' && rec.daze === null){ rec.daze = pv.val; if(pv.tag) rec.dazeTag = pv.tag; }
            });
            matchedAnyNamed = true;
          }
          return;
        }
        const headM = it.match(/^([^0-9【\[（(：:\s]{1,12})/);
        let target = null;
        if(headM){
          const headStr = headM[1].replace(/[：:\s]+$/, '');
          if(headStr && !/^(?:Lv|LV|等级|永久|信赖|好感|以太|发情|失衡|保持|稳定|约|约莫|均|回落|维持)/.test(headStr)){
            target = matchAgentName(headStr, pNames);
          }
        }
        const pv = zzzParseMetricItemVal(it, isBond);
        if(target && pv){
          if(target === 'Fairy' && pNames.indexOf('Fairy') === -1) return;
          const rec = ensure(target);
          if(isBond){ rec.bond = pv.val; if(pv.tag) rec.bondTag = pv.tag; }
          else if(sec.kind === 'ether') rec.ether = pv.val;
          else if(sec.kind === 'daze'){ rec.daze = pv.val; if(pv.tag) rec.dazeTag = pv.tag; }
          matchedAnyNamed = true;
        }else if(!target && pv){
          unnamedVals.push(pv);
        }
      });

      if(!matchedAnyNamed && unnamedVals.length && pNames.length > 0){
        const pv = unnamedVals[0];
        const targets = pNames.length === 1 ? [pNames[0]] : pNames.filter(n => n !== 'Fairy');
        targets.forEach(tn => {
          const rec = ensure(tn);
          if(isBond){ rec.bond = pv.val; if(pv.tag) rec.bondTag = pv.tag; }
          else if(sec.kind === 'ether') rec.ether = pv.val;
          else if(sec.kind === 'daze'){ rec.daze = pv.val; if(pv.tag) rec.dazeTag = pv.tag; }
        });
      }
    }

    const entries = Array.from(entryMap.values()).filter(e => e.bond !== null || e.ether !== null || e.daze !== null);
    if(entries.length > 0){
      return { entries, fairyLines, mode: 'metric_first' };
    }
  }

  // Agent-first layout: supports '/', '／', newlines, and semicolons before canonical names, aliases, or generic "Name：信赖/以太/失衡"
  let norm = core.replace(/\r?\n+/g, ' / ');
  const allAlts = [];
  pNames.forEach(pn => {
    const als = ZZZ_AGENT_ALIASES[pn] || [pn];
    als.forEach(al => { if(al && allAlts.indexOf(al) === -1) allAlts.push(al); });
  });
  if(allAlts.length > 0){
    const escRe = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const nameAlts = allAlts.slice().sort((a, b) => b.length - a.length).map(escRe).join('|');
    const boundaryRe = new RegExp('([；;。！？!?”"」』\\]】）)]\\s*)(?=(?:' + nameAlts + ')\\s*(?:[：:—\\-]|信赖|好感|以太|发情|失衡))', 'g');
    norm = norm.replace(boundaryRe, '$1 / ');
  }
  norm = norm.replace(/([；;]\s*)(?=[^；;：:，,。！？!?\s\/／]{1,12}[：:]\s*(?:永久)?(?:信赖|好感|以太|发情|失衡))/g, '$1 / ');

  const segs = norm.split(/\s*[\/／]\s*/);
  segs.forEach(seg => {
    const sTrim = seg.trim();
    if(!sTrim) return;
    const fInline = sTrim.match(/(?:^|[；;\s]+)(?:Fairy(?:监测|简报|播报|提示|吐槽|战术|生理)|(?:监测|观测)简报)[^：:]*[：:]\s*([\s\S]*)$/i);
    const statPart = fInline ? sTrim.slice(0, fInline.index).trim() : sTrim;
    if(fInline && fInline[1] && fInline[1].trim()) fairyLines.push(fInline[1].trim());
    if(!statPart) return;

    const bp = zzzParseBondValue(statPart);
    const em = statPart.match(/(?:以太|发情)[^0-9]{0,10}(\d{1,3})\s*%/);
    const dm = statPart.match(/失衡[^0-9]{0,12}(\d{1,3})\s*%/);
    if(bp === null && !em && !dm){
      if(!fInline && /^Fairy[^：:]*[：:]/i.test(statPart)){
        fairyLines.push(statPart.replace(/^Fairy[^：:]*[：:]\s*/i, '').trim());
      }
      return;
    }

    const bTagM = statPart.match(/信赖[^；;，,。\n]{0,24}【([^】]+)】/);
    const dTagM = statPart.match(/失衡[^；;，,。\n]{0,24}【([^】]+)】/);
    let targetName = null;
    if(pNames.length === 1){
      targetName = pNames[0];
    }else{
      const prefixMatch = statPart.match(/^\s*([^：:<；;—\-]{1,15})\s*(?:[：:]|——|—|-)/);
      if(prefixMatch && prefixMatch[1].indexOf('信赖') === -1 && prefixMatch[1].indexOf('以太') === -1 && prefixMatch[1].indexOf('失衡') === -1){
        targetName = matchAgentName(prefixMatch[1], pNames);
      }
      if(!targetName) targetName = matchAgentName(statPart, pNames);
    }
    const targets = targetName ? [targetName] : (pNames.length ? pNames : []);
    if(!targets.length){
      const rawPrefix = statPart.match(/^\s*([^：:<；;—\-]{1,12})[：:]/);
      const fallbackName = (rawPrefix && !/信赖|好感|以太|发情|失衡|Fairy/i.test(rawPrefix[1])) ? rawPrefix[1].trim() : '__single__';
      targets.push(fallbackName);
    }
    targets.forEach(tn => {
      if(tn === 'Fairy' && pNames.indexOf('Fairy') === -1) return;
      const rec = ensure(tn);
      if(bp !== null){ rec.bond = bp; if(bTagM && bTagM[1]) rec.bondTag = bTagM[1].trim(); }
      if(em) rec.ether = Math.min(100, parseInt(em[1], 10));
      if(dm){ rec.daze = Math.min(100, parseInt(dm[1], 10)); if(dTagM && dTagM[1]) rec.dazeTag = dTagM[1].trim(); }
    });
  });

  return { entries: Array.from(entryMap.values()), fairyLines, mode: 'agent_first' };
}

function tryAutoSyncFromGreeting(msgs){
  if(!Array.isArray(msgs) || msgs.length === 0 || msgs.length > 1) return false;
  if(director.userModified) return false;
  const firstText = String(msgs[0].text || '');
  const m = firstText.match(/<!--\s*zzz_init:([^>]+?)-->/i);
  const sig = m ? m[1].trim() : '';
  if(!sig || sig === director._autoInitSig) return false;
  const kv = {};
  sig.split(';').forEach(pair => {
    const p = pair.split('=');
    if(p.length === 2) kv[p[0].trim().toLowerCase()] = p[1].trim().toLowerCase();
  });
  if(kv.mode === 'custom' || kv.mode === 'wise' || kv.mode === 'belle_futa') director.protagonistMode = kv.mode;
  if(kv.fairy === 'observer' || kv.fairy === 'root0') director.fairyMode = kv.fairy;
  if(kv.ntl === 'wise'){
    director.ntlEnabled = true;
    director.ntlTarget = 'wise';
  }else if(kv.ntl === 'canon'){
    director.ntlEnabled = true;
    director.ntlTarget = 'canon';
  }else if(kv.ntl === 'off'){
    director.ntlEnabled = false;
  }
  director._autoInitSig = sig;
  enforceDirectorMutualExclusion();
  syncBelleLorebookToggle(director.protagonistMode, true);
  if(Object.keys(kkHistory || {}).length <= 1 && (kkHistory['铃'] || kkHistory['Fairy'])){
    kkHistory = defaultKkHistory();
  }
  const modeDesc = director.protagonistMode === 'wise'
    ? '模式A·法厄同·哲（原版）'
    : (director.protagonistMode === 'belle_futa'
      ? ('模式B·扶她化·铃' + (director.ntlEnabled ? ` + 隐奸NTL(${director.ntlTarget === 'wise' ? '靶子:亲哥哲' : '靶子:官配'})` : ''))
      : (`模式C·他角 + ${director.fairyMode === 'observer' ? '纯后台观测' : 'Fairy Root-0'}` + (director.ntlEnabled ? ` + NTL(${director.ntlTarget === 'wise' ? '靶子:哲' : '靶子:官配'})` : '')));
  showToast('已按当前开场白自动联动：' + modeDesc);
  return true;
}

function zzzParseCaptureField(rawCapture, floor, loc, presentNames){
  const out = [];
  const raw = String(rawCapture || '').trim();
  if(!raw || /^(?:无|暂无|未拍摄|无实拍|省略|none)$/i.test(raw)) return out;
  const segs = raw.split(/\s+\/\s+|\r?\n+/).map(x => x.trim()).filter(Boolean);
  segs.forEach((seg, si) => {
    if(!seg || /^(?:无|暂无|未拍摄|无实拍|省略|none)$/i.test(seg)) return;
    if(/仅本轮正文真实拍照/.test(seg) && !/《[^》]+》/.test(seg)) return;
    const isVideo = /(?:视频|录像|短片|录影|DV|mp4|mov)/i.test(seg.slice(0, 26)) && !/^(?:【?照片|📷|拍立得|自拍)/.test(seg);
    const kind = isVideo ? 'video' : 'photo';
    let clean = seg.replace(/^(?:【\s*(?:剧情实拍[·・]?)?(?:照片|视频|拍立得|自拍|录像|实拍)\s*】|(?:剧情实拍[·・]?)?(?:照片|视频|拍立得|自拍|录像|实拍)\s*[·・:：\-]?\s*)/i, '').trim();
    const tm = clean.match(/《([^》]+)》/);
    let title = '';
    let detail = '';
    if(tm){
      title = tm[1].trim();
      detail = clean.replace(tm[0], '').replace(/^[：:·・—\-\s]*(?:拍摄经过[：:]?\s*)?/, '').trim();
    }else{
      const cm = clean.match(/^([^：:。\n]{2,26})[：:]\s*([\s\S]+)$/);
      if(cm){
        title = cm[1].trim();
        detail = cm[2].replace(/^拍摄经过[：:]?\s*/, '').trim();
      }else{
        title = clean.slice(0, 22) + (clean.length > 22 ? '…' : '');
        detail = clean;
      }
    }
    if(!title && !detail) return;
    if(!detail) detail = title;
    const chars = Array.isArray(presentNames) ? presentNames.filter(n => n && n !== 'Fairy') : [];
    out.push({
      id: `cap_${floor}_${si}_${title.slice(0, 12)}`,
      floor,
      kind,
      title: title || (kind === 'video' ? '剧情实拍视频' : '剧情实拍照片'),
      detail,
      loc: loc || '',
      chars,
      manual: false
    });
  });
  return out;
}

function parseAllMessages(){
  const curChatId = getCurrentChatId();
  if(curChatId && state && state.chatId && state.chatId !== curChatId){
    // Chat switched without firing CHAT_CHANGED first: hard-isolate before parsing!
    loadSavedChatState();
  }
  const msgs = getAllChatTexts();
  if(!msgs.length){
    renderAll();
    return;
  }
  if(msgs.length <= 1 && state && state.agents && Object.keys(state.agents).length && (!state.chatId || state.chatId !== curChatId)){
    state.agents = {};
  }
  lastChatLen = msgs.length;
  tryAutoSyncFromGreeting(msgs);
  const re = /<zzz_status>([\s\S]*?)<\/zzz_status>/gi;
  let statusMsgCount = 0;
  msgs.forEach(it => { if(it && it.text && /<zzz_status>[\s\S]*?<\/zzz_status>/i.test(it.text)) statusMsgCount++; });
  lastStatusMsgCount = statusMsgCount;
  enforceDirectorMutualExclusion();
  const posts = [];
  const vhs = [];
  const captures = [];
  const agents = {};
  const seenPost = new Set();
  const seenVhs = new Set();
  const seenCap = new Set();

  msgs.forEach((item, floorIdx) => {
    if(!item.text) return;
    let lastBody = (typeof zzzExtractLatestStatusFromRaw === 'function')
      ? zzzExtractLatestStatusFromRaw(item.text)
      : '';
    if(!lastBody){
      let m;
      re.lastIndex = 0;
      while((m = re.exec(item.text)) !== null){ lastBody = m[1]; }
    }
    if(!lastBody) return;
    const f = extractStatusFields(lastBody);
    const loc = f.Location;
    const charStr = f.Character;
    const hddStr = f.HDD_Monitor;
    const ikStr = f.InterKnot;
    const floor = (item.id != null ? item.id : floorIdx) + 1;

    const presentNames = [];
    zzzSplitCharacterSegments(charStr, false).forEach(seg => {
      const head = (seg.split(/[〈<（(]/)[0] || seg).trim();
      const nm = matchAgentName(head);
      if(nm && presentNames.indexOf(nm) === -1) presentNames.push(nm);
    });

    // Unified parser: supports both agent-first ('/' / ';' / aliases) and metric-first ('信赖度：A88、B86...') + broadcast ranges
    const parsedHdd = zzzParseHddMonitor(hddStr, presentNames);
    const zeroOverride = !!(director.zeroBond && statusMsgCount <= 1 && floor === 1);
    parsedHdd.entries.forEach(en => {
      const tn = en.name;
      if(!tn || tn === '__single__') return;
      if(tn === 'Fairy' && presentNames.indexOf('Fairy') === -1) return;
      if(!agents[tn]) agents[tn] = { name: tn, bond: 0, maxBond: 0, hasBond: false, bondLv: 0, breakCount: 0, broken: false, _inBreak: false, lastEther: 0, lastDaze: 0, maxEther: 0, maxDaze: 0, count: 0, lastLoc: '', lastFloor: 0 };
      const a = agents[tn];
      if(en.bond !== null){
        const bp = zeroOverride ? Math.min(en.bond, 10) : en.bond;
        const hasEstablished = (a.bond > 0 || (a.maxBond || 0) > 0);
        if(bp > 0 || !hasEstablished || zeroOverride){
          a.bond = bp;
          a.hasBond = true;
          a.bondLv = calcBondLv(bp);
          if(bp > (a.maxBond || 0)) a.maxBond = bp;
        }
      }
      if(en.ether !== null){
        const ep = zeroOverride ? Math.min(en.ether, 10) : en.ether;
        a.lastEther = ep;
        if(ep > a.maxEther) a.maxEther = ep;
      }
      if(en.daze !== null){
        const dp = zeroOverride ? Math.min(en.daze, 12) : en.daze;
        a.lastDaze = dp;
        if(dp > a.maxDaze) a.maxDaze = dp;
        if(dp >= 100){
          if(!a._inBreak){ a.breakCount += 1; a._inBreak = true; }
          a.broken = true;
        }else if(dp < 60){
          a._inBreak = false;
        }
      }
      a.count += 1;
      a.lastLoc = loc;
      a.lastFloor = floor;
    });

    presentNames.forEach(tn => {
      if(!agents[tn]) agents[tn] = { name: tn, bond: 0, hasBond: false, bondLv: 0, breakCount: 0, broken: false, _inBreak: false, lastEther: 0, lastDaze: 0, maxEther: 0, maxDaze: 0, count: 1, lastLoc: loc, lastFloor: floor };
      else if(floor > (agents[tn].lastFloor || 0)){
        agents[tn].lastFloor = floor;
        if(loc) agents[tn].lastLoc = loc;
      }
    });

    if(f.Capture){
      zzzParseCaptureField(f.Capture, floor, loc, presentNames).forEach(ci => {
        const key = `${ci.floor}|${ci.title}`;
        if(!seenCap.has(key)){
          seenCap.add(key);
          captures.push(ci);
        }
      });
    }

    if(ikStr){
      let ikBody = ikStr;
      const vMatch = ikBody.match(/(?:\s*\/\s*)?【(Random\s*Play私密VHS|Fairy加密影像|私密影像档案|Private\s*Archive)[^】]*】([\s\S]*)$/i);
      if(vMatch){
        const vTag = vMatch[1] || '';
        const vRaw = vMatch[2].trim();
        ikBody = ikBody.slice(0, vMatch.index).trim();
        const vt = vRaw.match(/《([^》]+)》/);
        const vTitle = vt ? vt[1].trim() : vRaw;
        const vStatus = vRaw.replace(/《[^》]+》/g,'').replace(/[：:]/g,'').trim() || (/Fairy/i.test(vTag) ? 'Root-0加密归档' : '私密影像记录');
        if(vTitle && !seenVhs.has(vTitle)){
          seenVhs.add(vTitle);
          vhs.push({ floor, title: vTitle, status: vStatus, tag: vTag, loc, chars: presentNames.slice() });
        }
      }
      const parts = ikBody.split(/\s*▸\s*/);
      const head = parts.shift() || '';
      const channel = /罗斯凯利法|天之算枢|算枢内网|浮空城加密/.test(head)
        ? 'sky'
        : (/黑枝加密|坎卜斯内部/.test(head)
          ? 'krampus'
          : (/绝密加密频段|内部静默归档|称颂会暗网/.test(head) ? 'secret_if' : 'public'));
      const tm = head.match(/《([^》]+)》/);
      const pTitle = tm ? tm[1].trim() : head.replace(/【(?:平行绳网热议|平行观测热议|绳网里区热帖|罗斯凯利法加密内网|天之算枢加密频道|黑枝加密频段|绝密加密频段|加密暗网简报)[^】]*】/g,'').trim();
      if(pTitle && !seenPost.has(pTitle)){
        seenPost.add(pTitle);
        const defUser = channel === 'sky' ? '算枢内网成员' : (channel === 'krampus' ? '黑枝加密终端' : (channel === 'secret_if' ? '暗网静默节点' : '匿名绳匠'));
        const replies = parts.map(r => {
          const rm = r.match(/「([^」]+)」[：:]?\s*([\s\S]*)/);
          return { user: rm ? rm[1].trim() : defUser, text: rm ? rm[2].trim() : r.trim() };
        }).filter(x => x.text);
        posts.push({ floor, title: pTitle, replies, loc, chars: presentNames.slice(), channel });
      }
    }
  });

  // Clean internal flag & preserve persisted non-zero Bond within the same chat (prevents accidental 0-reset if a single floor omits Bond or old floors were trimmed)
  Object.values(agents).forEach(a => { delete a._inBreak; });
  const floor0Text = (msgs[0] && msgs[0].id === 0) ? String(msgs[0].text || '') : '';
  const curOpeningSig = computeOpeningSig(floor0Text);
  const floor0Intact = !!floor0Text.trim();
  const prevAgents = (state && state.agents && typeof state.agents === 'object') ? state.agents : null;
  const sameChatAsPrev = !!(curChatId && state && state.chatId && state.chatId === curChatId);
  const openingChanged = !!(curOpeningSig && state && state.openingSig && state.openingSig !== curOpeningSig);
  if(prevAgents && msgs.length > 1 && sameChatAsPrev){
    Object.keys(prevAgents).forEach(name => {
      const prev = prevAgents[name];
      if(!prev || (!prev.hasBond && !(prev.bond > 0) && !(prev.maxBond > 0) && !(prev.maxDaze > 0) && !(prev.count > 0))) return;
      // Opening-switch guard: never carry over ghost agents that only ever appeared on a previously previewed floor #0
      if((prev.lastFloor || 0) <= 1 && !agents[name] && (floor0Intact || openingChanged)) return;
      if(!agents[name]){
        agents[name] = Object.assign({}, prev);
      }else{
        const cur = agents[name];
        const prevBestBond = Math.max(prev.bond || 0, prev.maxBond || 0);
        if((!cur.hasBond || (cur.bond === 0 && prevBestBond > 0)) && (prev.hasBond || prevBestBond > 0)){
          cur.bond = (prev.bond || 0) > 0 ? prev.bond : prevBestBond;
          cur.hasBond = true;
          cur.bondLv = calcBondLv(cur.bond);
        }
        if((prev.maxBond || 0) > (cur.maxBond || 0)) cur.maxBond = prev.maxBond;
        if((prev.breakCount || 0) > (cur.breakCount || 0)) cur.breakCount = prev.breakCount;
        if(prev.broken) cur.broken = true;
        if((prev.maxEther || 0) > (cur.maxEther || 0)) cur.maxEther = prev.maxEther;
        if((prev.maxDaze || 0) > (cur.maxDaze || 0)) cur.maxDaze = prev.maxDaze;
        if((prev.lastFloor || 0) > (cur.lastFloor || 0)){
          cur.lastFloor = prev.lastFloor;
          if(prev.lastLoc) cur.lastLoc = prev.lastLoc;
        }
      }
    });
  }

  const latestPosts = posts.reverse().slice(0, MAX_ITEMS);
  const latestVhs = vhs.reverse().slice(0, MAX_ITEMS);
  const prevManualCaps = (sameChatAsPrev && msgs.length > 1 && state && Array.isArray(state.manualCaptures)) ? state.manualCaptures.slice(0, MAX_ITEMS) : [];
  const prevAutoCaps = (sameChatAsPrev && msgs.length > 1 && !openingChanged && state && Array.isArray(state.captures))
    ? state.captures.filter(c => c && !c.manual)
    : [];
  const capMerged = [];
  const capMergeKey = new Set();
  const pushCapUniq = (c) => {
    if(!c || !c.title) return;
    const k = c.manual ? ('M:' + (c.id || c.title)) : (`A:${c.floor || 0}|${c.title}`);
    if(capMergeKey.has(k)) return;
    capMergeKey.add(k);
    capMerged.push(c);
  };
  prevManualCaps.forEach(pushCapUniq);
  captures.slice().reverse().forEach(pushCapUniq);
  prevAutoCaps.forEach(pushCapUniq);
  const latestCaptures = capMerged.slice(0, MAX_ITEMS);
  const trimmedKk = {};
  Object.keys(kkHistory || {}).forEach(k => {
    if(Array.isArray(kkHistory[k]) && kkHistory[k].length){
      trimmedKk[k] = kkHistory[k].slice(-24);
    }
  });
  state = { chatId: curChatId, openingSig: curOpeningSig, posts: latestPosts, vhs: latestVhs, captures: latestCaptures, manualCaptures: prevManualCaps, agents, director, kkHistory: trimmedKk, updatedAt: Date.now() };
  persistAndInject();
  syncDirectorPrompt();
  renderAll();
}

function zzzCalcDualQuadrant(etherVal, dazeVal){
  const e = Number(etherVal) || 0;
  const d = Number(dazeVal) || 0;
  if(e >= 65 && d >= 65){
    return { key: 'collapse', icon: '💥', label: d >= 100 ? 'BREAK·身心双崩' : '身心双崩', sub: '理智与肉体同步失守', cls: 'is-q-collapse' };
  }
  if(e >= 65 && d <= 45){
    return { key: 'facade', icon: '🎭', label: '强撑体面', sub: '身软湿透却嘴硬端架子', cls: 'is-q-facade' };
  }
  if(e <= 45 && d >= 65){
    return { key: 'mindbreak', icon: '⚡', label: d >= 100 ? '心理溃堤·BREAK' : '理智先崩', sub: '身未全热但心防先溃', cls: 'is-q-mind' };
  }
  return null;
}

function persistAndInject(){
  try{
    // Atomically overwrite zzz_interknot_state via replaceVariables so deleted/switched-out greeting agents are never deep-merged back
    if(typeof TH.replaceVariables === 'function'){
      const cur = (typeof TH.getVariables === 'function' ? TH.getVariables({ type: 'chat' }) : {}) || {};
      const next = (cur && typeof cur === 'object') ? Object.assign({}, cur) : {};
      next.zzz_interknot_state = state;
      TH.replaceVariables(next, { type: 'chat' });
    }else if(typeof TH.insertOrAssignVariables === 'function'){
      try{
        if(typeof TH.deleteVariable === 'function') TH.deleteVariable('zzz_interknot_state', { type: 'chat' });
      }catch(e){}
      TH.insertOrAssignVariables({ zzz_interknot_state: state }, { type: 'chat' });
    }
    saveLocalAgentsSnapshot(state.agents, state.updatedAt, state.director || director, state.chatId || getCurrentChatId(), state.openingSig || '');
  }catch(e){}

  try{
    const list = Object.values(state.agents).sort((a,b) => (b.lastFloor || 0) - (a.lastFloor || 0));
    if(list.length > 0){
      const lines = list.slice(0, 24).map(a => {
        const lvIdx = a.hasBond ? calcBondLv(a.bond) : 0;
        const bTxt = a.hasBond ? `永久信赖${a.bond}/${BOND_LV_NAMES[lvIdx]}` : `历史最高失衡${a.maxDaze}%`;
        const brkTxt = a.breakCount > 0 ? `·历史破防${a.breakCount}次` : '';
        const q = zzzCalcDualQuadrant(a.lastEther, a.lastDaze);
        const qTxt = q ? `【${q.icon}${q.label}】` : '';
        return `${a.name}(${bTxt}${brkTxt} | 上轮生理发情${a.lastEther}%/心理失衡${a.lastDaze}%${qTxt})`;
      }).join('、');
      const hasMaxAgent = list.some(a => a.hasBond && a.bond >= 100);
      const maxTip = hasMaxAgent ? '③凡达【100·Lv.MAX 彻底沦陷】之角色：公共场合仍保持原著高冷/专业体面反差，独处或收到暗示时零防线主动献祭、随叫随到、触碰敏感点极速升温，修罗场下转向正向争宠讨好。' : '';
      const lastV = state.vhs[0] ? `；最新Fairy暗录：${state.vhs[0].title}` : '';
      const capBrief = (Array.isArray(state.captures) && state.captures.length)
        ? ('；手机相册剧情实拍珍藏：' + state.captures.slice(0, 3).map(c => `${c.kind==='video'?'[视频]':'[照片]'}《${c.title}》(${(c.chars&&c.chars.length?c.chars.join('、')+' · ':'')}${String(c.detail||'').slice(0, 52)})`).join(' / '))
        : '';
      const zbTip = (director.zeroBond && lastStatusMsgCount <= 1) ? '④当前已开启【零好感初遇】：请无视开场白预设好感数值，首回合一律以永久信赖Lv.0(≤10)陌生戒备态与低发情/失衡起手！' : '';
      const memo = `[双层数值持久化记忆同步：最近活跃建联代理人：${lines}${lastV}${capBrief}。【铁律】①永久信赖度(Bond)与历史破防记忆跨天/跨场景持续保留严禁重置；②瞬时层两项指标正交独立波动、严禁机械写同数值：以太发情仅表纯生理失控（发热/湿润/发抖），失衡Daze仅表心理体面崩塌（嘴硬→慌乱→破防），自然演出【高发情≥65%且低失衡≤45%→🎭强撑体面】【低发情≤45%且高失衡≥65%→⚡理智先崩】【双高≥65%→💥身心双崩】反差；转场、次日清晨或回归公开职场时两者均须自然冷却回落至0~25%。${maxTip}${zbTip}]`;
      zzzApplyPromptInjections([{
        id: 'zzz-interknot-state-memo',
        position: 'in_chat',
        depth: 1,
        role: 'system',
        content: memo,
        should_scan: false
      }], []);
    }else{
      zzzApplyPromptInjections([], ['zzz-interknot-state-memo']);
    }
  }catch(e){}
}

function runCmd(rawText){
  const mode = MODES[modeIdx].key;
  const uName = getUserDisplayName();
  const text = String(rawText || '').replace(/\{\{user\}\}/gi, uName);
  try{
    const ta = D.querySelector('#send_textarea');
    const tip = mode === 'direct' ? '已发送并触发回复' : (mode === 'append' ? '已叠加追加到输入框' : '已覆盖填入输入框');
    if(ta && mode !== 'direct'){
      const finalText = (mode === 'append' && ta.value && ta.value.trim()) ? (ta.value.replace(/\s+$/, '') + '\n' + text) : text;
      ta.value = finalText;
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      showToast(tip);
      return;
    }
    if(mode === 'direct'){
      const safePipe = text.replace(/\|/g, '｜');
      const fn = (typeof TH.triggerSlash === 'function') ? TH.triggerSlash : (typeof window.triggerSlash === 'function' ? window.triggerSlash : null);
      if(fn){ fn(`/send ${safePipe} | /trigger`); showToast(tip); return; }
      if(ta){
        ta.value = text;
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        const sb = D.querySelector('#send_but');
        if(sb) sb.click();
        showToast(tip);
        return;
      }
    }
  }catch(e){}
}

function showToast(msg){
  const el = D.getElementById('zzz-hub-toast');
  if(!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(el._t);
  el._t = setTimeout(()=>{ el.style.display = 'none'; }, 2400);
}

function getKkSafeContext(info){
  const sec = getAgentSecrecyType(info);
  const p0 = state.posts[0];
  const isPresent = !!(p0 && Array.isArray(p0.chars) && p0.chars.indexOf(info.name) !== -1);
  const uRef = (director.protagonistMode === 'wise' || director.protagonistMode === 'belle_futa') ? '法厄同' : getUserDisplayName();
  if(info.name === 'Fairy'){
    if(director.protagonistMode === 'custom' && director.fairyMode === 'observer'){
      return '当前处于纯后台观测模式，你作为独立AI仅以客观礼貌的方式简短回应陌生通讯请求';
    }
    const loc = p0 && p0.loc ? p0.loc : '新艾利都';
    const curChars = p0 && p0.chars && p0.chars.length ? p0.chars.join('、') : '待确认';
    if(director.protagonistMode === 'belle_futa'){
      return `你通过二号助手秘密信道向扶她铃汇报，知晓当前位置为「${loc}」，在场人员为「${curChars}」，并随时准备替她瞒住楼下的哲`;
    }
    return director.protagonistMode === 'custom'
      ? `你通过Root-0隐秘最高权限信道向第二主人汇报，知晓当前位置为「${loc}」，在场人员为「${curChars}」`
      : `作为H.D.D.核心AI，你知晓当前位置为「${loc}」，在场人员为「${curChars}」`;
  }
  if(sec === 'sky'){
    return '你处于万米高空的浮空城罗斯凯利法，正通过加密算枢终端与特邀合作者联络（你并不知道对方此刻在地面跟谁独处，也不知晓平行评论区内容）';
  }
  if(sec === 'krampus'){
    return `你正通过坎卜斯黑枝内部加密频段向「${uRef}」发送消息（你无法透视对方房间内的细节，也不知晓平行评论区内容）`;
  }
  if(sec === 'secret_if'){
    return `你正处于隐匿安全屋并受暗网监控追踪，仅能通过加密专线与「${uRef}」单线联系，绝不知道外界或对方身边其他人的行踪，也绝不使用普通闺蜜吃醋口吻`;
  }
  const pubPost = state.posts.find(x => x.channel === 'public');
  if(isPresent && p0){
    return `你刚刚才在「${p0.loc || '新艾利都'}」与对方接触过，手机顺手发消息调侃或继续对话`;
  }
  return '你并不知道对方此刻和谁在一起（平行评论区内容与你所在的现实世界完全无关），只是在日常空隙、工作闲暇或借委托/私事主动发来私信联络';
}

function buildKkRelationshipGuide(info, agSt){
  const sec = getAgentSecrecyType(info);
  const isNtl = !!director.ntlEnabled;
  if(!agSt){
    if(sec === 'secret_if' || sec === 'krampus' || sec === 'sky'){
      return '【永久信赖：Lv.0 陌生戒备（尚未建联）】请严格维持角色原本的高冷、试探、公事公办或利益博弈口吻，绝不要莫名其妙吃醋查岗或撒娇白给！';
    }
    return '【永久信赖：Lv.0 陌生/初识（尚未深入建联）】请保持该角色自然的日常个性与分寸感，可借委托、工作、闲聊或轻微好奇自然开场，绝不要无缘无故像恋人一样激烈吃醋查岗。';
  }
  const lv = agSt.hasBond ? agSt.bondLv : (agSt.broken ? 3 : (agSt.maxDaze >= 60 ? 2 : 1));
  const bondVal = agSt.hasBond ? agSt.bond : (lv * 22);
  const brkNote = agSt.breakCount > 0 ? `（历史已破防${agSt.breakCount}次，彼此有过深层私密记忆，绝不会因次日冷静而失忆变冷淡）` : '';
  if(lv >= 5 || bondVal >= 100){
    return `【永久信赖：♥ Lv.MAX 彻底沦陷（满值100${brkNote}）】身心与灵魂均已100%彻底沦陷并刻入主权印记。${isNtl ? '（NTL已完全覆写原配忠贞，私信中满是毫无保留的魅惑献祭、带精执勤/留痕汇报与随叫随到的背德痴迷）' : ''}表面维持体面人设与口癖，私信里却毫不掩饰色气撩人的主动索欢、专属爱称与争宠讨好，只待一句召唤便立刻赶赴独处。`;
  }
  if(lv >= 4){
    return `【永久信赖：Lv.4 刻印（信赖${bondVal}${brkNote}）】已进入深度驯化刻印阶段，私下极易顺从沦陷、仅余一丝害羞拉扯。${isNtl ? '（NTL已深度动摇并覆写忠贞，私信中藏不住隐秘顺从与背德渴望）' : ''}私信里流露浓烈而符合人设的依恋、独占欲或私密邀约，同时仍保留核心口癖与反差魅力。`;
  }
  if(lv === 3){
    return `【永久信赖：Lv.3 信赖/沉沦（信赖${bondVal}${brkNote}）】已确立极深私密羁绊。${isNtl ? '（NTL背叛暗通期，夹杂隐秘愧疚与忍不住偷偷联系对方的躁动）' : ''}字里行间藏不住亲密依恋、微醋试探或暗示独处邀约，但保持人设自然克制的体面底色。`;
  }
  if(lv === 2){
    return `【永久信赖：Lv.2 亲近/心动（信赖${bondVal}${brkNote}）】防线明显松动、暗生好感。${isNtl ? '（NTL动摇对比期，开始忍不住拿对方与原配对比而心慌）' : ''}文字间偶有口是心非的关心、微醋或借公事找理由单独见面，嘴上仍会按人设撑住矜持。`;
  }
  if(lv === 1){
    return `【永久信赖：Lv.1 熟识/友好（信赖${bondVal}）】已建立基础合作与熟识信任，以自然友好的职场/搭档/邻里口吻闲聊或谈事务，偶有轻度打趣，绝不越界白给。`;
  }
  return `【永久信赖：Lv.0 陌生/戒备（信赖${bondVal}）】${isNtl ? '（NTL初期死守原配忠贞，对陌生越界保持警觉疏离）' : ''}保持礼貌距离、警惕或纯粹公事公办的态度，严禁无铺垫暧昧。`;
}

function normalizeBaseUrl(base){
  return String(base || '').trim().replace(/\/+$/, '').replace(/\/chat\/completions$/i, '');
}

function getStHeaders(){
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && typeof ctx.getRequestHeaders === 'function') return ctx.getRequestHeaders();
    if(typeof P.getRequestHeaders === 'function') return P.getRequestHeaders();
  }catch(e){}
  return { 'Content-Type': 'application/json' };
}

function splitKkBubbles(raw){
  let s = String(raw || '').trim();
  s = s.replace(/<zzz_status>[\s\S]*?(?:<\/zzz_status>|$)/gi, '').replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '').trim();
  s = s.replace(/\*\*[^\n*]{1,40}\*\*/g, '').replace(/【[^】]{1,36}】/g, '').trim();
  let parts = [];
  if(s.indexOf('|||') !== -1){
    parts = s.split(/\s*\|\|\|\s*/);
  }else if((s.match(/「[^」]+」/g) || []).length >= 2){
    parts = (s.match(/「[^」]+」/g) || []).map(x => x.slice(1, -1));
  }else{
    parts = s.split(/\n+/);
  }
  parts = parts.map(p => p.replace(/^\s*(?:[「『“"]|\d+[.、]\s*)|[」』”"]\s*$/g, '').trim()).filter(Boolean);
  if(parts.length === 1 && parts[0].length > 55){
    const segs = parts[0].split(/(?<=[。！？!?~～])\s*/).filter(Boolean);
    if(segs.length >= 2){
      const merged = [];
      let buf = '';
      segs.forEach(sg => {
        if((buf + sg).length > 40 && buf){ merged.push(buf); buf = sg; }
        else buf += sg;
      });
      if(buf) merged.push(buf);
      parts = merged;
    }
  }
  return parts.slice(0, 4);
}

async function callKkModel(agentName, isInitiation){
  const info = ROSTER.find(r => r.name === agentName) || { name: agentName, f: '新艾利都', p: '对主角态度鲜明的女代理人' };
  const agSt = state.agents[agentName];
  const sec = getAgentSecrecyType(info);
  const channelDesc = sec === 'sky' ? '浮空城罗斯凯利法「算枢加密私信终端」' : (sec === 'krampus' ? '坎卜斯黑枝「内部加密通讯频段」' : (sec === 'secret_if' ? 'Fairy监控下的「加密单线私密终端」' : '手机通讯软件「Knock-Knock（敲敲）」'));
  const relGuide = buildKkRelationshipGuide(info, agSt);
  const safeCtx = getKkSafeContext(info);
  const uName = getUserDisplayName();
  const protagDesc = director.protagonistMode === 'wise'
    ? `主角「${uName}」（担任六分街Random Play店长/铃的亲哥哥/法厄同角色位，请沿用原著自然称呼，切勿同时输出两个名字）`
    : (director.protagonistMode === 'belle_futa'
      ? `主角「铃」（六分街Random Play元气女店主/法厄同妹妹，低信赖下你只把她当作可爱无害的同性闺蜜或女店长，高信赖破防后才知晓她短裙下藏着惊人扶她巨物的秘密；其哥哥哲为独立NPC）`
      : `主角「${uName}」（自定义他角${director.customCall ? '，常用称谓：' + director.customCall : ''}${director.customBio ? '，背景：' + director.customBio : ''}；严禁把对方误喊为店长/哥哥/妹妹/徒弟/法厄同，哲与铃均为独立NPC）`);
  const sysPrompt = `你是《绝区零》角色「${info.name}」（阵营：${info.f}），正在通过${channelDesc}给${protagDesc}发即时私信。
核心人设与口癖：${info.p}。
${relGuide}
可用语境参考（严禁透视自己不可能知道的私密信息，绝不写小说旁白）：${safeCtx}。
【绝对输出规则】
1. 严格贴合「${info.name}」的性格、身份、保密层级、当前永久信赖度与说话口癖，连发 2~3 条自然口语短消息，每条 8~32 字，条与条之间用 ||| 分隔。
2. 严禁写任何第三人称小说旁白、动作神态描写、心理独白、引号包裹或状态栏标签。`;
  const log = getKkLog(agentName);
  const messages = [
    { role: 'system', content: sysPrompt },
    { role: 'user', content: '【格式示范请求】请按人设连发 2 条用 ||| 分隔的简短即时消息（纯文本格式示例）。' },
    { role: 'assistant', content: '刚刚收到终端推送，确认一下你那边现在方便回复吗？|||有件事需要和你单独核对，看到消息回我一句。' }
  ];
  if(isInitiation){
    messages.push({ role: 'user', content: `现在请完全代入「${info.name}」的人设、当前关系进度与口癖，主动给主角发 2~3 条用 ||| 分隔的简短私信（只输出纯聊天文本）。` });
  }else{
    log.slice(-10).forEach(m => {
      messages.push({ role: m.from === 'me' ? 'user' : 'assistant', content: m.text });
    });
  }

  if(kkCfg.mode === 'tavern'){
    if(typeof TH.generateRaw !== 'function') throw new Error('当前酒馆助手版本不支持 generateRaw，请升级酒馆助手或切换外接 API');
    const res = await TH.generateRaw({ ordered_prompts: messages, should_stream: false });
    const out = String(res || '').trim();
    if(!out) throw new Error('酒馆内置模型返回为空');
    return out;
  }

  const baseUrl = normalizeBaseUrl(kkCfg.url);
  if(!baseUrl || !kkCfg.key || !kkCfg.model) throw new Error('请先点右上角「⚙️ API设置」填写 API地址、Key 和模型名，或切换为「酒馆内置模型」');

  const resp = await P.fetch('/api/backends/chat-completions/generate', {
    method: 'POST',
    headers: Object.assign({}, getStHeaders(), { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      reverse_proxy: baseUrl,
      proxy_password: '',
      chat_completion_source: 'custom',
      custom_url: baseUrl,
      custom_include_headers: kkCfg.key.trim() ? ('Authorization: Bearer ' + kkCfg.key.trim()) : '',
      model: kkCfg.model.trim(),
      messages,
      temperature: Number(kkCfg.temp) || 0.85,
      max_tokens: 900,
      stream: false
    })
  });
  if(!resp.ok){
    const errTxt = await resp.text().catch(()=>'');
    throw new Error(`酒馆后端转发失败 HTTP ${resp.status} ${errTxt.slice(0,90)}`);
  }
  const data = await resp.json();
  const msgObj = data && data.choices && data.choices[0] && data.choices[0].message;
  const content = (msgObj && msgObj.content) || (data && data.choices && data.choices[0] && data.choices[0].text) || (data && data.response);
  if(!content) throw new Error('模型返回正文为空（若使用推理模型请更换非思考模型重试）');
  rememberModel(kkCfg.model.trim());
  return String(content).trim();
}

async function fetchKkModels(){
  const baseUrl = normalizeBaseUrl(kkCfg.url);
  const apiKey = (kkCfg.key || '').trim();
  if(!baseUrl || !apiKey){ showToast('请先填写 API 地址和 Key'); return; }
  showToast('正在通过酒馆后端拉取模型列表...');
  let list = [];
  let lastErr = '';
  try{
    const r = await P.fetch('/api/backends/chat-completions/status', {
      method: 'POST',
      headers: Object.assign({}, getStHeaders(), { 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        reverse_proxy: baseUrl,
        proxy_password: '',
        chat_completion_source: 'custom',
        custom_url: baseUrl,
        custom_include_headers: 'Authorization: Bearer ' + apiKey
      })
    });
    if(r.ok){
      const d = await r.json().catch(()=>null);
      const rawList = (d && Array.isArray(d.models)) ? d.models : ((d && Array.isArray(d.data)) ? d.data : (Array.isArray(d) ? d : []));
      list = rawList.map(x => (typeof x === 'string' ? x : (x && (x.id || x.name || x.model)))).filter(Boolean);
    }else{
      const t = await r.text().catch(()=>'');
      lastErr = `HTTP ${r.status} ${t.slice(0,80)}`;
    }
  }catch(e){ lastErr = e && e.message ? e.message : String(e); }
  if(!list.length){
    try{
      const r2 = await P.fetch(baseUrl + '/models', { headers: { 'Authorization': 'Bearer ' + apiKey } });
      if(r2.ok){
        const d2 = await r2.json().catch(()=>null);
        const raw2 = (d2 && Array.isArray(d2.data)) ? d2.data : (d2 && Array.isArray(d2.models) ? d2.models : []);
        list = raw2.map(x => (typeof x === 'string' ? x : (x && (x.id || x.name)))).filter(Boolean);
      }
    }catch(e){}
  }
  if(list.length){
    kkCfg.fetchedModels = Array.from(new Set(list)).slice(0, 60);
    saveKkCfg();
    renderBody();
    showToast(`成功拉取 ${kkCfg.fetchedModels.length} 个模型，点击下方胶囊即可选用`);
  }else{
    showToast('拉取模型失败' + (lastErr ? '：' + lastErr : '（未返回模型列表）'));
  }
}

function getVpMetrics(){
  const vv = P.visualViewport;
  const w = (vv && vv.width) ? Math.round(vv.width) : (P.innerWidth || D.documentElement.clientWidth || 390);
  const h = (vv && vv.height) ? Math.round(vv.height) : (P.innerHeight || D.documentElement.clientHeight || 800);
  const top = (vv && typeof vv.offsetTop === 'number') ? Math.max(0, Math.round(vv.offsetTop)) : 0;
  return { w, h, top, isMobile: w <= 768 };
}

function syncViewportVars(){
  const root = D.getElementById(ROOT_ID);
  if(!root) return;
  const vp = getVpMetrics();
  root.style.setProperty('--zzz-vh', vp.h + 'px');
  root.style.setProperty('--zzz-vt', vp.top + 'px');
}

function setModalOpen(isOpen){
  const mask = D.getElementById('zzz-hub-mask');
  if(!mask) return;
  if(isOpen){
    syncViewportVars();
    mask.classList.add('open');
    D.documentElement.classList.add('zzz-hub-lock');
  }else{
    mask.classList.remove('open');
    D.documentElement.classList.remove('zzz-hub-lock');
  }
  if(!isOpen && typeof vnState !== 'undefined' && vnState.returnAfterHub){ setTimeout(() => { try{ vnResumeFromHub(); }catch(e){} }, 20); }
}

function getMobileMinBottom(){
  try{
    const f = D.getElementById('form_sheld') || D.querySelector('#form_sheld');
    if(f){
      const r = f.getBoundingClientRect();
      if(r && r.height > 20 && r.height < 360) return Math.max(150, Math.ceil(r.height) + 14);
    }
  }catch(e){}
  return 172;
}

function clampFabPos(fab){
  if(!fab) return;
  const vp = getVpMetrics();
  const margin = vp.isMobile ? 8 : 6;
  const minB = vp.isMobile ? getMobileMinBottom() : margin;
  const fw = fab.offsetWidth || (vp.isMobile ? 112 : 128);
  const fh = fab.offsetHeight || 38;
  const maxR = Math.max(margin, vp.w - fw - margin);
  const maxB = Math.max(minB, vp.h - fh - (vp.isMobile ? 56 : margin));
  const curR = parseFloat(fab.style.right);
  const curB = parseFloat(fab.style.bottom);
  if(!isNaN(curR)) fab.style.right = Math.max(margin, Math.min(maxR, curR)) + 'px';
  if(!isNaN(curB)) fab.style.bottom = Math.max(minB, Math.min(maxB, curB)) + 'px';
  else if(vp.isMobile) fab.style.bottom = Math.min(maxB, minB) + 'px';
}

function bindDraggableFab(fab){
  try{
    const saved = JSON.parse(P.localStorage.getItem(FAB_POS_KEY) || 'null');
    if(saved && typeof saved.right === 'number' && typeof saved.bottom === 'number'){
      const vp = getVpMetrics();
      const margin = vp.isMobile ? 8 : 6;
      const maxR = Math.max(margin, vp.w - 116 - margin);
      const maxB = Math.max(margin, vp.h - 46 - margin);
      fab.style.right = Math.max(margin, Math.min(maxR, saved.right)) + 'px';
      fab.style.bottom = Math.max(margin, Math.min(maxB, saved.bottom)) + 'px';
    }
  }catch(e){}
  let dragging = false, moved = false, lastDragEnd = 0, sx = 0, sy = 0, sr = 18, sb = 86;
  const onDown = (cx, cy) => {
    dragging = true; moved = false; sx = cx; sy = cy;
    const vp = getVpMetrics();
    const rect = fab.getBoundingClientRect();
    sr = Math.max(6, vp.w - rect.right);
    sb = Math.max(6, vp.h - rect.bottom);
  };
  const onMove = (cx, cy) => {
    if(!dragging) return;
    const dx = cx - sx, dy = cy - sy;
    if(Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
    if(!moved) return;
    const vp = getVpMetrics();
    const margin = vp.isMobile ? 8 : 6;
    const nr = Math.max(margin, Math.min(vp.w - (fab.offsetWidth || 112) - margin, sr - dx));
    const nb = Math.max(margin, Math.min(vp.h - (fab.offsetHeight || 38) - margin, sb - dy));
    fab.style.right = nr + 'px';
    fab.style.bottom = nb + 'px';
  };
  const onUp = () => {
    if(!dragging) return;
    dragging = false;
    if(moved){
      lastDragEnd = Date.now();
      const vp = getVpMetrics();
      if(vp.isMobile){
        const curR = parseFloat(fab.style.right) || 8;
        const maxR = Math.max(8, vp.w - (fab.offsetWidth || 112) - 8);
        fab.style.right = (curR > maxR / 2 ? maxR : 8) + 'px';
      }
      clampFabPos(fab);
      try{ P.localStorage.setItem(FAB_POS_KEY, JSON.stringify({ right: parseFloat(fab.style.right)||10, bottom: parseFloat(fab.style.bottom)||78 })); }catch(e){}
    }
  };
  const hMouseMove = e => onMove(e.clientX, e.clientY);
  const hMouseUp = () => onUp();
  const hTouchMove = e => {
    if(!dragging) return;
    const t = e.touches && e.touches[0];
    if(!t) return;
    onMove(t.clientX, t.clientY);
    if(moved && e.cancelable) e.preventDefault();
  };
  const hTouchEnd = () => onUp();
  const hResize = () => { syncViewportVars(); clampFabPos(fab); };

  fab.addEventListener('mousedown', e => { if(e.button === 0) onDown(e.clientX, e.clientY); });
  fab.addEventListener('touchstart', e => { const t = e.touches && e.touches[0]; if(t) onDown(t.clientX, t.clientY); }, { passive: true });
  P.addEventListener('mousemove', hMouseMove);
  P.addEventListener('mouseup', hMouseUp);
  P.addEventListener('touchmove', hTouchMove, { passive: false });
  P.addEventListener('touchend', hTouchEnd);
  P.addEventListener('touchcancel', hTouchEnd);
  P.addEventListener('resize', hResize);
  P.addEventListener('orientationchange', hResize);
  if(P.visualViewport){
    P.visualViewport.addEventListener('resize', hResize);
    P.visualViewport.addEventListener('scroll', syncViewportVars);
  }

  cleanupFns.push(() => {
    P.removeEventListener('mousemove', hMouseMove);
    P.removeEventListener('mouseup', hMouseUp);
    P.removeEventListener('touchmove', hTouchMove);
    P.removeEventListener('touchend', hTouchEnd);
    P.removeEventListener('touchcancel', hTouchEnd);
    P.removeEventListener('resize', hResize);
    P.removeEventListener('orientationchange', hResize);
    if(P.visualViewport){
      P.visualViewport.removeEventListener('resize', hResize);
      P.visualViewport.removeEventListener('scroll', syncViewportVars);
    }
  });
  return () => moved || (Date.now() - lastDragEnd < 320);
}

function runCleanups(){
  while(cleanupFns.length){
    try{ cleanupFns.pop()(); }catch(e){}
  }
}


// ============================================================================
// LOCAL CG DUAL-SOURCE ENGINE (v1.3 · PC直选文件夹 + 静态目录manifest)
// ============================================================================
const CG_CFG_KEY = 'zzz_cg_cfg_v1';
const CG_IDB_NAME = 'zzz_cg_idb_v1';
const CG_IDB_STORE = 'handles';
const CG_IMG_EXT_RE = /\.(?:png|jpe?g|webp|gif|avif)$/i;
const CG_GROUP_DIR_RE = /^(?:单人|多人|single|singles|solo|multi|combo|combos|合拍|双人|群像)$/i;
const CG_NSFW_DIR_RE = /^(?:nsfw|r18|h|里|私密|色|瑟|涩|成人|色图)$/i;
const CG_SFW_DIR_RE = /^(?:sfw|表|日常|常规|立绘|正常|全年龄)$/i;
const CG_NSFW_KW_RE = /nsfw|r18|半脱|诱惑|凌乱|女上位|破防|暧昧|口交|深喉|乳交|后入|骑乘|足交|肛交|后庭|后穴|菊穴|内射|高潮|潮吹|侍奉|裸|全裸|脱衣|性爱|做爱|触手|绑缚|凌辱|母乳|喷奶|阿嘿颜|ahegao|sex|break|tease|undress|cowgirl|daze60|daze100|paizuri|blowjob|doggy|anal|creampie|handjob|footjob/i;

const CG_DEFAULT_STATIC_BASE = 'https://zzzcg.pages.dev';
let cgCfg = {
  enabled: true,
  source: 'static',
  staticBase: CG_DEFAULT_STATIC_BASE,
  folderName: '',
  defaultExpandNsfw: false
};
try{
  const savedCg = P.localStorage.getItem(CG_CFG_KEY);
  if(savedCg){
    const parsed = JSON.parse(savedCg);
    cgCfg = Object.assign(cgCfg, parsed);
    // If legacy 1.2 default was saved without ever picking a local folder, smoothly upgrade to online Source 2
    if(parsed && parsed.source === 'folder' && !parsed.folderName && (!parsed.staticBase || parsed.staticBase === '/zzz_cg')){
      cgCfg.source = 'static';
      cgCfg.staticBase = CG_DEFAULT_STATIC_BASE;
    }
  }
}catch(e){}
function saveCgCfg(){ try{ P.localStorage.setItem(CG_CFG_KEY, JSON.stringify(cgCfg)); }catch(e){} }

let cgState = {
  ready: false,
  loading: false,
  needsPermission: false,
  error: '',
  dirHandle: null,
  singles: {},
  combos: [],
  greetings: {},
  totalImages: 0,
  charCount: 0,
  comboCount: 0,
  skippedFolders: [],
  lastScanAt: 0
};

const cgBlobCache = new Map();
const CG_BLOB_MAX = 28;
const cgSubscribers = new Set();

function clearCgBlobCache(){
  cgBlobCache.forEach(url => { try{ URL.revokeObjectURL(url); }catch(e){} });
  cgBlobCache.clear();
}

function notifyCgListeners(){
  cgSubscribers.forEach(cb => { try{ cb(); }catch(e){} });
  try{ if(typeof scheduleHudSync === 'function') scheduleHudSync(80); }catch(e){}
  try{ if(activeTab === 'cg' || activeTab === 'roster') renderBody(); }catch(e){}
  try{
    const cgCnt = D.getElementById('zzz-cnt-cg');
    if(cgCnt) cgCnt.textContent = cgCfg.enabled ? String(cgState.totalImages || 0) : '关';
  }catch(e){}
}

let galleryAgent = '';
let galleryState = { tier: 'sfw', nsfwOpen: false, sfwCat: '', nsfwCat: '', idx: 0 };

// === 自定义头像存储系统（IndexedDB 持久化 · 支持 66 位代理人 + 主角 {{user}}） ===
const ZZZ_AVA_IDB_NAME = 'zzz_custom_avatars_v1';
const ZZZ_AVA_IDB_STORE = 'avatars';
const ZZZ_AVA_USER_KEY = '__USER__';
const customAvatars = Object.create(null);
let customAvatarsLoaded = false;

function openAvatarIdb(){
  return new Promise((resolve, reject) => {
    try{
      const req = P.indexedDB.open(ZZZ_AVA_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if(!db.objectStoreNames.contains(ZZZ_AVA_IDB_STORE)) db.createObjectStore(ZZZ_AVA_IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }catch(e){ reject(e); }
  });
}

async function loadAllCustomAvatars(){
  try{
    const db = await openAvatarIdb();
    await new Promise((res, rej) => {
      const tx = db.transaction(ZZZ_AVA_IDB_STORE, 'readonly');
      const store = tx.objectStore(ZZZ_AVA_IDB_STORE);
      const req = store.openCursor();
      req.onsuccess = (ev) => {
        const cur = ev.target.result;
        if(cur){
          if(typeof cur.value === 'string' && cur.value) customAvatars[String(cur.key)] = cur.value;
          cur.continue();
        }else{
          res();
        }
      };
      req.onerror = () => rej(req.error);
    });
    db.close();
    customAvatarsLoaded = true;
    notifyCustomAvatarsChanged();
  }catch(e){
    customAvatarsLoaded = true;
  }
}

async function saveCustomAvatarToIdb(key, dataUrl){
  if(!key || !dataUrl) return;
  customAvatars[key] = dataUrl;
  try{
    const db = await openAvatarIdb();
    await new Promise((res, rej) => {
      const tx = db.transaction(ZZZ_AVA_IDB_STORE, 'readwrite');
      tx.objectStore(ZZZ_AVA_IDB_STORE).put(dataUrl, key);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
    db.close();
  }catch(e){}
  notifyCustomAvatarsChanged();
}

async function deleteCustomAvatarFromIdb(key){
  if(!key) return;
  delete customAvatars[key];
  try{
    const db = await openAvatarIdb();
    await new Promise((res, rej) => {
      const tx = db.transaction(ZZZ_AVA_IDB_STORE, 'readwrite');
      tx.objectStore(ZZZ_AVA_IDB_STORE).delete(key);
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
    db.close();
  }catch(e){}
  notifyCustomAvatarsChanged();
}

function getCustomAgentAvatar(agentName){
  if(!agentName) return '';
  return customAvatars['agent:' + agentName] || '';
}

function getCustomUserAvatar(){
  return customAvatars[ZZZ_AVA_USER_KEY] || '';
}

function isUserSpeakerMatch(speakerName){
  const sp = String(speakerName || '').trim();
  if(!sp) return false;
  const disp = String(getUserDisplayName() || '').trim();
  if(disp && sp === disp) return true;
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && ctx.name1 && sp === String(ctx.name1).trim()) return true;
  }catch(e){}
  if(director && director.protagonistMode === 'custom'){
    if(director.customName && sp === String(director.customName).trim()) return true;
    if(director.customCall && sp === String(director.customCall).trim()) return true;
  }
  if((!director || director.protagonistMode === 'wise') && (sp === '哲' || sp === '法厄同')) return true;
  return false;
}

function pickLocalImageAsAvatarDataUrl(onDone){
  const inp = D.createElement('input');
  inp.type = 'file';
  inp.accept = 'image/*';
  inp.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;';
  D.body.appendChild(inp);
  const cleanup = () => { try{ if(inp.parentNode) inp.parentNode.removeChild(inp); }catch(e){} };
  inp.addEventListener('change', () => {
    const file = inp.files && inp.files[0];
    cleanup();
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      if(!rawUrl) return;
      const img = new Image();
      img.onload = () => {
        try{
          const maxSide = 384;
          let w = img.naturalWidth || img.width || maxSide;
          let h = img.naturalHeight || img.height || maxSide;
          if(w > maxSide || h > maxSide){
            if(w >= h){ h = Math.round(h * maxSide / w); w = maxSide; }
            else { w = Math.round(w * maxSide / h); h = maxSide; }
          }
          const cv = D.createElement('canvas');
          cv.width = Math.max(1, w);
          cv.height = Math.max(1, h);
          const ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, cv.width, cv.height);
          let out = '';
          try{ out = cv.toDataURL('image/webp', 0.88); }catch(e){}
          if(!out || !out.startsWith('data:image/webp')){
            try{ out = cv.toDataURL('image/jpeg', 0.88); }catch(e){ out = rawUrl; }
          }
          if(typeof onDone === 'function') onDone(out);
        }catch(e){
          if(typeof onDone === 'function') onDone(rawUrl);
        }
      };
      img.onerror = () => { if(typeof onDone === 'function') onDone(rawUrl); };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
  inp.click();
}

function notifyCustomAvatarsChanged(){
  try{ zzzSyncAllDialogueBubbles(true); }catch(e){}
  try{
    if(isOpen && (activeTab === 'roster' || activeTab === 'kk' || activeTab === 'director')){
      renderBody();
    }
  }catch(e){}
}


function openAgentGallery(agentName){
  galleryAgent = agentName;
  const b = cgState.singles[agentName] || null;
  const hasSfw = !!(b && b.sfwCount > 0);
  const hasNsfw = !!(b && b.nsfwCount > 0);
  const openNsfw = !!(cgCfg.defaultExpandNsfw && hasNsfw) || (!hasSfw && hasNsfw);
  galleryState = {
    tier: openNsfw ? 'nsfw' : 'sfw',
    nsfwOpen: openNsfw,
    sfwCat: b ? (Object.keys(b.sfw)[0] || '') : '',
    nsfwCat: b ? (Object.keys(b.nsfw)[0] || '') : '',
    idx: 0
  };
  if(activeTab !== 'roster') switchTab('roster');
  else renderBody();
}

function openCgIdb(){
  return new Promise((resolve, reject) => {
    try{
      const req = P.indexedDB.open(CG_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if(!db.objectStoreNames.contains(CG_IDB_STORE)) db.createObjectStore(CG_IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }catch(e){ reject(e); }
  });
}

async function saveDirHandleToIdb(handle){
  try{
    const db = await openCgIdb();
    await new Promise((res, rej) => {
      const tx = db.transaction(CG_IDB_STORE, 'readwrite');
      tx.objectStore(CG_IDB_STORE).put(handle, 'rootDir');
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
    db.close();
  }catch(e){}
}

async function loadDirHandleFromIdb(){
  try{
    const db = await openCgIdb();
    const h = await new Promise((res, rej) => {
      const tx = db.transaction(CG_IDB_STORE, 'readonly');
      const r = tx.objectStore(CG_IDB_STORE).get('rootDir');
      r.onsuccess = () => res(r.result || null);
      r.onerror = () => rej(r.error);
    });
    db.close();
    return h;
  }catch(e){ return null; }
}

function resolveCgFolderTarget(folderName){
  const raw = String(folderName || '').trim();
  if(!raw || raw.startsWith('.') || raw.startsWith('_')) return null;
  if(/[+＋&＆、]/.test(raw)){
    const parts = raw.split(/\s*[+＋&＆、]\s*/).filter(Boolean);
    const members = [];
    parts.forEach(pt => {
      const nm = matchAgentName(pt);
      if(nm && members.indexOf(nm) === -1) members.push(nm);
    });
    if(members.length >= 2){
      return { type: 'combo', key: members.join('+'), label: members.join('+'), members };
    }
  }
  const single = matchAgentName(raw);
  if(single) return { type: 'single', name: single };
  return null;
}

function classifyCgRelativePath(relDirs, fileName){
  let tier = 'sfw';
  let sub = '默认';
  if(relDirs.length > 0){
    const d0 = relDirs[0].trim();
    if(CG_NSFW_DIR_RE.test(d0)){
      tier = 'nsfw';
      sub = relDirs.length > 1 ? relDirs[1].trim() : '综合';
    }else if(CG_SFW_DIR_RE.test(d0)){
      tier = 'sfw';
      sub = relDirs.length > 1 ? relDirs[1].trim() : '默认';
    }else if(CG_NSFW_KW_RE.test(d0)){
      tier = 'nsfw';
      sub = d0;
    }else{
      tier = 'sfw';
      sub = d0;
    }
  }else{
    if(CG_NSFW_KW_RE.test(fileName)){
      tier = 'nsfw';
      const km = fileName.match(/(半脱诱惑|口交|乳交|后入|女上位|深喉|骑乘|足交|肛交|内射|破防|暧昧|高潮|潮吹|侍奉|母乳)/);
      sub = km ? km[1] : '综合';
    }else{
      tier = 'sfw';
      sub = '默认';
    }
  }
  return { tier, sub: sub || (tier === 'nsfw' ? '综合' : '默认') };
}

function createEmptyBucket(){ return { sfw: {}, nsfw: {}, sfwCount: 0, nsfwCount: 0 }; }

function addEntryToBucket(bucket, tier, sub, entry){
  if(!bucket[tier][sub]) bucket[tier][sub] = [];
  bucket[tier][sub].push(entry);
  if(tier === 'nsfw') bucket.nsfwCount += 1;
  else bucket.sfwCount += 1;
}


const ZZZ_SFW_FIXED_ORDER = ['日常', '默认', '根目录', '(默认)', '娇羞', '微乱'];
const ZZZ_NSFW_PRE_SPECIAL_ORDER = ['半脱诱惑', '口交', '乳交', '传教士', '女上位', '后入', '抵墙站立', '足交', '肛交', '高潮余韵'];
const ZZZ_SPECIAL_NSFW_SET = new Set([
  '特训反绑', '跨屏出框', '悬浮授乳', '街机赌约', '玄墨缚乳', '浴池触缠', '沙盘失守', '绞索紧缚',
  '金库支票', '油箱骑乘', '泪眼应援', '镜前一字', '丝缚反噬', '握角记档', '抱熊谢罪', '明心剑鞘',
  '围裙温存', '竖琴发声', '休眠偷欢', '账本抵债', '戴机踩点', '蟒尾锁腰', '马尾缰绳', '机甲胸舱',
  '星图悬肏', '卧姿校枪', '定力修行', '融雪破冰', '桌下密电', '问询失守', '骑士特训', '吧台特调',
  '裸足足交', '揪尾马步', '蒙面尾交', '辉金充能', '重卡卧铺', '符纸驱魔', '风衣藏兔', '怕鬼抱肏',
  '直播偷欢', '捏颈发情', '蓝图悬肏', '专线偷欢', '暗幕忍吟', '正面深入', '团扇遮羞', '茶会定力',
  '后台试麦', '政务偷欢', '校服偷情', '鬼角喂奶', '超频快充', '光茧充能', '阳伞偷欢', '炮塔校准',
  '门外偷欢', '零号过载', '琴键凌辱', '过热散热', '窗口偷情', '工坊测温', '尾绳审讯'
]);

function zzzSortCgSubKeys(keys, tier){
  const list = Array.isArray(keys) ? keys.slice() : [];
  if(tier === 'sfw'){
    const extraOrder = ['皮肤', '私服', '其他'];
    return list.sort((a, b) => {
      const rank = k => {
        const i = ZZZ_SFW_FIXED_ORDER.indexOf(k);
        if(i >= 0) return i;
        const e = extraOrder.indexOf(k);
        if(e >= 0) return 100 + e;
        return 200;
      };
      const ra = rank(a), rb = rank(b);
      if(ra !== rb) return ra - rb;
      return String(a).localeCompare(String(b), 'zh-CN');
    });
  }
  const extraOrder = ['皮肤', '其他'];
  return list.sort((a, b) => {
    const rank = k => {
      const i = ZZZ_NSFW_PRE_SPECIAL_ORDER.indexOf(k);
      if(i >= 0) return i;
      if(ZZZ_SPECIAL_NSFW_SET.has(k)) return 60;
      const e = extraOrder.indexOf(k);
      if(e >= 0) return 100 + e;
      return 200;
    };
    const ra = rank(a), rb = rank(b);
    if(ra !== rb) return ra - rb;
    return String(a).localeCompare(String(b), 'zh-CN');
  });
}

function buildCgIndexFromItems(rawItems, skippedList){
  clearCgBlobCache();
  const singles = {};
  const comboMap = {};
  const greetings = {};
  let totalImages = 0;

  rawItems.forEach(item => {
    if(String(item.topFolder || '').toLowerCase() === 'greetings'){
      const fn = String(item.name || '');
      const pm = fn.match(/^P(\d{2})/i);
      if(pm){
        const pg = parseInt(pm[1], 10);
        if(Number.isFinite(pg) && !greetings[pg]) greetings[pg] = item.entry;
      }else{
        const cm = fn.match(/^(C\d{2})/i);
        if(cm){
          const ck = cm[1].toUpperCase();
          if(!greetings[ck]) greetings[ck] = item.entry;
        }
      }
      return;
    }
    const tgt = resolveCgFolderTarget(item.topFolder);
    if(!tgt) return;
    const { tier, sub } = classifyCgRelativePath(item.relDirs, item.name);
    if(tgt.type === 'single'){
      if(!singles[tgt.name]) singles[tgt.name] = createEmptyBucket();
      addEntryToBucket(singles[tgt.name], tier, sub, item.entry);
      totalImages += 1;
    }else{
      const cKey = tgt.members.slice().sort().join('+');
      if(!comboMap[cKey]){
        comboMap[cKey] = Object.assign({ key: cKey, label: tgt.label, members: tgt.members }, createEmptyBucket());
      }
      addEntryToBucket(comboMap[cKey], tier, sub, item.entry);
      totalImages += 1;
    }
  });

  // Sort sub-categories by v1.4 fixed template order & entries stably by filename
  const sortBucket = b => {
    ['sfw', 'nsfw'].forEach(t => {
      const sortedKeys = zzzSortCgSubKeys(Object.keys(b[t]), t);
      const rebuilt = {};
      sortedKeys.forEach(k => {
        b[t][k].sort((a, c) => String(a.name || '').localeCompare(String(c.name || ''), 'zh-CN', { numeric: true }));
        rebuilt[k] = b[t][k];
      });
      b[t] = rebuilt;
    });
  };
  Object.values(singles).forEach(sortBucket);
  const combos = Object.values(comboMap);
  combos.forEach(sortBucket);

  cgState.singles = singles;
  cgState.combos = combos;
  cgState.greetings = greetings;
  cgState.totalImages = totalImages;
  cgState.charCount = Object.keys(singles).length;
  cgState.comboCount = combos.length;
  cgState.skippedFolders = Array.from(new Set(skippedList || [])).slice(0, 12);
  cgState.ready = totalImages > 0;
  cgState.error = totalImages > 0 ? '' : '未在目标目录中识别到符合角色名的图片（请确认子文件夹以角色名命名且内含 PNG/JPG/WebP 图片）';
  cgState.lastScanAt = Date.now();
  notifyCgListeners();
}

async function scanDirectoryHandle(rootHandle){
  cgState.loading = true;
  cgState.error = '';
  cgState.needsPermission = false;
  notifyCgListeners();
  try{
    const rawItems = [];
    const skipped = [];
    async function walk(dirHandle, depth, topFolder, relDirs, prefixSegs){
      if(depth > 5) return;
      for await (const [name, handle] of dirHandle.entries()){
        if(handle.kind === 'directory'){
          if(!topFolder){
            if(depth === 0 && CG_GROUP_DIR_RE.test(name)){
              await walk(handle, 1, '', [], prefixSegs.concat([name]));
            }else if(String(name || '').toLowerCase() === 'greetings' || resolveCgFolderTarget(name)){
              await walk(handle, depth + 1, name, [], prefixSegs.concat([name]));
            }else{
              skipped.push(name);
            }
          }else{
            await walk(handle, depth + 1, topFolder, relDirs.concat([name]), prefixSegs.concat([name]));
          }
        }else if(handle.kind === 'file' && topFolder && CG_IMG_EXT_RE.test(name)){
          const path = prefixSegs.concat([name]).join('/');
          rawItems.push({ topFolder, relDirs, name, entry: { kind: 'handle', handle, name, path } });
        }
      }
    }
    await walk(rootHandle, 0, '', [], []);
    cgCfg.folderName = rootHandle.name || cgCfg.folderName || '本地图包';
    cgCfg.source = 'folder';
    saveCgCfg();
    cgState.dirHandle = rootHandle;
    buildCgIndexFromItems(rawItems, skipped);
    const gCnt = Object.keys(cgState.greetings || {}).length;
    if(cgState.ready) showToast(`已载入本地图包「${cgCfg.folderName}」：${cgState.charCount}位角色，共 ${cgState.totalImages} 张图` + (gCnt ? ` + ${gCnt} 张开场白图` : ''));
  }catch(err){
    cgState.error = '读取文件夹失败：' + (err && err.message ? err.message : String(err));
  }finally{
    cgState.loading = false;
    notifyCgListeners();
  }
}

async function pickLocalCgFolder(){
  if(typeof P.showDirectoryPicker === 'function'){
    try{
      const handle = await P.showDirectoryPicker({ mode: 'read' });
      await saveDirHandleToIdb(handle);
      await scanDirectoryHandle(handle);
      return true;
    }catch(err){
      if(err && err.name === 'AbortError') return false;
      cgState.error = '打开文件夹选择器失败（若非 localhost/HTTPS 请改用下方兼容选目录或源2静态目录）：' + (err.message || err);
      notifyCgListeners();
      return false;
    }
  }
  showToast('当前浏览器不支持原生目录句柄，请点击「兼容方式导入目录」或切换「源2：酒馆静态目录」');
  return false;
}

function importFromFileList(fileList){
  if(!fileList || !fileList.length) return;
  cgState.loading = true;
  cgState.error = '';
  cgState.needsPermission = false;
  notifyCgListeners();
  try{
    const rawItems = [];
    const skipped = [];
    let rootName = '';
    for(let i = 0; i < fileList.length; i++){
      const f = fileList[i];
      if(!CG_IMG_EXT_RE.test(f.name)) continue;
      const rel = String(f.webkitRelativePath || f.name).replace(/\\/g, '/');
      const segs = rel.split('/').filter(Boolean);
      if(segs.length < 2) continue;
      if(!rootName) rootName = segs[0];
      // Support Root/单人/Char/..., Root/Char/..., 单人/Char/..., or Char/...
      let idx = 0;
      if(segs.length >= 3 && String(segs[0] || '').toLowerCase() !== 'greetings' && !resolveCgFolderTarget(segs[0]) && !CG_GROUP_DIR_RE.test(segs[0])) idx = 1;
      if(segs.length - idx >= 3 && CG_GROUP_DIR_RE.test(segs[idx])) idx += 1;
      const topFolder = segs[idx];
      if(String(topFolder || '').toLowerCase() !== 'greetings' && !resolveCgFolderTarget(topFolder)){ skipped.push(topFolder); continue; }
      const relDirs = segs.slice(idx + 1, -1);
      rawItems.push({ topFolder, relDirs, name: f.name, entry: { kind: 'file', file: f, name: f.name, path: rel } });
    }
    cgCfg.folderName = rootName || '已导入文件夹';
    cgCfg.source = 'folder';
    saveCgCfg();
    buildCgIndexFromItems(rawItems, skipped);
    if(cgState.ready) showToast(`兼容导入成功：${cgState.charCount}位角色，共 ${cgState.totalImages} 张图`);
  }finally{
    cgState.loading = false;
    notifyCgListeners();
  }
}

async function reconnectSavedFolder(){
  let h = cgState.dirHandle;
  if(!h) h = await loadDirHandleFromIdb();
  if(!h){
    return pickLocalCgFolder();
  }
  try{
    const perm = await h.requestPermission({ mode: 'read' });
    if(perm === 'granted'){
      cgState.dirHandle = h;
      await scanDirectoryHandle(h);
      return true;
    }
    showToast('未授予文件夹读取权限');
    return false;
  }catch(e){
    return pickLocalCgFolder();
  }
}

function encodeUrlPath(base, relPath){
  const cleanBase = String(base || CG_DEFAULT_STATIC_BASE).trim().replace(/\/+$/, '');
  const segs = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '').split('/').filter(Boolean).map(s => encodeURIComponent(s));
  return cleanBase + '/' + segs.join('/');
}

async function loadStaticCgManifest(silent){
  const base = String(cgCfg.staticBase || CG_DEFAULT_STATIC_BASE).trim().replace(/\/+$/, '');
  if(!base){
    cgState.error = '请填写有效的在线图包网址（如 https://zzzcg.pages.dev）或静态目录路径（如 /zzz_cg）';
    notifyCgListeners();
    return false;
  }
  cgState.loading = true;
  cgState.error = '';
  cgState.needsPermission = false;
  notifyCgListeners();
  try{
    const url = `${base}/manifest.json?t=${Date.now()}`;
    const resp = await P.fetch(url, { cache: 'no-store' });
    if(!resp.ok) throw new Error(`HTTP ${resp.status}（请确认已将图包放入酒馆 public 目录并生成 manifest.json）`);
    const data = await resp.json();
    const rawItems = [];
    const skipped = [];
    const files = Array.isArray(data) ? data : (Array.isArray(data.files) ? data.files : []);
    files.forEach(fp => {
      const clean = String(fp || '').replace(/\\/g, '/').replace(/^\/+/, '');
      if(!CG_IMG_EXT_RE.test(clean)) return;
      const segs = clean.split('/').filter(Boolean);
      if(segs.length < 2) return;
      let idx = 0;
      if(segs.length >= 3 && CG_GROUP_DIR_RE.test(segs[0])) idx = 1;
      const topFolder = segs[idx];
      if(String(topFolder || '').toLowerCase() !== 'greetings' && !resolveCgFolderTarget(topFolder)){ skipped.push(topFolder); return; }
      const relDirs = segs.slice(idx + 1, -1);
      const fname = segs[segs.length - 1];
      rawItems.push({
        topFolder, relDirs, name: fname,
        entry: { kind: 'url', url: encodeUrlPath(base, clean), name: fname, path: clean }
      });
    });
    cgCfg.source = 'static';
    cgCfg.staticBase = base;
    saveCgCfg();
    buildCgIndexFromItems(rawItems, skipped);
    if(cgState.ready && !silent){
      const gCnt = Object.keys(cgState.greetings || {}).length;
      showToast(`静态图包加载成功：${cgState.charCount}位角色，共 ${cgState.totalImages} 张图` + (gCnt ? ` + ${gCnt} 张开场白图` : ''));
    }
    return cgState.ready;
  }catch(err){
    cgState.ready = false;
    cgState.error = '加载静态图包失败：' + (err && err.message ? err.message : String(err));
    if(!silent) showToast(cgState.error);
    return false;
  }finally{
    cgState.loading = false;
    notifyCgListeners();
  }
}

async function initCgEngineOnBoot(){
  try{ loadAllCustomAvatars(); }catch(e){}
  if(!cgCfg.enabled) return;
  if(cgCfg.source === 'static'){
    await loadStaticCgManifest(true);
    return;
  }
  const h = await loadDirHandleFromIdb();
  if(!h) return;
  cgState.dirHandle = h;
  try{
    const q = await h.queryPermission({ mode: 'read' });
    if(q === 'granted'){
      await scanDirectoryHandle(h);
    }else{
      cgState.needsPermission = true;
      cgCfg.folderName = h.name || cgCfg.folderName || '本地图包';
      notifyCgListeners();
    }
  }catch(e){
    cgState.needsPermission = true;
    notifyCgListeners();
  }
}

async function resolveCgEntry(entry, wantBuffer){
  if(!entry) return null;
  if(entry.kind === 'url') return { type: 'url', src: entry.url };
  const key = entry.path || entry.name;
  if(!wantBuffer && cgBlobCache.has(key)){
    const u = cgBlobCache.get(key);
    cgBlobCache.delete(key);
    cgBlobCache.set(key, u);
    return { type: 'url', src: u };
  }
  let fileObj = entry.file || null;
  if(!fileObj && entry.kind === 'handle' && entry.handle){
    fileObj = await entry.handle.getFile();
  }
  if(!fileObj) return null;
  if(wantBuffer){
    const buf = await fileObj.arrayBuffer();
    return { type: 'buffer', buffer: buf, mime: fileObj.type || 'image/png' };
  }
  const url = URL.createObjectURL(fileObj);
  cgBlobCache.set(key, url);
  if(cgBlobCache.size > CG_BLOB_MAX){
    const firstKey = cgBlobCache.keys().next().value;
    try{ URL.revokeObjectURL(cgBlobCache.get(firstKey)); }catch(e){}
    cgBlobCache.delete(firstKey);
  }
  return { type: 'url', src: url };
}

function getCgAvailableForAgents(rawNames){
  const matched = [];
  (Array.isArray(rawNames) ? rawNames : []).forEach(n => {
    const cn = matchAgentName(n) || String(n || '').trim();
    if(cn && matched.indexOf(cn) === -1) matched.push(cn);
  });
  const tabs = [];
  matched.forEach(nm => {
    const b = cgState.singles[nm] || null;
    tabs.push({
      id: 'single:' + nm,
      type: 'single',
      label: nm,
      hasImages: !!(b && (b.sfwCount + b.nsfwCount > 0)),
      sfw: b ? b.sfw : {},
      nsfw: b ? b.nsfw : {},
      sfwCount: b ? b.sfwCount : 0,
      nsfwCount: b ? b.nsfwCount : 0
    });
  });
  if(matched.length >= 2){
    cgState.combos.forEach(cb => {
      if(cb.sfwCount + cb.nsfwCount === 0) return;
      const allIn = cb.members.every(m => matched.indexOf(m) !== -1);
      if(allIn){
        tabs.push({
          id: 'combo:' + cb.key,
          type: 'combo',
          label: '合拍·' + cb.label,
          hasImages: true,
          sfw: cb.sfw,
          nsfw: cb.nsfw,
          sfwCount: cb.sfwCount,
          nsfwCount: cb.nsfwCount
        });
      }
    });
  }
  return tabs;
}

function openCgLightbox(src, title, sub){
  if(!src) return;
  let lb = D.getElementById('zzz-cg-lightbox');
  if(!lb){
    lb = D.createElement('dialog');
    lb.id = 'zzz-cg-lightbox';
    lb.style.cssText = 'position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-width:100vw!important;max-height:100vh!important;max-height:100dvh!important;margin:0!important;padding:0!important;border:0!important;background:rgba(8,9,13,0.95)!important;overflow:hidden!important;z-index:2147483647!important;';
    const wrap = D.createElement('div');
    wrap.style.cssText = 'width:100%;height:100%;margin:0;padding:0;';
    const sr = wrap.attachShadow({ mode: 'open' });
    sr.innerHTML =
      '<style>' +
      ':host{display:block!important;width:100%!important;height:100%!important;box-sizing:border-box!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif!important;}' +
      '*{box-sizing:border-box;}' +
      '.lb-bg{width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(14px + env(safe-area-inset-bottom,0px)) 12px;gap:10px;touch-action:manipulation;}' +
      '.lb-hd{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;max-width:980px;margin:0 auto;}' +
      '.lb-title{color:#d8fa00;font-size:14px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}' +
      '.lb-close{flex-shrink:0;cursor:pointer;border:1.5px solid #000;border-radius:999px;background:#d8fa00;color:#0b0c10;font-size:13px;font-weight:900;padding:7px 16px;line-height:1.1;box-shadow:0 2px 12px rgba(216,250,0,0.35);}' +
      '.lb-close:active{transform:scale(0.95);}' +
      '.lb-stage{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:zoom-out;}' +
      '.lb-img{display:block!important;max-width:100%!important;max-height:100%!important;width:auto!important;height:auto!important;object-fit:contain!important;border-radius:10px;border:2px solid rgba(255,255,255,0.14);box-shadow:0 12px 40px rgba(0,0,0,0.85);background:#0c0c10;user-select:none;-webkit-user-drag:none;}' +
      '.lb-ft{flex:0 0 auto;width:100%;text-align:center;font-size:11.5px;color:#b4bac8;font-weight:700;padding:2px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '</style>' +
      '<div class="lb-bg">' +
        '<div class="lb-hd">' +
          '<span class="lb-title" id="zzz-cg-lb-title"></span>' +
          '<button type="button" class="lb-close" id="zzz-cg-lb-close">✕ 关闭</button>' +
        '</div>' +
        '<div class="lb-stage">' +
          '<img class="lb-img" id="zzz-cg-lb-img" alt="CG" />' +
        '</div>' +
        '<div class="lb-ft" id="zzz-cg-lb-sub"></div>' +
      '</div>';

    const closeLb = () => {
      try{ if(typeof lb.close === 'function' && lb.open) lb.close(); }catch(e){}
      lb.style.display = 'none';
    };
    sr.getElementById('zzz-cg-lb-close').addEventListener('click', (e) => { e.stopPropagation(); closeLb(); });
    sr.querySelector('.lb-bg').addEventListener('click', () => closeLb());
    lb.addEventListener('cancel', (e) => { e.preventDefault(); closeLb(); });
    lb.appendChild(wrap);
    lb.__zzzSr = sr;
    D.body.appendChild(lb);
  }
  const sr = lb.__zzzSr;
  if(sr){
    const imgEl = sr.getElementById('zzz-cg-lb-img');
    const titleEl = sr.getElementById('zzz-cg-lb-title');
    const subEl = sr.getElementById('zzz-cg-lb-sub');
    if(imgEl) imgEl.src = src;
    if(titleEl) titleEl.textContent = title || '本地插图预览';
    if(subEl) subEl.textContent = (sub ? sub + ' · ' : '') + '轻触图片或任意位置关闭';
  }
  lb.style.display = 'block';
  try{
    if(typeof lb.showModal === 'function'){
      if(!lb.open) lb.showModal();
    }
  }catch(e){}
}

P.__zzzImgBridge = {
  getStatus: () => ({
    enabled: !!cgCfg.enabled,
    ready: !!cgState.ready,
    loading: !!cgState.loading,
    needsPermission: !!cgState.needsPermission,
    folderName: cgCfg.folderName || '',
    source: cgCfg.source || 'static',
    staticBase: cgCfg.staticBase || CG_DEFAULT_STATIC_BASE,
    defaultExpandNsfw: !!cgCfg.defaultExpandNsfw,
    totalImages: cgState.totalImages,
    charCount: cgState.charCount,
    comboCount: cgState.comboCount
  }),
  getAvailableForAgents: getCgAvailableForAgents,
  resolveEntry: resolveCgEntry,
  requestReconnect: reconnectSavedFolder,
  openConfig: () => {
    if(!D.getElementById(ROOT_ID)){ try{ mountUI(); }catch(e){} }
    parseAllMessages();
    setModalOpen(true);
    switchTab('cg');
  },
  openLightbox: openCgLightbox,
  subscribe: (cb) => {
    if(typeof cb !== 'function') return () => {};
    cgSubscribers.add(cb);
    return () => cgSubscribers.delete(cb);
  }
};


function mountUI(){
  runCleanups();
  const oldS = D.getElementById(STYLE_ID); if(oldS) oldS.remove();
  const oldR = D.getElementById(ROOT_ID); if(oldR) oldR.remove();

  const st = D.createElement('style');
  st.id = STYLE_ID;
  st.textContent = `
@keyframes zzzHubPop{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
#${ROOT_ID}{font-family:"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif;color:#f4f4f6;}
#${ROOT_ID} *{box-sizing:border-box;}
.zfab{position:fixed;right:18px;bottom:86px;z-index:2147483000;display:inline-flex;align-items:center;gap:7px;background:#d8fa00;color:#000;border:3px solid #000;border-radius:999px;padding:7px 14px;font-size:13px;font-weight:900;font-style:italic;cursor:grab;box-shadow:0 4px 0 #000,0 8px 20px rgba(0,0,0,0.6);transition:transform .14s;user-select:none;touch-action:none;}
.zfab:hover{transform:translateY(-2px) scale(1.03);}
.zfab:active{cursor:grabbing;}
.zfab-cnt{background:#000;color:#d8fa00;font-style:normal;font-size:11px;padding:1px 7px;border-radius:999px;}
.zmask{display:none;position:fixed;inset:0;z-index:2147483005;background:rgba(0,0,0,0.72);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:14px;}
.zmask.open{display:flex;}
.zwin{width:100%;max-width:960px;height:min(88vh,790px);display:flex;flex-direction:column;background:repeating-linear-gradient(-45deg,#121214 0 8px,#17171b 8px 16px);border:3px solid #000;border-radius:22px 6px 22px 22px;box-shadow:0 18px 48px rgba(0,0,0,0.9),inset 0 1px 0 rgba(255,255,255,0.12);overflow:hidden;}
.ztop{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 14px;background:linear-gradient(180deg,#25252b,#141418);border-bottom:3px solid #000;}
.zlv{display:flex;align-items:center;gap:8px;background:#0b0b0d;border:2px solid #000;border-radius:999px;padding:3px 11px 3px 5px;}
.zring{width:28px;height:28px;border-radius:50%;background:conic-gradient(#d8fa00 0 82%,#2b2b30 82%);padding:3px;display:flex;align-items:center;justify-content:center;}
.zring b{width:100%;height:100%;border-radius:50%;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-style:italic;}
.znav{display:flex;flex-wrap:wrap;gap:3px;background:#09090b;border:2px solid #000;border-radius:999px;padding:3px;}
.ztab{border:none;background:transparent;color:#a1a1aa;font-size:12px;font-weight:900;font-style:italic;padding:5px 11px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;transition:all .15s;}
.ztab.active{background:#d8fa00;color:#000;box-shadow:0 0 12px rgba(216,250,0,0.4);}
.ztab span{font-style:normal;font-size:10px;background:rgba(0,0,0,0.22);padding:0 5px;border-radius:999px;}
.zctrl{display:flex;align-items:center;gap:6px;}
.zmode{background:#0e0e11;color:#a1a1aa;border:2px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:900;cursor:pointer;}
.zmode.append{background:#00e5ff;color:#000;}
.zmode.direct{background:#ff8a00;color:#000;}
.zclose{width:30px;height:30px;border-radius:50%;background:linear-gradient(180deg,#3d3d46,#222228);border:2px solid #000;color:#fff;font-size:13px;font-weight:900;cursor:pointer;}
.zclose:hover{background:#d8fa00;color:#000;}
.zbody{flex:1;overflow-y:auto;padding:14px 16px;}
.zgrid-posts{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));gap:12px;}
.zpcard{background:#1f1f24;border:2.5px solid #000;border-radius:16px 4px 16px 16px;box-shadow:0 4px 0 #000;overflow:hidden;cursor:pointer;transition:border-color .15s,transform .15s;}
.zpcard:hover{border-color:#d8fa00;transform:translateY(-2px);}
.zpcard.ch-sky{border-color:#854d0e;}
.zpcard.ch-sky:hover{border-color:#eab308;}
.zpcard.ch-krampus{border-color:#7f1d1d;}
.zpcard.ch-krampus:hover{border-color:#ff5252;}
.zphead{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:repeating-linear-gradient(-45deg,#26262d 0 6px,#202026 6px 12px);border-bottom:2px solid #000;font-size:11px;font-weight:900;}
.zpbody{padding:10px 12px;}
.zptitle{font-size:14px;font-weight:900;color:#fff;line-height:1.45;margin-bottom:6px;}
.zpcmts{margin-top:8px;padding-top:8px;border-top:1px dashed #3a3a44;display:flex;flex-direction:column;gap:6px;}
.zpitem{background:#151519;border:1.5px solid #000;border-radius:10px;padding:7px 9px;font-size:12px;line-height:1.5;}
.zpact{margin-top:8px;width:100%;background:#d8fa00;color:#000;border:2px solid #000;border-radius:999px;padding:6px;font-size:11.5px;font-weight:900;cursor:pointer;}
.zsearch-bar{display:flex;gap:8px;align-items:center;margin-bottom:10px;}
.zsearch-inp{flex:1;background:#0e0e12;color:#fff;border:2px solid #000;border-radius:999px;padding:6px 14px;font-size:12px;outline:none;}
.zsearch-inp:focus{border-color:#d8fa00;}
.zfilters{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;}
.zfbtn{background:#222228;color:#d4d4d8;border:2px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:900;cursor:pointer;}
.zfbtn.active{background:#d8fa00;color:#000;}
.zroster{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:9px;}
.zacard{background:#1e1e24;border:2px solid #000;border-radius:14px 4px 14px 14px;padding:9px 10px;box-shadow:0 3px 0 #000;cursor:pointer;transition:all .14s;display:flex;flex-direction:column;gap:5px;}
.zacard:hover{border-color:#d8fa00;transform:translateY(-2px);}
.zacard.is-met{background:#24242d;}
.zacard.is-brk{border-color:#ff2a7a;box-shadow:0 3px 0 #000,0 0 12px rgba(255,42,122,0.3);}
.zacard.is-max100{background:linear-gradient(160deg,#281729,#1e1524);border-color:#d946ef;box-shadow:0 3px 0 #000,0 0 12px rgba(255,46,147,0.28),inset 0 0 12px rgba(217,70,239,0.08);}
.zacard.is-exp{border-color:#00e5ff;}
.zatop{display:flex;justify-content:space-between;align-items:center;gap:4px;}
.zaname{font-size:13px;font-weight:900;color:#fff;}
.zabadge{font-size:9.5px;font-weight:900;padding:1px 6px;border-radius:999px;border:1.5px solid #000;background:#111;color:#8e8e9a;display:inline-flex;align-items:center;gap:3px;}
.zabadge.met{background:#d8fa00;color:#000;}
.zabadge.brk{background:#ff2a7a;color:#fff;}
.zabadge.max100{background:linear-gradient(90deg,#9333ea,#ff2e93);color:#fff;border-color:#2a0826;box-shadow:0 0 8px rgba(255,46,147,0.35);}
.zabar{height:6px;background:#0a0a0c;border:1px solid #000;border-radius:999px;overflow:hidden;}
.zabar i{display:block;height:100%;border-radius:999px;}
.za-act{margin-top:4px;padding-top:6px;border-top:1px dashed #3a3a44;display:flex;flex-direction:column;gap:5px;animation:zzzHubPop .15s ease;}
.za-btns{display:flex;gap:5px;}
.za-btn{flex:1;background:#d8fa00;color:#000;border:1.5px solid #000;border-radius:999px;padding:4px 6px;font-size:10.5px;font-weight:900;cursor:pointer;white-space:nowrap;}
.za-btn.kk{background:#00e5ff;color:#000;}
.zvhs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:10px;}
.zvcard{background:linear-gradient(180deg,#26262e,#17171c);border:2.5px solid #000;border-radius:14px;padding:11px 13px;box-shadow:0 4px 0 #000;}
.zvhs-acts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;}
.zvhs-btn{border:2px solid #000;border-radius:10px;padding:6px 8px;font-size:11px;font-weight:900;cursor:pointer;line-height:1.3;text-align:center;box-shadow:0 2px 0 #000;transition:transform .12s,filter .12s;}
.zvhs-btn:hover{transform:translateY(-1px);filter:brightness(1.08);}
.zvhs-btn:active{transform:translateY(0);}
.zvhs-btn.b-review{background:#d8fa00;color:#000;}
.zvhs-btn.b-lever{background:linear-gradient(135deg,#312e81,#581c87);color:#f3e8ff;border-color:#000;}
.zvhs-btn.b-share{background:linear-gradient(135deg,#be123c,#ff2a7a);color:#fff;}
.zvhs-btn.b-kk{background:linear-gradient(135deg,#0e7490,#00e5ff);color:#041016;}
.zvhs-jump{background:#18181f;color:#d8fa00;border:1.5px solid rgba(216,250,0,0.45);border-radius:999px;padding:1px 8px;font-size:10px;font-weight:900;cursor:pointer;}
.zvhs-jump:hover{background:#d8fa00;color:#000;}
.zvhs-chars{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;}
.zvhs-ctag{font-size:10px;font-weight:900;padding:1px 7px;border-radius:999px;background:#111218;border:1px solid rgba(255,255,255,0.16);color:#e4e4e7;}
.zvhs-share-box{margin-top:8px;padding:8px 9px;border-radius:10px;background:rgba(15,10,18,0.86);border:1.5px dashed rgba(255,42,122,0.55);}
.zvhs-share-pills{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0;}
.zvhs-spill{background:#2a1421;color:#fbcfe8;border:1.5px solid #ff2a7a;border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:900;cursor:pointer;}
.zvhs-spill:hover{background:#ff2a7a;color:#fff;}
.zvhs-share-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;}
.zvhs-share-sel{flex:1 1 130px;min-width:0;background:#121218;color:#fff;border:1.5px solid #3f3f46;border-radius:8px;padding:4px 8px;font-size:11px;font-weight:800;}
.zvhs-subbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;padding:8px 10px;border-radius:12px;background:#16161d;border:2px solid #000;}
.zvhs-subtabs{display:flex;gap:6px;flex-wrap:wrap;}
.zvhs-stab{background:#23232c;color:#cbd5e1;border:2px solid #000;border-radius:999px;padding:5px 12px;font-size:11.5px;font-weight:900;cursor:pointer;box-shadow:0 2px 0 #000;}
.zvhs-stab.on-cap{background:linear-gradient(90deg,#ff2a7a,#ff8a00);color:#fff;}
.zvhs-stab.on-fairy{background:linear-gradient(90deg,#00e5ff,#d8fa00);color:#000;}
.zvhs-detail{font-size:11.5px;line-height:1.55;color:#e4e4e7;background:rgba(10,11,16,0.78);border:1px solid rgba(255,138,0,0.35);border-left:3px solid #ff8a00;border-radius:8px;padding:7px 9px;margin:6px 0 8px;word-break:break-word;}
.zvhs-detail b{color:#fdba74;}
.zvhs-card-cap{border-color:#ff2a7a!important;background:linear-gradient(180deg,#2b1723,#17131a)!important;}
.zvhs-mform{margin-bottom:10px;padding:10px 12px;border-radius:12px;background:rgba(24,16,26,0.92);border:2px solid #ff8a00;display:flex;flex-direction:column;gap:7px;}
.zvhs-mform-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}
.zvhs-minp{flex:1 1 160px;min-width:0;background:#0e0f14;color:#fff;border:1.5px solid #3f3f46;border-radius:8px;padding:6px 9px;font-size:12px;}
.zvhs-mta{width:100%;min-height:60px;background:#0e0f14;color:#fff;border:1.5px solid #3f3f46;border-radius:8px;padding:7px 9px;font-size:12px;line-height:1.5;resize:vertical;}
.zkk-shell{display:flex;flex-direction:column;height:100%;min-height:420px;background:#16161b;border:2.5px solid #000;border-radius:18px 6px 18px 18px;overflow:hidden;}
.zkk-top{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:10px 12px;background:repeating-linear-gradient(-45deg,#25252c 0 6px,#1f1f25 6px 12px);border-bottom:2px solid #000;}
.zkk-sel{background:#0e0e12;color:#fff;border:2px solid #000;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:900;outline:none;max-width:240px;}
.zkk-rnd{background:#ff2a7a;color:#fff;border:2px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:900;cursor:pointer;}
.zkk-chat{flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;background:radial-gradient(rgba(255,255,255,0.035) 1px,transparent 1px) 0 0/14px 14px,#111115;}
.zkk-row{display:flex;gap:10px;align-items:flex-start;animation:zzzHubPop .18s ease;}
.zkk-row.me{flex-direction:row-reverse;}
.zkk-ava{width:36px;height:36px;border-radius:50%;border:2.5px solid #000;box-shadow:0 0 0 2px #fff;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#000;}
.zkk-col{display:flex;flex-direction:column;gap:3px;max-width:74%;}
.zkk-row.me .zkk-col{align-items:flex-end;}
.zkk-meta{font-size:10.5px;font-weight:800;color:#9a9aa6;display:flex;align-items:center;gap:6px;padding:0 4px;}
.zkk-bub{padding:9px 14px;border-radius:16px;border:2.5px solid #000;font-size:13px;line-height:1.55;font-weight:800;box-shadow:0 3px 0 #000;word-break:break-word;}
.zkk-row.agent .zkk-bub{background:#f2f2f5;color:#111114;border-top-left-radius:4px;}
.zkk-row.me .zkk-bub{background:#d8fa00;color:#000;border-top-right-radius:4px;}
.zkk-mchips{display:flex;flex-wrap:wrap;gap:5px;max-height:76px;overflow-y:auto;padding-top:2px;}
.zkk-mchip{background:#121216;color:#d4d4d8;border:1.5px solid #3a3a44;border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:800;cursor:pointer;}
.zkk-mchip:hover,.zkk-mchip.cur{background:#d8fa00;color:#000;border-color:#000;}
.zkk-foot{padding:10px 12px;background:#1a1a20;border-top:2px solid #000;display:flex;flex-direction:column;gap:8px;}
.zkk-quick{display:flex;flex-wrap:wrap;gap:6px;}
.zkk-qbtn{background:#26262f;color:#e4e4e7;border:1.5px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;}
.zkk-qbtn:hover{background:#d8fa00;color:#000;}
.zkk-input-row{display:flex;gap:7px;}
.zkk-inp{flex:1;background:#0c0c0f;color:#fff;border:2px solid #000;border-radius:999px;padding:7px 14px;font-size:12.5px;outline:none;}
.zkk-send{background:#d8fa00;color:#000;border:2px solid #000;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap;}
.zkk-sync{background:#00e5ff;color:#000;border:2px solid #000;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap;}
.zkk-cfg{padding:10px 12px;background:#1c1c23;border-bottom:2px solid #000;display:flex;flex-direction:column;gap:8px;}
.zkk-cfg-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:7px;}
.zkk-cfg input,.zkk-cfg select{width:100%;background:#0c0c10;color:#fff;border:1.5px solid #333;border-radius:8px;padding:6px 9px;font-size:11.5px;outline:none;}
.zkk-cfg input:focus{border-color:#d8fa00;}
.zkk-mini{background:#2a2a33;color:#e4e4e7;border:1.5px solid #000;border-radius:999px;padding:4px 9px;font-size:11px;font-weight:800;cursor:pointer;}
.zkk-mini:hover{background:#d8fa00;color:#000;}
.zkk-mini.accent{background:#00e5ff;color:#000;}
.zdir-sec{background:#1e1e24;border:2.5px solid #000;border-radius:16px 4px 16px 16px;padding:12px 14px;margin-bottom:12px;box-shadow:0 4px 0 #000;}
.zdir-title{font-size:13px;font-weight:900;color:#d8fa00;margin-bottom:9px;display:flex;justify-content:space-between;align-items:center;gap:8px;}
.zdir-paces{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;}
.zdir-pace{background:#141418;color:#d4d4d8;border:2px solid #000;border-radius:12px;padding:10px;text-align:left;cursor:pointer;transition:all .15s;}
.zdir-pace.active{background:#d8fa00;color:#000;}
.zdir-pace b{display:block;font-size:12.5px;margin-bottom:3px;}
.zdir-pace small{font-size:10.5px;opacity:0.85;line-height:1.4;display:block;}
.zdir-toggles{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;}
.zdir-tog{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#141418;border:2px solid #000;border-radius:12px;padding:10px 12px;cursor:pointer;}
.zdir-tog.on{border-color:#00e5ff;background:#12222c;}
.zdir-tog.once-on{border-color:#ff8a00;background:#2a1b0e;}
.zdir-pill{font-size:10.5px;font-weight:900;padding:3px 9px;border-radius:999px;border:1.5px solid #000;background:#2a2a32;color:#a1a1aa;flex-shrink:0;}
.zdir-tog.on .zdir-pill{background:#00e5ff;color:#000;}
.zdir-tog.once-on .zdir-pill{background:#ff8a00;color:#000;}
.zdir-ta{width:100%;min-height:58px;resize:vertical;background:#0c0c10;color:#fff;border:2px solid #000;border-radius:10px;padding:8px 10px;font-size:12px;line-height:1.5;outline:none;font-family:inherit;}
.zdir-ta:focus{border-color:#d8fa00;}
.zdir-prev{background:#0b0b0e;border:2px solid #000;border-radius:10px;padding:9px 11px;font-size:11.5px;line-height:1.55;color:#a5f3fc;font-family:monospace;white-space:pre-wrap;word-break:break-word;}
.zempty{text-align:center;padding:42px 16px;color:#8e8e9a;font-size:13px;font-weight:700;}
#zzz-hub-toast{display:none;position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:10000;background:#d8fa00;color:#000;border:2.5px solid #000;border-radius:999px;padding:7px 18px;font-size:12.5px;font-weight:900;box-shadow:0 6px 20px rgba(0,0,0,0.7);max-width:calc(100vw - 24px);text-align:center;line-height:1.35;}
.zbody{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}
.zmask{overscroll-behavior:contain;}
.zkk-chat{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}
.zkk-top-main{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;}
.zkk-top-acts{display:flex;gap:4px;flex-wrap:wrap;align-items:center;}
.zkk-reltag{font-size:10px;color:#a5f3fc;font-weight:800;background:#101014;padding:2px 7px;border-radius:999px;border:1px solid #333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
html.zzz-hub-lock,html.zzz-hub-lock body{overscroll-behavior:none;}
@media (hover:none){
  .zfab:hover,.zpcard:hover,.zacard:hover,.zclose:hover,.zkk-qbtn:hover,.zkk-mini:hover{transform:none;}
  .zfab:active,.zpcard:active,.zacard:active,.ztab:active,.zfbtn:active,.za-btn:active,.zkk-send:active,.zkk-sync:active,.zkk-qbtn:active,.zkk-mini:active,.zkk-rnd:active{transform:scale(0.97);}
}
@media (max-width:768px){
  .zfab{right:10px;bottom:calc(180px + env(safe-area-inset-bottom,0px));padding:6px 11px;font-size:12px;gap:5px;border-width:2.5px;box-shadow:0 3px 0 #000,0 6px 16px rgba(0,0,0,0.65);}
  .zfab-cnt{font-size:10.5px;padding:1px 6px;}
  .zmask{padding:0;align-items:flex-end;top:var(--zzz-vt,0px);bottom:auto;height:var(--zzz-vh,100dvh);backdrop-filter:blur(2px);}
  .zwin{width:100%;max-width:100%;height:calc(var(--zzz-vh,100dvh) - max(6px,env(safe-area-inset-top,0px)));border-radius:18px 18px 0 0;border-left:none;border-right:none;border-bottom:none;box-shadow:0 -8px 32px rgba(0,0,0,0.85);}
  .ztop{padding:8px 10px 7px;gap:6px;}
  .zlv{padding:2px 9px 2px 4px;gap:6px;}
  .zring{width:24px;height:24px;padding:2px;}
  .zring b{font-size:9px;}
  .zlv-txt{font-size:11px!important;}
  .zctrl{gap:5px;}
  .zmode{padding:5px 9px;font-size:11px;min-height:32px;}
  .zclose{width:34px;height:34px;font-size:13px;}
  .znav{order:3;width:100%;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;border-radius:12px;padding:3px;gap:4px;}
  .znav::-webkit-scrollbar{display:none;}
  .ztab{flex:0 0 auto;white-space:nowrap;padding:6px 11px;font-size:12px;min-height:34px;}
  .zbody{padding:10px 10px calc(14px + env(safe-area-inset-bottom,0px));}
  .zbody.is-kk{padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));overflow:hidden;display:flex;flex-direction:column;}
  .zgrid-posts{grid-template-columns:1fr;gap:10px;}
  .zphead{padding:7px 10px;font-size:11px;}
  .zpbody{padding:9px 10px;}
  .zptitle{font-size:13.5px;}
  .zpact{padding:8px 10px;font-size:12px;min-height:38px;}
  .zsearch-bar{gap:6px;margin-bottom:8px;}
  .zsearch-inp{font-size:16px;padding:8px 13px;min-height:40px;}
  .zfilters{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:5px;margin-bottom:9px;padding-bottom:2px;}
  .zfilters::-webkit-scrollbar{display:none;}
  .zfbtn{flex:0 0 auto;white-space:nowrap;padding:6px 11px;font-size:11.5px;min-height:32px;}
  .zroster{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
  .zacard{padding:8px 8px;gap:4px;border-radius:12px 4px 12px 12px;}
  .zacard.is-exp{grid-column:1 / -1;padding:10px 11px;}
  .zaname{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .zabadge{font-size:9px;padding:1px 5px;flex-shrink:0;}
  .za-btns{gap:7px;}
  .za-btn{padding:8px 8px;font-size:12px;min-height:38px;}
  .zvhs-grid{grid-template-columns:1fr;gap:9px;}
  .zvcard{padding:10px 11px;}
  .zkk-shell{flex:1;height:100%;min-height:0;border-radius:14px;border-width:2px;}
  .zkk-top{padding:8px 9px;gap:6px;flex-direction:column;align-items:stretch;}
  .zkk-top-main{width:100%;flex-wrap:nowrap;gap:6px;}
  .zkk-sel{flex:1;min-width:0;max-width:none;font-size:16px;padding:5px 10px;min-height:36px;}
  .zkk-reltag{display:none;}
  .zkk-top-acts{width:100%;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:5px;padding-bottom:1px;}
  .zkk-top-acts::-webkit-scrollbar{display:none;}
  .zkk-top-acts button{flex:0 0 auto;white-space:nowrap;min-height:32px;padding:5px 10px;font-size:11.5px;}
  .zkk-cfg{padding:8px 9px;max-height:42vh;overflow-y:auto;-webkit-overflow-scrolling:touch;}
  .zkk-cfg-row{grid-template-columns:1fr;gap:6px;}
  .zkk-cfg input,.zkk-cfg select{font-size:16px;padding:8px 10px;min-height:40px;}
  .zkk-mchips{max-height:96px;}
  .zkk-mchip{padding:5px 10px;font-size:11.5px;}
  .zkk-chat{padding:10px 10px;gap:10px;}
  .zkk-row{gap:7px;}
  .zkk-ava{width:30px;height:30px;font-size:12px;border-width:2px;}
  .zkk-col{max-width:84%;}
  .zkk-bub{padding:8px 11px;font-size:13.5px;line-height:1.5;border-width:2px;}
  .zkk-foot{padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));gap:6px;}
  .zkk-quick{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:5px;}
  .zkk-quick::-webkit-scrollbar{display:none;}
  .zkk-qbtn{flex:0 0 auto;white-space:nowrap;padding:5px 10px;font-size:11.5px;min-height:30px;}
  .zkk-input-row{flex-wrap:wrap;gap:6px;}
  .zkk-inp{flex:1 1 180px;min-width:0;font-size:16px;padding:8px 12px;min-height:40px;}
  .zkk-send{flex:0 0 auto;padding:8px 14px;font-size:13px;min-height:40px;}
  .zkk-sync{flex:1 1 100%;padding:7px 12px;font-size:12px;min-height:36px;text-align:center;}
  .zdir-sec{padding:10px 11px;margin-bottom:10px;border-radius:14px 4px 14px 14px;}
  .zdir-title{flex-wrap:wrap;font-size:12.5px;gap:6px;}
  .zdir-paces,.zdir-toggles{grid-template-columns:1fr;gap:7px;}
  .zdir-pace,.zdir-tog{padding:10px 11px;min-height:44px;}
  .zdir-ta{font-size:16px;min-height:72px;padding:9px 10px;}
  .zdir-prev{font-size:11px;}
}

.zpcard.ch-secret{border-color:#6b21a8;}
.zpcard.ch-secret:hover{border-color:#a855f7;}
.zabadge.bond{background:#f59e0b;color:#000;}
.zdir-mode-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-bottom:8px;}
.zdir-subbox{background:#121216;border:1.5px solid #2e2e38;border-radius:12px;padding:10px;margin-top:8px;display:flex;flex-direction:column;gap:8px;}
.zdir-presets{display:flex;flex-wrap:wrap;gap:5px;}
.zdir-preset{background:#22222b;color:#e4e4e7;border:1.5px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;transition:all .14s;}
.zdir-preset:hover{background:#00e5ff;color:#000;}
.zdir-inps{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:7px;}
.zdir-inp{width:100%;background:#0a0a0e;color:#fff;border:1.5px solid #333;border-radius:8px;padding:6px 10px;font-size:12px;outline:none;font-family:inherit;}
.zdir-inp:focus{border-color:#d8fa00;}
.zdir-tog.is-disabled,#${ROOT_ID} .zdir-pace.is-disabled{opacity:0.44!important;cursor:not-allowed!important;filter:grayscale(0.75);border-style:dashed!important;background:#101013!important;}
#${ROOT_ID} .zdir-pace.is-disabled b,#${ROOT_ID} .zdir-pace.is-disabled small{color:#71717a!important;}
#${ROOT_ID} .zdir-pace b{color:#f4f4f6;}
#${ROOT_ID} .zdir-pace small{color:#a1a1aa;}
#${ROOT_ID} .zdir-pace.active,#${ROOT_ID} .zdir-pace.active b,#${ROOT_ID} .zdir-pace.active small{color:#000!important;opacity:0.94!important;}
#${ROOT_ID} .ztab.active,#${ROOT_ID} .zfbtn.active,#${ROOT_ID} .zpact,#${ROOT_ID} .za-btn,#${ROOT_ID} .zkk-send,#${ROOT_ID} .zkk-sync,#${ROOT_ID} .zmode.append,#${ROOT_ID} .zmode.direct{color:#000!important;}
.zdir-tog.xp-on{border-color:#ff2a7a;background:#29101d;}
.zdir-tog.xp-on .zdir-pill{background:#ff2a7a;color:#fff;}
.zdir-tog.ntl-on{border-color:#f43f5e;background:#2b0f17;}
.zdir-tog.ntl-on .zdir-pill{background:#f43f5e;color:#fff;}
.zmode-badge{font-size:10px;font-weight:900;padding:2px 8px;border-radius:999px;background:#d8fa00;color:#000;letter-spacing:0.04em;white-space:nowrap;}
.zmode-badge.root0{background:#00e5ff;color:#000;}
.zmode-badge.obs{background:#a1a1aa;color:#000;}
.zmode-badge.futa{background:linear-gradient(90deg,#ff55b8,#a855f7);color:#fff;}
.zmode-badge.ntl{background:#ff2a7a;color:#fff;}
.zdir-mode-grid-3{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin-bottom:8px;}


.zcg-lb{display:none;position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,0.88);backdrop-filter:blur(6px);align-items:center;justify-content:center;padding:16px;}
.zcg-lb.open{display:flex;}
.zcg-lb-inner{max-width:96vw;max-height:94vh;display:flex;flex-direction:column;align-items:center;gap:8px;}
.zcg-lb-bar{width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;color:#d8fa00;font-size:13px;font-weight:900;}
.zcg-lb-inner img{max-width:92vw;max-height:82vh;object-fit:contain;border-radius:12px;border:2.5px solid #000;box-shadow:0 16px 48px rgba(0,0,0,0.95);background:#0c0c10;}
.zcg-lb-sub{font-size:11px;color:#a1a1aa;font-weight:700;}
.zcg-stat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px;}
.zcg-stat{background:#141418;border:2px solid #000;border-radius:12px;padding:9px 11px;text-align:center;}
.zcg-stat b{display:block;font-size:18px;font-weight:900;color:#d8fa00;font-style:italic;}
.zcg-stat span{font-size:10.5px;color:#9a9aa6;font-weight:800;}
.zcg-pill-list{display:flex;flex-wrap:wrap;gap:5px;max-height:140px;overflow-y:auto;}
.zcg-pill{background:#141418;border:1.5px solid #000;border-radius:999px;padding:3px 9px;font-size:11px;font-weight:800;color:#e4e4e7;cursor:pointer;transition:border-color .14s;}
.zcg-pill:hover{border-color:#d8fa00;}
.zcg-pill b{color:#d8fa00;}
.zcg-pill em{color:#ff5ca8;font-style:normal;margin-left:3px;}
.zroster{grid-template-columns:repeat(auto-fill,minmax(196px,1fr));}
.za-btn.cg{background:#ff5ca8;color:#fff!important;}
.za-btn.cg.is-zero{background:#2a2a33;color:#8e8e9a!important;}
.zgal-top{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 12px;background:#1c1c23;border:2.5px solid #000;border-radius:16px 4px 16px 16px;margin-bottom:12px;box-shadow:0 4px 0 #000;}
.zgal-grid{display:grid;grid-template-columns:300px minmax(0,1fr);gap:14px;align-items:start;}
.zgal-frame{width:100%;aspect-ratio:2/3;background:#09090c;border:2.5px solid #000;border-radius:14px;overflow:hidden;position:relative;cursor:zoom-in;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 0 #000,inset 0 2px 12px rgba(0,0,0,0.9);}
.zgal-frame.is-nsfw{border-color:#ff2a7a;box-shadow:0 4px 0 #000,0 0 18px rgba(255,42,122,0.35);}
.zgal-frame img{width:100%;height:100%;object-fit:contain;display:block;}
.zgal-corner{position:absolute;top:8px;left:8px;padding:2px 9px;border-radius:999px;border:1.5px solid #000;font-size:10.5px;font-weight:900;background:#d8fa00;color:#000;pointer-events:none;}
.zgal-corner.nsfw{background:#ff2a7a;color:#fff;}
.zgal-idx{position:absolute;right:8px;bottom:8px;padding:2px 9px;border-radius:999px;background:rgba(0,0,0,0.8);border:1px solid rgba(255,255,255,0.2);font-size:10.5px;font-weight:900;color:#fff;pointer-events:none;}
.zgal-side{display:flex;flex-direction:column;gap:10px;min-width:0;}
.zgal-box{background:#1b1b22;border:2px solid #000;border-radius:14px;padding:10px 12px;box-shadow:0 3px 0 #000;}
.zgal-box.sfw-on{border-color:#d8fa00;}
.zgal-box.nsfw-on{background:linear-gradient(180deg,#26101c 0%,#170b12 100%);border-color:#ff2a7a;}
.zgal-nsfw-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#2a121f;color:#ff85b3;border:2px solid #ff2a7a;border-radius:11px;padding:8px 12px;font-size:12px;font-weight:900;cursor:pointer;}
.zgal-nsfw-btn.open{background:#ff2a7a;color:#fff;border-color:#000;}
.zgal-nsfw-btn.is-empty{opacity:0.55;border-color:#444;background:#19191f;color:#8e8e9a;cursor:default;}
.zgal-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;}
.zgal-pill{background:#25252e;color:#e4e4e7;border:1.5px solid #000;border-radius:999px;padding:4px 11px;font-size:11.5px;font-weight:900;cursor:pointer;}
.zgal-pill.active{background:#d8fa00;color:#000!important;}
.zgal-pill.nsfw.active{background:#ff2a7a;color:#fff!important;}
.zgal-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:6px;margin-top:8px;max-height:190px;overflow-y:auto;}
.zgal-thumb{aspect-ratio:2/3;background:#0a0a0e;border:2px solid #000;border-radius:8px;overflow:hidden;cursor:pointer;opacity:0.72;transition:all .14s;}
.zgal-thumb:hover{opacity:1;border-color:#00e5ff;}
.zgal-thumb.active{opacity:1;border-color:#d8fa00;box-shadow:0 0 8px rgba(216,250,0,0.45);}
.zgal-thumb.nsfw.active{border-color:#ff2a7a;box-shadow:0 0 8px rgba(255,42,122,0.5);}
.zgal-thumb img{width:100%;height:100%;object-fit:cover;display:block;}
@media (max-width:768px){
  .zroster{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
  .zcg-stat-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;}
  .zgal-top{padding:8px 10px;gap:6px;}
  .zgal-grid{grid-template-columns:1fr;gap:10px;}
  .zgal-frame{max-width:min(82vw,280px);margin:0 auto;}
  .zgal-pill,.zgal-nsfw-btn{min-height:36px;padding:6px 12px;font-size:12px;}
  .zgal-thumbs{display:flex;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;gap:6px;max-height:none;padding-bottom:4px;}
  .zgal-thumb{flex:0 0 54px;}
  .zcg-lb{padding:10px 10px calc(12px + env(safe-area-inset-bottom,0px));}
  .zcg-lb-inner img{max-width:94vw;max-height:78dvh;}
}

@media (max-width:360px){
  .zroster{grid-template-columns:1fr;}
  .zlv-txt{display:none;}
}
`;
  D.head.appendChild(st);

  const root = D.createElement('div');
  root.id = ROOT_ID;
  root.innerHTML = `
<button type="button" class="zfab" id="zzz-fab-btn" title="可按住拖动位置">🌐 绳网大厅 <span class="zfab-cnt" id="zzz-fab-cnt">0</span></button>
<div class="zmask" id="zzz-hub-mask">
  <div class="zwin">
    <div class="ztop">
      <div class="zlv">
        <div class="zring"><b>60</b></div>
        <div class="zlv-txt" style="font-size:12px;font-weight:900;letter-spacing:0.04em;">INTER-KNOT</div>
        <span class="zmode-badge" id="zzz-hub-mode-badge">PHAETHON</span>
      </div>
      <div class="znav">
        <button type="button" class="ztab active" data-t="posts">推送 <span id="zzz-cnt-p">0</span></button>
        <button type="button" class="ztab" data-t="roster">代理人 <span id="zzz-cnt-a">0/66</span></button>
        <button type="button" class="ztab" data-t="vhs">影像 <span id="zzz-cnt-v">0</span></button>
        <button type="button" class="ztab" data-t="kk">💬 敲敲</button>
        <button type="button" class="ztab" data-t="cg">🖼️ 图包 <span id="zzz-cnt-cg">0</span></button>
        <button type="button" class="ztab" data-t="director">🎛️ 控制台 <span id="zzz-cnt-d">0</span></button>
      </div>
      <div class="zctrl">
        <button type="button" class="zclose" id="zzz-hub-refresh" title="重新扫描全部楼层状态" style="font-size:12px;">↻</button>
        <button type="button" class="zmode append" id="zzz-hub-mode" title="切换：追加叠加 / 覆盖填入 / 一键直发">追加叠加</button>
        <button type="button" class="zclose" id="zzz-hub-close" title="关闭 (Esc)">✕</button>
      </div>
    </div>
    <div class="zbody" id="zzz-hub-body"></div>
  </div>
</div>
<div id="zzz-hub-toast"></div>
`;
  D.body.appendChild(root);

  const mask = D.getElementById('zzz-hub-mask');
  const hubVnBtn = D.getElementById('zzz-hub-open-vn');
  if(hubVnBtn){ hubVnBtn.addEventListener('click', () => { if(vnState.returnAfterHub){ setModalOpen(false); }else{ setModalOpen(false); vnOpenTheater(); } }); }
  const fabBtn = D.getElementById('zzz-fab-btn');
  const wasDragged = bindDraggableFab(fabBtn);
  syncViewportVars();
  clampFabPos(fabBtn);
  setTimeout(() => clampFabPos(fabBtn), 600);
  fabBtn.addEventListener('click', ()=>{ if(wasDragged()) return; parseAllMessages(); setModalOpen(true); });
  P.__zzzOpenInterKnotHub = ()=>{ parseAllMessages(); setModalOpen(true); };
  D.getElementById('zzz-hub-close').addEventListener('click', ()=>{ setModalOpen(false); });
  D.getElementById('zzz-hub-refresh').addEventListener('click', ()=>{ parseAllMessages(); showToast('已重新扫描全部楼层状态与档案'); });
  mask.addEventListener('click', (e)=>{ if(e.target === mask) setModalOpen(false); });
  D.getElementById('zzz-hub-mode').addEventListener('click', function(){
    modeIdx = (modeIdx + 1) % MODES.length;
    const m = MODES[modeIdx];
    this.className = 'zmode' + (m.cls ? ' ' + m.cls : '');
    this.textContent = m.label;
  });
  root.querySelectorAll('.ztab').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-t'));
    });
  });

  const hKeyDown = (e) => {
    if(e.key === 'Escape' && mask.classList.contains('open')) setModalOpen(false);
  };
  D.addEventListener('keydown', hKeyDown);
  cleanupFns.push(() => D.removeEventListener('keydown', hKeyDown));
}

function switchTab(tabName){
  if(tabName !== 'roster') galleryAgent = '';
  else if(activeTab === 'roster' && galleryAgent) galleryAgent = '';
  activeTab = tabName;
  const root = D.getElementById(ROOT_ID);
  if(root){
    root.querySelectorAll('.ztab').forEach(x => x.classList.toggle('active', x.getAttribute('data-t') === tabName));
  }
  renderBody();
}

function countDirectorActive(){
  let n = 0;
  if(director.protagonistMode !== 'wise') n++;
  if(director.ntlEnabled) n++;
  if(director.pace !== 'normal') n++;
  ['harem','fairy','liveIk','vhsRec','strictEncrypt','zeroBond','antiBullshit','xpMouthMask','xpCondomKeep','xpSmallHover','xpLipstickLoop','xpPubicMacro','asmrVoice','asmrBilingual','forceOptions','onceBreak60','onceKnock','onceEncrypted','onceFestival','onceFairyHijack'].forEach(k => { if(director[k]) n++; });
  if(String(director.customNote || '').trim()) n++;
  return n;
}

function renderAll(){
  const pCnt = D.getElementById('zzz-cnt-p');
  const aCnt = D.getElementById('zzz-cnt-a');
  const vCnt = D.getElementById('zzz-cnt-v');
  const dCnt = D.getElementById('zzz-cnt-d');
  const cgCnt = D.getElementById('zzz-cnt-cg');
  const fCnt = D.getElementById('zzz-fab-cnt');
  const mBadge = D.getElementById('zzz-hub-mode-badge');
  const metNum = Object.keys(state.agents).length;
  if(pCnt) pCnt.textContent = String(state.posts.length);
  if(aCnt) aCnt.textContent = `${metNum}/${ROSTER.length}`;
  if(vCnt) vCnt.textContent = String((state.captures ? state.captures.length : 0) + state.vhs.length);
  if(dCnt) dCnt.textContent = String(countDirectorActive());
  if(cgCnt) cgCnt.textContent = cgCfg.enabled ? String(cgState.totalImages || 0) : '关';
  if(fCnt) fCnt.textContent = String(state.posts.length);
  if(mBadge){
    if(director.ntlEnabled){
      mBadge.className = 'zmode-badge ntl';
      mBadge.textContent = director.protagonistMode === 'belle_futa' ? '扶她铃 · 隐奸NTL' : (director.protagonistMode === 'custom' ? '他角 · NTL' : '哲 · NTL');
    }else if(director.protagonistMode === 'belle_futa'){
      mBadge.className = 'zmode-badge futa';
      mBadge.textContent = 'BELLE · FUTA';
    }else if(director.protagonistMode === 'custom'){
      mBadge.className = 'zmode-badge ' + (director.fairyMode === 'observer' ? 'obs' : 'root0');
      mBadge.textContent = director.fairyMode === 'observer' ? 'AGENT-LINK' : 'ROOT-0';
    }else{
      mBadge.className = 'zmode-badge';
      mBadge.textContent = 'PHAETHON';
    }
  }
  renderBody();
}

function renderRosterGrid(){
  const wrap = D.getElementById('zzz-roster-grid-wrap');
  if(!wrap) return;
  const q = rosterSearch.trim().toLowerCase();
  const filtered = ROSTER.filter(r => {
    const st = state.agents[r.name];
    const cgB = cgState.singles[r.name];
    const cgTotal = cgB ? (cgB.sfwCount + cgB.nsfwCount) : 0;
    if(activeFaction === '已接触' && !st) return false;
    if(activeFaction === '🖼️ 有图' && cgTotal <= 0) return false;
    if(activeFaction === '♥ 彻底沦陷' && !(st && st.hasBond && st.bond >= 100)) return false;
    if(activeFaction === '信赖 Lv.3+' && !(st && st.hasBond && calcBondLv(st.bond) >= 3)) return false;
    if(activeFaction === '已破防' && !(st && (st.breakCount > 0 || st.broken))) return false;
    if(activeFaction !== '全部' && activeFaction !== '已接触' && activeFaction !== '🖼️ 有图' && activeFaction !== '♥ 彻底沦陷' && activeFaction !== '信赖 Lv.3+' && activeFaction !== '已破防' && r.f !== activeFaction) return false;
    if(q){
      const hay = (r.name + ' ' + r.f + ' ' + (Array.isArray(r.alias) ? r.alias.join(' ') : '') + ' ' + (r.p || '')).toLowerCase();
      if(hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  wrap.innerHTML = filtered.length ? ('<div class="zroster">' + filtered.map(r => {
    const st = state.agents[r.name];
    const bp = st && st.hasBond ? st.bond : 0;
    const blv = st && st.hasBond ? calcBondLv(bp) : 0;
    const isMax100 = !!(st && st.hasBond && bp >= 100);
    const brkCnt = st ? (st.breakCount || (st.broken ? 1 : 0)) : 0;
    const ep = st ? st.lastEther : 0;
    const dp = st ? st.lastDaze : 0;
    const isExp = expandedAgentName === r.name;
    const cls = (st ? (isMax100 ? 'is-max100' : (brkCnt > 0 ? 'is-brk' : 'is-met')) : '') + (isExp ? ' is-exp' : '');
    const bCls = st ? (isMax100 ? 'max100' : (brkCnt > 0 ? 'brk' : (st.hasBond ? 'bond' : 'met'))) : '';
    const bTxt = st ? (isMax100 ? (brkCnt > 0 ? `${ZZZ_SUCCUBUS_HEART_SVG}Lv.MAX · 破防×${brkCnt}` : `${ZZZ_SUCCUBUS_HEART_SVG}Lv.MAX 彻底沦陷`) : (brkCnt > 0 ? `Lv.${blv} · 破防×${brkCnt}` : (st.hasBond ? BOND_LV_NAMES[blv] : '已建联'))) : '未接触';
    const bondLabelHtml = isMax100 ? `<span style="color:#ff5ca8;display:inline-flex;align-items:center;gap:3px;">${ZZZ_SUCCUBUS_HEART_SVG} 沦陷 ${bp}</span>` : `<span style="color:#fbbf24;">★ 信赖 ${bp}</span>`;
    const bondBarBg = isMax100 ? 'linear-gradient(90deg,#9333ea,#ff2e93,#ff7bc1)' : 'linear-gradient(90deg,#f59e0b,#fde047)';
    const cgB = cgState.singles[r.name];
    const cgTotal = cgB ? (cgB.sfwCount + cgB.nsfwCount) : 0;
    const cgTag = cgTotal > 0 ? ` · 🖼️${cgTotal}` : '';
    const subInfo = (st ? `#${st.lastFloor||1}F · ${st.lastLoc ? st.lastLoc.slice(-11) : r.f}` : `${r.f} · 点击展开`) + cgTag;
    const expHtml = isExp ? `<div class="za-act"><div style="font-size:10.5px;color:#cbd5e1;line-height:1.45;">${esc((r.p||'').slice(0,58))}${(r.p||'').length>58?'…':''}</div><div class="za-btns"><button type="button" class="za-btn" data-act-summon="${esc(r.name)}">⚡ 召唤出场</button><button type="button" class="za-btn kk" data-act-kk="${esc(r.name)}">💬 敲敲私信</button></div><button type="button" class="za-btn cg ${cgTotal>0?'':'is-zero'}" style="width:100%;" data-act-cg="${esc(r.name)}">${cgTotal>0?`🖼️ 查看角色插图画廊（共 ${cgTotal} 张）`:'🖼️ 查看插图（暂未放图）'}</button></div>` : '';
    return `<div class="zacard ${cls}" data-agent="${esc(r.name)}"><div class="zatop"><span class="zaname" style="border-left:3px solid ${r.c};padding-left:6px;">${esc(r.name)}</span><span class="zabadge ${bCls}">${bTxt}</span></div><div style="font-size:10.5px;color:#9a9aa6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(subInfo)}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:10px;font-weight:900;white-space:nowrap;">${bondLabelHtml}<span style="color:#a1a1aa;">发情${ep}% · 失衡${dp}%</span></div><div class="zabar"><i style="width:${bp}%;background:${bondBarBg};"></i></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"><div class="zabar"><i style="width:${ep}%;background:${ep>=100?'#ff2a7a':'#d8fa00'};"></i></div><div class="zabar"><i style="width:${dp}%;background:${dp>=100?'#ff2a7a':'#38bdf8'};"></i></div></div>${expHtml}</div>`;
  }).join('') + '</div>') : '<div class="zempty">当前筛选或搜索条件下暂无匹配角色</div>';

  wrap.querySelectorAll('.zacard').forEach(c => c.addEventListener('click', (e) => {
    if(e.target && (e.target.hasAttribute('data-act-summon') || e.target.hasAttribute('data-act-kk') || e.target.hasAttribute('data-act-cg'))) return;
    const nm = c.getAttribute('data-agent');
    expandedAgentName = (expandedAgentName === nm) ? '' : nm;
    renderRosterGrid();
  }));
  wrap.querySelectorAll('[data-act-summon]').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const nm = btn.getAttribute('data-act-summon');
    runCmd(`【绳网召唤】此时，${formatSummonLabel(nm)}突然联系或来到了当前场景，自然切入并加入与{{user}}的互动。`);
    setModalOpen(false);
  }));
  wrap.querySelectorAll('[data-act-kk]').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    kkTarget = btn.getAttribute('data-act-kk');
    switchTab('kk');
  }));
  wrap.querySelectorAll('[data-act-cg]').forEach(btn => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openAgentGallery(btn.getAttribute('data-act-cg'));
  }));
}

function renderBody(){
  const body = D.getElementById('zzz-hub-body');
  if(!body) return;
  body.classList.toggle('is-kk', activeTab === 'kk');

  if(activeTab === 'posts'){
    if(!state.posts.length){
      body.innerHTML = `<div class="zempty">暂无通讯与绳网热帖记录（开始对话后会自动归档最新 ${MAX_ITEMS} 条）</div>`;
      return;
    }
    body.innerHTML = '<div class="zgrid-posts">' + state.posts.map((p, idx) => {
      const exp = expandedPostIdx === idx;
      const ch = p.channel || 'public';
      const chCol = ch === 'sky' ? '#eab308' : (ch === 'krampus' ? '#ff5252' : (ch === 'secret_if' ? '#a855f7' : '#d8fa00'));
      const chLabel = ch === 'sky' ? '🔒 算枢加密内网' : (ch === 'krampus' ? '🔒 黑枝加密频段' : (ch === 'secret_if' ? '🔒 绝密静默归档' : '🌌 平行绳网热议'));
      const chCls = ch === 'sky' ? 'ch-sky' : (ch === 'krampus' ? 'ch-krampus' : (ch === 'secret_if' ? 'ch-secret' : ''));
      const cmts = p.replies.map((r,i)=>`<div class="zpitem"><b style="color:${chCol};">「${esc(r.user)}」</b> <span style="color:#71717a;font-size:10px;">#${i+1}F</span><div style="margin-top:3px;color:#e4e4e7;">${esc(r.text)}</div></div>`).join('');
      const actLabel = ch === 'sky' ? '🔒 围绕此算枢内网通告继续推进' : (ch === 'krampus' ? '🔒 围绕此黑枝加密简报继续推进' : (ch === 'secret_if' ? '🔒 围绕此暗网静默简报继续推进' : '🎭 （手动彩蛋）将此平行脑洞引入主线'));
      return `<div class="zpcard ${chCls}" data-pidx="${idx}"><div class="zphead"><span style="color:${chCol};">#${p.floor}F · ${chLabel}</span><span style="color:#a1a1aa;">💬 ${p.replies.length} 条回复</span></div><div class="zpbody"><div class="zptitle">《${esc(p.title)}》</div><div style="font-size:11px;color:#9a9aa6;">📍 ${esc(p.loc||'新艾利都')}</div>${exp ? `<div class="zpcmts">${cmts}<button type="button" class="zpact" style="background:${chCol};" data-pfollow="${idx}">${actLabel}</button></div>` : `<div style="margin-top:6px;font-size:11px;color:${chCol};font-weight:800;">点击展开全部评论 ▾</div>`}</div></div>`;
    }).join('') + '</div>';
    body.querySelectorAll('.zpcard').forEach(card => {
      card.addEventListener('click', (e) => {
        if(e.target && e.target.hasAttribute('data-pfollow')) return;
        const idx = parseInt(card.getAttribute('data-pidx'), 10);
        expandedPostIdx = (expandedPostIdx === idx) ? -1 : idx;
        renderBody();
      });
    });
    body.querySelectorAll('[data-pfollow]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = state.posts[parseInt(btn.getAttribute('data-pfollow'),10)];
        if(!p) return;
        let cmd = `【绳网热帖发酵】绳网里区热帖《${p.title}》正在持续刷屏，让帖子里的匿名网友或相关女代理人顺着这条八卦直接介入当前剧情。`;
        if(p.channel === 'sky') cmd = `【算枢加密内网联动】浮空城罗斯凯利法内部加密通讯《${p.title}》正在算枢高层间暗流涌动，仅限浮空城内部相关角色顺着这条机密动向介入当前剧情（严格保持对地面公开绳网的保密隔离）。`;
        else if(p.channel === 'krampus') cmd = `【黑枝加密频段联动】坎卜斯黑枝内部加密频段简报《${p.title}》正在引发相关裁决官关注，让黑枝内部成员顺着这条加密通告介入当前剧情（严格保密不外泄至公开绳网）。`;
        else if(p.channel === 'secret_if') cmd = `【暗网静默档案联动】绝密加密频段简报《${p.title}》出现新动向，仅在暗线相关人物间推进后续博弈（严禁外泄至公开绳网）。`;
        runCmd(cmd);
        setModalOpen(false);
      });
    });
    return;
  }

  if(activeTab === 'roster'){
    if(galleryAgent){
      const info = ROSTER.find(r => r.name === galleryAgent) || { name: galleryAgent, f: '新艾利都', c: '#d8fa00', p: '' };
      const st = state.agents[galleryAgent];
      const b = cgState.singles[galleryAgent] || createEmptyBucket();
      const sfwKeys = Object.keys(b.sfw || {});
      const nsfwKeys = Object.keys(b.nsfw || {});
      if(!galleryState.sfwCat || !b.sfw[galleryState.sfwCat]) galleryState.sfwCat = sfwKeys[0] || '';
      if(!galleryState.nsfwCat || !b.nsfw[galleryState.nsfwCat]) galleryState.nsfwCat = nsfwKeys[0] || '';
      if(galleryState.tier === 'sfw' && !sfwKeys.length && nsfwKeys.length){ galleryState.tier = 'nsfw'; galleryState.nsfwOpen = true; }
      if(galleryState.tier === 'nsfw' && !nsfwKeys.length){ galleryState.tier = 'sfw'; galleryState.nsfwOpen = false; }

      const activeMap = galleryState.tier === 'nsfw' ? b.nsfw : b.sfw;
      const activeCat = galleryState.tier === 'nsfw' ? galleryState.nsfwCat : galleryState.sfwCat;
      const list = (activeCat && activeMap[activeCat]) ? activeMap[activeCat] : [];
      if(galleryState.idx >= list.length) galleryState.idx = 0;
      if(galleryState.idx < 0) galleryState.idx = Math.max(0, list.length - 1);
      const curEntry = list[galleryState.idx] || null;
      const tierLabel = galleryState.tier === 'nsfw' ? (`🔞 NSFW · ${activeCat}`) : (`SFW · ${activeCat || '默认'}`);
      const relStr = st ? (`${st.hasBond ? BOND_LV_NAMES[st.bondLv] + ' (' + st.bond + ')' : '已建联'}${st.breakCount > 0 ? ' · 破防×' + st.breakCount : ''}`) : '未接触';

      const sfwPills = sfwKeys.length ? sfwKeys.map(k => `<button type="button" class="zgal-pill ${galleryState.tier==='sfw'&&galleryState.sfwCat===k?'active':''}" data-gsfw="${esc(k)}">${esc(k)} (${b.sfw[k].length})</button>`).join('') : '<span style="font-size:11px;color:#8e8e9a;">暂无 SFW 图（放进 ' + esc(galleryAgent) + '/sfw/ 即可）</span>';
      const nsfwPills = nsfwKeys.map(k => `<button type="button" class="zgal-pill nsfw ${galleryState.tier==='nsfw'&&galleryState.nsfwCat===k?'active':''}" data-gnsfw="${esc(k)}">${esc(k)} (${b.nsfw[k].length})</button>`).join('');
      const thumbsHtml = list.length > 1 ? `<div class="zgal-thumbs">${list.slice(0, 18).map((en, idx) => `<div class="zgal-thumb ${galleryState.tier==='nsfw'?'nsfw':''} ${idx===galleryState.idx?'active':''}" data-gthumb="${idx}" title="${esc(en.name)}"><img data-gthumb-img="${idx}" alt="" /></div>`).join('')}</div>` : '';

      let mainHtml = '';
      if(cgState.needsPermission){
        mainHtml = `<div class="zdir-sec" style="text-align:center;padding:28px 16px;"><div style="font-size:13px;font-weight:900;color:#e4e4e7;margin-bottom:10px;">📂 已记住本地图包「${esc(cgCfg.folderName||'本地图包')}」，刷新后点一下恢复读取权限</div><button type="button" class="zfbtn active" id="zzz-gal-reauth" style="padding:7px 18px;font-size:12px;">🔓 一键恢复本地图包授权</button></div>`;
      }else if(!cgState.ready){
        const cAva0 = getCustomAgentAvatar(galleryAgent);
        mainHtml = `<div class="zdir-sec" style="text-align:center;padding:24px 16px;"><div style="font-size:13px;font-weight:900;color:#9a9aa6;margin-bottom:10px;">尚未挂载本地角色图包</div><div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;"><button type="button" class="zfbtn active" id="zzz-gal-gocg" style="padding:7px 18px;font-size:12px;">📂 前往「🖼️ 图包」挂载本地目录</button><button type="button" class="zfbtn" id="zzz-gal-set-ava" style="padding:7px 14px;font-size:12px;border-color:rgba(0,229,255,0.45);color:#00e5ff;">🖼️ ${cAva0 ? '更换自定义头像' : '设自定义头像'}</button>${cAva0 ? `<img id="zzz-gal-ava-prev" src="${cAva0}" alt="${esc(galleryAgent)}" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:1.5px solid #d8fa00;cursor:pointer;" /><button type="button" class="zfbtn" id="zzz-gal-clr-ava" style="padding:5px 10px;font-size:11px;color:#fca5a5;">↺ 恢复默认</button>` : ''}</div></div>`;
      }else{
        mainHtml = `
<div class="zgal-grid">
  <div class="zgal-frame ${galleryState.tier==='nsfw'?'is-nsfw':''}" id="zzz-gal-zoom" title="点击弹出全屏高清原图">
    ${curEntry ? `<img id="zzz-gal-main-img" alt="${esc(galleryAgent)}" /><span class="zgal-corner ${galleryState.tier==='nsfw'?'nsfw':''}">${esc(tierLabel)}</span><span class="zgal-idx">${galleryState.idx+1} / ${list.length}</span>` : `<div style="padding:18px;text-align:center;font-size:12px;color:#8e8e9a;font-weight:800;line-height:1.6;">「${esc(galleryAgent)}」暂未放入本地插图<br/><span style="font-size:11px;opacity:0.8;">将 2:3 竖图放进 ${esc(galleryAgent)}/sfw/ 或 nsfw/ 后刷新扫描即可</span></div>`}
  </div>
  <div class="zgal-side">
    <div style="font-size:11.5px;color:#cbd5e1;line-height:1.5;background:#16161c;border:1.5px solid #2b2b34;border-radius:11px;padding:8px 10px;">${esc(info.p || '')}</div>
    <div class="zgal-box ${galleryState.tier==='sfw'?'sfw-on':''}">
      <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:900;color:#d8fa00;"><span>第一层 · SFW 常规插图</span><span>${b.sfwCount} 张</span></div>
      <div class="zgal-pills">${sfwPills}</div>
    </div>
    <div class="zgal-box ${galleryState.nsfwOpen&&b.nsfwCount>0?'nsfw-on':''}">
      <button type="button" class="zgal-nsfw-btn ${b.nsfwCount===0?'is-empty':(galleryState.nsfwOpen?'open':'')}" id="zzz-gal-toggle-nsfw">
        <span>🔞 第二层 · ${esc(galleryAgent)} 私密图 (NSFW)</span>
        <span>${b.nsfwCount>0?(galleryState.nsfwOpen?'收起 ▴':`展开 ${b.nsfwCount} 张 ▾`):'暂无'}</span>
      </button>
      ${galleryState.nsfwOpen && b.nsfwCount > 0 ? `<div style="margin-top:8px;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:900;color:#ff85b3;"><span>NSFW 细分子类</span>${galleryState.tier==='nsfw'&&b.sfwCount>0?'<button type="button" class="zfbtn" id="zzz-gal-backsfw" style="padding:2px 9px;font-size:10.5px;">↩ 返回 SFW</button>':''}</div><div class="zgal-pills">${nsfwPills}</div></div>` : ''}
    </div>
    ${(() => {
      const cAva = getCustomAgentAvatar(galleryAgent);
      const avaCtrlHtml = `
        <button type="button" class="zfbtn" id="zzz-gal-set-ava" style="border-color:rgba(0,229,255,0.45);color:#00e5ff;" title="从本地选择外部图片文件作为 ${esc(galleryAgent)} 的专属头像">🖼️ ${cAva ? '更换头像' : '设自定义头像'}</button>
        ${cAva ? `<img id="zzz-gal-ava-prev" src="${cAva}" alt="${esc(galleryAgent)}" title="当前自定义头像（点击查看大图）" style="width:24px;height:24px;border-radius:50%;object-fit:cover;border:1.5px solid #d8fa00;cursor:pointer;flex-shrink:0;" /><button type="button" class="zfbtn" id="zzz-gal-clr-ava" style="padding:3px 8px;font-size:10.5px;color:#fca5a5;" title="清除自定义头像并恢复默认 SFW 立绘头像">↺ 恢复默认</button>` : ''}
      `;
      if(list.length){
        return `
    <div class="zgal-box">
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        <button type="button" class="zfbtn" id="zzz-gal-prev">◀ 上一张</button>
        <button type="button" class="zfbtn active" id="zzz-gal-next">🔄 下一张</button>
        <button type="button" class="zfbtn" id="zzz-gal-zoom2">🔍 全屏原图</button>
        ${avaCtrlHtml}
        <span style="font-size:10.5px;color:#8e8e9a;margin-left:auto;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📄 ${esc(curEntry.name)}</span>
      </div>
      ${thumbsHtml}
    </div>`;
      }
      return `
    <div class="zgal-box">
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        ${avaCtrlHtml}
        <span style="font-size:10.5px;color:#8e8e9a;">支持为该代理人单独上传本地图片作为对话气泡与私信头像</span>
      </div>
    </div>`;
    })()}
  </div>
</div>`;
      }

      body.innerHTML = `
<div class="zgal-top">
  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
    <button type="button" class="zfbtn" id="zzz-gal-back">← 返回代理人列表</button>
    <span style="font-size:15px;font-weight:900;color:#fff;border-left:4px solid ${info.c};padding-left:8px;">${esc(galleryAgent)}</span>
    <span style="font-size:11px;font-weight:800;color:#9a9aa6;">${esc(info.f)} · ${esc(relStr)}</span>
  </div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;">
    <button type="button" class="za-btn" style="flex:0 0 auto;padding:5px 12px;" id="zzz-gal-summon">⚡ 召唤出场</button>
    <button type="button" class="za-btn kk" style="flex:0 0 auto;padding:5px 12px;" id="zzz-gal-kk">💬 敲敲私信</button>
  </div>
</div>${mainHtml}`;

      D.getElementById('zzz-gal-back').addEventListener('click', () => { galleryAgent = ''; renderBody(); });
      D.getElementById('zzz-gal-summon').addEventListener('click', () => {
        runCmd(`【绳网召唤】此时，${formatSummonLabel(galleryAgent)}突然联系或来到了当前场景，自然切入并加入与{{user}}的互动。`);
        setModalOpen(false);
      });
      D.getElementById('zzz-gal-kk').addEventListener('click', () => { kkTarget = galleryAgent; galleryAgent = ''; switchTab('kk'); });
      const reauth = D.getElementById('zzz-gal-reauth');
      if(reauth) reauth.addEventListener('click', () => reconnectSavedFolder());
      const gocg = D.getElementById('zzz-gal-gocg');
      if(gocg) gocg.addEventListener('click', () => { galleryAgent = ''; switchTab('cg'); });
      const setAvaBtn = D.getElementById('zzz-gal-set-ava');
      if(setAvaBtn) setAvaBtn.addEventListener('click', () => {
        const targetNm = galleryAgent;
        pickLocalImageAsAvatarDataUrl(async (dataUrl) => {
          await saveCustomAvatarToIdb('agent:' + targetNm, dataUrl);
          try{ showToast(`已更新 ${targetNm} 的自定义头像`); }catch(e){}
          renderBody();
        });
      });
      const clrAvaBtn = D.getElementById('zzz-gal-clr-ava');
      if(clrAvaBtn) clrAvaBtn.addEventListener('click', async () => {
        const targetNm = galleryAgent;
        await deleteCustomAvatarFromIdb('agent:' + targetNm);
        try{ showToast(`已恢复 ${targetNm} 的默认头像`); }catch(e){}
        renderBody();
      });
      const avaPrevImg = D.getElementById('zzz-gal-ava-prev');
      if(avaPrevImg) avaPrevImg.addEventListener('click', () => {
        const u = getCustomAgentAvatar(galleryAgent);
        if(u) openCgLightbox(u, galleryAgent, `${galleryAgent} · 自定义头像`);
      });

      body.querySelectorAll('[data-gsfw]').forEach(btn => btn.addEventListener('click', () => {
        galleryState.tier = 'sfw'; galleryState.sfwCat = btn.getAttribute('data-gsfw'); galleryState.idx = 0; renderBody();
      }));
      body.querySelectorAll('[data-gnsfw]').forEach(btn => btn.addEventListener('click', () => {
        galleryState.tier = 'nsfw'; galleryState.nsfwOpen = true; galleryState.nsfwCat = btn.getAttribute('data-gnsfw'); galleryState.idx = 0; renderBody();
      }));
      const tNsfw = D.getElementById('zzz-gal-toggle-nsfw');
      if(tNsfw && b.nsfwCount > 0){
        tNsfw.addEventListener('click', () => {
          galleryState.nsfwOpen = !galleryState.nsfwOpen;
          if(galleryState.nsfwOpen){ galleryState.tier = 'nsfw'; galleryState.idx = 0; }
          else if(b.sfwCount > 0){ galleryState.tier = 'sfw'; galleryState.idx = 0; }
          renderBody();
        });
      }
      const bSfw = D.getElementById('zzz-gal-backsfw');
      if(bSfw) bSfw.addEventListener('click', () => { galleryState.tier = 'sfw'; galleryState.idx = 0; renderBody(); });
      const pBtn = D.getElementById('zzz-gal-prev');
      if(pBtn) pBtn.addEventListener('click', () => { if(list.length > 1){ galleryState.idx = (galleryState.idx - 1 + list.length) % list.length; renderBody(); } });
      const nBtn = D.getElementById('zzz-gal-next');
      if(nBtn) nBtn.addEventListener('click', () => { if(list.length > 1){ galleryState.idx = (galleryState.idx + 1) % list.length; renderBody(); } });
      body.querySelectorAll('[data-gthumb]').forEach(th => th.addEventListener('click', () => {
        galleryState.idx = parseInt(th.getAttribute('data-gthumb'), 10) || 0; renderBody();
      }));

      let resolvedMainSrc = '';
      if(curEntry){
        const mainImg = D.getElementById('zzz-gal-main-img');
        Promise.resolve(resolveCgEntry(curEntry, false)).then(res => {
          if(res && res.src && mainImg){ resolvedMainSrc = res.src; mainImg.src = res.src; }
        }).catch(() => {});
        const openZ = () => { if(resolvedMainSrc) openCgLightbox(resolvedMainSrc, galleryAgent, `${galleryAgent} · ${tierLabel} · ${curEntry.name}`); };
        const z1 = D.getElementById('zzz-gal-zoom'); if(z1) z1.addEventListener('click', openZ);
        const z2 = D.getElementById('zzz-gal-zoom2'); if(z2) z2.addEventListener('click', openZ);
      }
      if(list.length > 1){
        list.slice(0, 18).forEach((en, idx) => {
          const tImg = body.querySelector(`[data-gthumb-img="${idx}"]`);
          if(!tImg) return;
          Promise.resolve(resolveCgEntry(en, false)).then(res => { if(res && res.src) tImg.src = res.src; }).catch(() => {});
        });
      }
      return;
    }

    const facs = ['全部','已接触','♥ 彻底沦陷','🖼️ 有图','信赖 Lv.3+','已破防'].concat(Array.from(new Set(ROSTER.map(r=>r.f))));
    const searchHtml = `<div class="zsearch-bar"><input type="text" class="zsearch-inp" id="zzz-roster-search" value="${esc(rosterSearch)}" placeholder="🔍 搜索 66 名角色（中文名 / 英文名 / 昵称 / 阵营 / 关键词）..." />${rosterSearch ? '<button type="button" class="zfbtn" id="zzz-roster-clr">清空</button>' : ''}</div>`;
    const fHtml = '<div class="zfilters">' + facs.map(f => `<button type="button" class="zfbtn ${activeFaction===f?'active':''}" data-fac="${esc(f)}">${esc(f)}</button>`).join('') + '</div>';
    body.innerHTML = searchHtml + fHtml + '<div id="zzz-roster-grid-wrap"></div>';
    renderRosterGrid();
    const sInp = D.getElementById('zzz-roster-search');
    if(sInp){
      sInp.addEventListener('input', () => {
        rosterSearch = sInp.value;
        renderRosterGrid();
      });
    }
    const sClr = D.getElementById('zzz-roster-clr');
    if(sClr){
      sClr.addEventListener('click', () => { rosterSearch = ''; renderBody(); });
    }
    body.querySelectorAll('.zfbtn[data-fac]').forEach(b => b.addEventListener('click', ()=>{ activeFaction = b.getAttribute('data-fac'); renderBody(); }));
    return;
  }

  if(activeTab === 'vhs'){
    const capList = Array.isArray(state.captures) ? state.captures : [];
    const fairyList = Array.isArray(state.vhs) ? state.vhs : [];
    const curSub = (vhsSubTab === 'capture' || vhsSubTab === 'fairy')
      ? vhsSubTab
      : (capList.length > 0 ? 'capture' : 'fairy');
    const metListAll = Object.keys(state.agents || {}).filter(n => n !== 'Fairy' && ROSTER.some(r => r.name === n));
    const saveManualCapsToState = () => {
      state.manualCaptures = (Array.isArray(state.manualCaptures) ? state.manualCaptures : []).slice(0, MAX_ITEMS);
      parseAllMessages();
    };

    const buildCapCmd = (kind, c, viewerName) => {
      const stars = (Array.isArray(c.chars) && c.chars.length) ? c.chars.filter(n => n && n !== 'Fairy') : [];
      const starTxt = stars.length ? stars.join('、') : '画面中的她';
      const mediaTxt = c.kind === 'video' ? '剧情实拍视频' : '剧情实拍照片';
      const howTxt = c.detail ? `（原拍摄经过：${c.detail}）` : '';
      if(kind === 'review'){
        return `【相册翻旧账·当面重温实拍】当着${starTxt}的面掏出手机相册，点开当初亲手留下的${mediaTxt}《${c.title}》${howTxt}——一边放大画面细节一边故意重提当时是怎么把她哄/拍下来的，着重刻画她回忆涌上心头、从捂脸羞恼强撑体面到心理失衡(Daze)骤升的绝妙反差。`;
      }
      if(kind === 'lever'){
        return `【实拍铁证拿捏·心理施压】独处时缓缓亮出手机里存着的${mediaTxt}《${c.title}》${howTxt}，提醒${starTxt}这可是当初亲手拍下的清晰铁证，借此轻轻拿捏她的心理防线，迫使原本矜持的她心理失衡(Daze)飙升、羞耻妥协并答应一项平时绝不会松口的越界要求。`;
      }
      if(kind === 'share'){
        const vn = String(viewerName || '').trim() || '另一位女代理人';
        return `【实拍修罗场·给他人鉴赏】私下把存着${starTxt}画面的${mediaTxt}《${c.title}》${howTxt}展示给「${vn}」看，并顺口提起当时是怎么拍下来的——着重刻画「${vn}」看清细节后的震惊、嫉妒吃醋与不服输的暗自攀比，借机引爆她的心理动摇、争宠试探，或主动要求今晚也让你亲手给她拍一组更过分的。`;
      }
      return '';
    };

    const buildFairyCmd = (kind, v, viewerName) => {
      const stars = (Array.isArray(v.chars) && v.chars.length) ? v.chars.filter(n => n && n !== 'Fairy') : [];
      const starTxt = stars.length ? stars.join('、') : '画面中的她';
      const starBracket = stars.length ? `（主角：${starTxt}）` : '';
      if(kind === 'review'){
        return `【Fairy暗录曝光·试映室当面回放】邀约原本不知情的${starTxt}进入私密试映室，突然插盘放出 Fairy 后台静默留存的加密暗录《${v.title}》——让她措手不及地亲眼看着自己当初失态的画面、听着清晰录下的喘息声，着重刻画她惊慌捂脸、强撑否认到心理失衡(Daze)骤升的羞耻反差。`;
      }
      if(kind === 'lever'){
        return `【Fairy加密暗录·意外筹码】独处时轻描淡写地放出几秒 Fairy 后台静默记录的加密影像《${v.title}》${starBracket}，以“没想到当时连这段都被系统存档了”轻轻施压拿捏心理防线，推动原本矜持高冷的她心理失衡(Daze)飙升、羞耻妥协并答应一项越界条件。`;
      }
      if(kind === 'share'){
        const vn = String(viewerName || '').trim() || '另一位女代理人';
        return `【Fairy暗录修罗场·给他人鉴赏】私下将 Fairy 后台记录着${starTxt}失态画面的加密录像带《${v.title}》播放给「${vn}」观看——着重刻画「${vn}」认出画面主角后的震惊、嫉妒吃醋与暗自攀比，借机引爆她的心理防线动摇、争宠试探，或主动要求今晚也来拍一盘更狠的。`;
      }
      return '';
    };

    const rosterOptsAll = ROSTER.filter(r => r.name !== 'Fairy').map(r => `<option value="${esc(r.name)}">${metListAll.indexOf(r.name) !== -1 ? '★ ' : ''}${esc(r.name)}（${esc(r.f)}）</option>`).join('');
    const manualFormHtml = vhsManualOpen ? `<div class="zvhs-mform">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;font-weight:900;color:#fdba74;">➕ 手动补录一条剧情实拍珍藏（永久随当前存档保存并同步给AI记忆）</span>
        <button type="button" class="zfbtn" id="zzz-cap-mclose" style="font-size:10.5px;padding:2px 8px;">收起</button>
      </div>
      <div class="zvhs-mform-row">
        <select class="zvhs-share-sel" id="zzz-cap-mkind" style="flex:0 0 110px;"><option value="photo">📷 实拍照片</option><option value="video">🎥 实拍视频</option></select>
        <select class="zvhs-share-sel" id="zzz-cap-mchar" style="flex:0 1 180px;">${rosterOptsAll}</select>
        <input type="text" class="zvhs-minp" id="zzz-cap-mtitle" placeholder="片名/照片标题（如：更衣室红着脸比耶.jpg）" />
      </div>
      <textarea class="zvhs-mta" id="zzz-cap-mdetail" placeholder="记录怎么拍下来的（例如：在光映分署问询室里，趁她强撑体面时哄着她掀起裙边用手机拍下，她捂着脸小声催你马上删掉……）"></textarea>
      <div style="display:flex;justify-content:flex-end;gap:6px;">
        <button type="button" class="zvhs-btn b-review" id="zzz-cap-msave" style="padding:5px 14px;">💾 收入实拍珍藏</button>
      </div>
    </div>` : '';

    const subBarHtml = `<div class="zvhs-subbar">
      <div class="zvhs-subtabs">
        <button type="button" class="zvhs-stab ${curSub === 'capture' ? 'on-cap' : ''}" data-vsub="capture">📸 剧情实拍珍藏 (${capList.length})</button>
        <button type="button" class="zvhs-stab ${curSub === 'fairy' ? 'on-fairy' : ''}" data-vsub="fairy">🤖 Fairy 暗录档案 (${fairyList.length})</button>
      </div>
      <button type="button" class="zfbtn" id="zzz-cap-mopen" style="font-size:11px;font-weight:900;color:#fdba74;border-color:rgba(255,138,0,0.45);">${vhsManualOpen ? '收起补录' : '➕ 手动补录实拍'}</button>
    </div>`;

    let listHtml = '';
    if(curSub === 'capture'){
      if(!capList.length){
        listHtml = `<div class="zempty">暂无剧情实拍照片或视频。<br/><span style="font-size:11px;color:#94a3b8;">当正文剧情中亲手拍照、拍立得或录视频时会自动收录并完整保留「拍摄经过」；也可以点右上角「➕ 手动补录实拍」自行记录。</span></div>`;
      }else{
        listHtml = '<div class="zvhs-grid">' + capList.map((c, idx) => {
          const stars = (Array.isArray(c.chars) && c.chars.length) ? c.chars.filter(n => n && n !== 'Fairy') : [];
          const starSet = new Set(stars);
          const mediaBadge = c.kind === 'video' ? '🎥 实拍视频' : '📷 实拍照片';
          const starTags = '<div class="zvhs-chars">' + stars.map(nm => `<span class="zvhs-ctag">🎬 ${esc(nm)}</span>`).join('') + (c.loc ? `<span class="zvhs-ctag" style="color:#9a9aa6;">📍 ${esc(c.loc)}</span>` : '') + (c.manual ? '<span class="zvhs-ctag" style="color:#fdba74;border-color:rgba(255,138,0,0.45);">✍️ 手动收录</span>' : '') + '</div>';
          const isShareOpen = (capShareIdx === idx);
          let shareBoxHtml = '';
          if(isShareOpen){
            const quickMet = metListAll.filter(n => !starSet.has(n)).slice(0, 6);
            const allCandidates = ROSTER.filter(r => r.name !== 'Fairy' && !starSet.has(r.name));
            const pillsHtml = quickMet.length
              ? ('<div class="zvhs-share-pills">' + quickMet.map(nm => `<button type="button" class="zvhs-spill" data-cshare-pick="${idx}" data-cviewer="${esc(nm)}">🔥 给 ${esc(nm)} 看</button>`).join('') + '</div>')
              : '';
            const optHtml = allCandidates.map(r => `<option value="${esc(r.name)}">${metListAll.indexOf(r.name) !== -1 ? '★ ' : ''}${esc(r.name)}（${esc(r.f)}）</option>`).join('');
            shareBoxHtml = `<div class="zvhs-share-box">
              <div style="font-size:10.5px;font-weight:900;color:#ff85b3;">🔥 把这份实拍连同拍摄经过一起展示给谁看？</div>
              ${pillsHtml}
              <div class="zvhs-share-row">
                <select class="zvhs-share-sel" id="zzz-cap-sel-${idx}">${optHtml}</select>
                <button type="button" class="zvhs-btn b-share" style="padding:4px 10px;" data-cshare-go="${idx}">▶ 拿给她看</button>
              </div>
            </div>`;
          }
          return `<div class="zvcard zvhs-card-cap">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:10.5px;font-weight:900;color:#fda4af;margin-bottom:6px;">
              <span>${mediaBadge}${c.floor ? (' · #' + c.floor + 'F') : ''}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                ${c.floor ? `<button type="button" class="zvhs-jump" data-vjump="${c.floor}" title="在剧场模式中直达该楼层重温拍摄现场">🎬 回看#${c.floor}F</button>` : ''}
                ${c.manual ? `<button type="button" class="zvhs-jump" style="color:#fca5a5;border-color:rgba(248,113,113,0.45);" data-cdel="${esc(c.id)}" title="删除此条手动补录">✕</button>` : ''}
              </div>
            </div>
            <div style="font-size:13.5px;font-weight:900;color:#fff;margin-bottom:6px;border-left:4px solid #ff2a7a;padding-left:8px;line-height:1.4;">《${esc(c.title)}》</div>
            ${starTags}
            <div class="zvhs-detail"><b>📝 拍摄经过：</b>${esc(c.detail || '剧情中亲手拍下的私密影像珍藏')}</div>
            <div class="zvhs-acts">
              <button type="button" class="zvhs-btn b-review" data-cact="review" data-cidx="${idx}">🖼️ 掏相册当面翻看</button>
              <button type="button" class="zvhs-btn b-lever" data-cact="lever" data-cidx="${idx}">🔒 拿实拍铁证施压</button>
              <button type="button" class="zvhs-btn b-share" data-cact="share" data-cidx="${idx}">🔥 拿给另一位看 ${isShareOpen ? '▴' : '▾'}</button>
              <button type="button" class="zvhs-btn b-kk" data-cact="kk" data-cidx="${idx}">📱 敲敲把图发给她</button>
            </div>
            ${shareBoxHtml}
          </div>`;
        }).join('') + '</div>';
      }
    }else{
      if(!fairyList.length){
        listHtml = `<div class="zempty">Fairy 后台暗录档案暂无记录（每层楼的 Random Play VHS / Fairy 加密暗录会自动归档于此，最新 ${MAX_ITEMS} 份）</div>`;
      }else{
        listHtml = `<div style="font-size:11px;color:#94a3b8;margin-bottom:8px;padding:6px 10px;border-radius:8px;background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.22);">🤖 <b>Fairy 后台静默暗录</b>：每层楼由 Fairy 通过环境监控 / H.D.D. 暗线自动留存的加密片段（角色本人默认不知情，突然亮出更具意外反差）。</div>` +
        '<div class="zvhs-grid">' + fairyList.map((v, idx) => {
          const stars = (Array.isArray(v.chars) && v.chars.length) ? v.chars.filter(n => n && n !== 'Fairy') : [];
          const starSet = new Set(stars);
          const starTags = stars.length
            ? ('<div class="zvhs-chars">' + stars.map(nm => `<span class="zvhs-ctag">🎬 ${esc(nm)}</span>`).join('') + (v.loc ? `<span class="zvhs-ctag" style="color:#9a9aa6;">📍 ${esc(v.loc)}</span>` : '') + '</div>')
            : (v.loc ? `<div class="zvhs-chars"><span class="zvhs-ctag" style="color:#9a9aa6;">📍 ${esc(v.loc)}</span></div>` : '');
          const isShareOpen = (vhsShareIdx === idx);
          let shareBoxHtml = '';
          if(isShareOpen){
            const quickMet = metListAll.filter(n => !starSet.has(n)).slice(0, 6);
            const allCandidates = ROSTER.filter(r => r.name !== 'Fairy' && !starSet.has(r.name));
            const pillsHtml = quickMet.length
              ? ('<div class="zvhs-share-pills">' + quickMet.map(nm => `<button type="button" class="zvhs-spill" data-vshare-pick="${idx}" data-vviewer="${esc(nm)}">🔥 给 ${esc(nm)} 看</button>`).join('') + '</div>')
              : '';
            const optHtml = allCandidates.map(r => `<option value="${esc(r.name)}">${metListAll.indexOf(r.name) !== -1 ? '★ ' : ''}${esc(r.name)}（${esc(r.f)}）</option>`).join('');
            shareBoxHtml = `<div class="zvhs-share-box">
              <div style="font-size:10.5px;font-weight:900;color:#ff85b3;">🔥 选择要把这盘 Fairy 暗录私下放给哪位角色看：</div>
              ${pillsHtml}
              <div class="zvhs-share-row">
                <select class="zvhs-share-sel" id="zzz-vhs-sel-${idx}">${optHtml}</select>
                <button type="button" class="zvhs-btn b-share" style="padding:4px 10px;" data-vshare-go="${idx}">▶ 播放给她看</button>
              </div>
            </div>`;
          }
          return `<div class="zvcard">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:10.5px;font-weight:900;color:#9a9aa6;margin-bottom:6px;">
              <span>🤖 #${v.floor}F · ${esc(v.status)}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="zvhs-jump" data-vjump="${v.floor}" title="在剧场模式中直达并重温该楼层原剧情">🎬 回看#${v.floor}F</button>
                <span style="color:#00e5ff;">● FAIRY-REC</span>
              </div>
            </div>
            <div style="font-size:13.5px;font-weight:900;color:#fff;margin-bottom:6px;border-left:4px solid #d8fa00;padding-left:8px;line-height:1.4;">《${esc(v.title)}》</div>
            ${starTags}
            <div class="zvhs-acts">
              <button type="button" class="zvhs-btn b-review" data-vact="review" data-vidx="${idx}">📺 携本人当面复盘</button>
              <button type="button" class="zvhs-btn b-lever" data-vact="lever" data-vidx="${idx}">🔒 亮暗录作筹码</button>
              <button type="button" class="zvhs-btn b-share" data-vact="share" data-vidx="${idx}">🔥 放给另一位看 ${isShareOpen ? '▴' : '▾'}</button>
              <button type="button" class="zvhs-btn b-kk" data-vact="kk" data-vidx="${idx}">📱 敲敲发给她</button>
            </div>
            ${shareBoxHtml}
          </div>`;
        }).join('') + '</div>';
      }
    }

    body.innerHTML = subBarHtml + manualFormHtml + listHtml;

    body.querySelectorAll('[data-vsub]').forEach(btn => btn.addEventListener('click', () => {
      vhsSubTab = btn.getAttribute('data-vsub');
      vhsShareIdx = -1;
      capShareIdx = -1;
      renderBody();
    }));
    const mOpenBtn = D.getElementById('zzz-cap-mopen');
    if(mOpenBtn) mOpenBtn.addEventListener('click', () => { vhsManualOpen = !vhsManualOpen; renderBody(); });
    const mCloseBtn = D.getElementById('zzz-cap-mclose');
    if(mCloseBtn) mCloseBtn.addEventListener('click', () => { vhsManualOpen = false; renderBody(); });
    const mSaveBtn = D.getElementById('zzz-cap-msave');
    if(mSaveBtn) mSaveBtn.addEventListener('click', () => {
      const mk = (D.getElementById('zzz-cap-mkind') || {}).value === 'video' ? 'video' : 'photo';
      const mc = (D.getElementById('zzz-cap-mchar') || {}).value || '';
      const mt = String((D.getElementById('zzz-cap-mtitle') || {}).value || '').trim();
      const md = String((D.getElementById('zzz-cap-mdetail') || {}).value || '').trim();
      if(!mt && !md){ showToast('请至少填写片名或拍摄经过呀'); return; }
      const entry = {
        id: 'mcap_' + Date.now(),
        floor: lastChatLen || 0,
        kind: mk,
        title: mt || md.slice(0, 20),
        detail: md || mt,
        loc: (state.posts[0] && state.posts[0].loc) ? state.posts[0].loc : '',
        chars: mc ? [mc] : [],
        manual: true
      };
      if(!Array.isArray(state.manualCaptures)) state.manualCaptures = [];
      state.manualCaptures.unshift(entry);
      vhsManualOpen = false;
      vhsSubTab = 'capture';
      saveManualCapsToState();
      showToast(`📸 已收入剧情实拍珍藏：《${entry.title}》`);
    });
    body.querySelectorAll('[data-cdel]').forEach(btn => btn.addEventListener('click', () => {
      const did = btn.getAttribute('data-cdel');
      state.manualCaptures = (state.manualCaptures || []).filter(x => x && x.id !== did);
      saveManualCapsToState();
      showToast('已删除该条手动实拍记录');
    }));

    body.querySelectorAll('[data-vjump]').forEach(btn => btn.addEventListener('click', () => {
      const fl = parseInt(btn.getAttribute('data-vjump'), 10);
      const mesId = Number.isFinite(fl) && fl > 0 ? (fl - 1) : 0;
      setModalOpen(false);
      try{ vnOpenTheater(mesId); }catch(e){ showToast('无法打开剧场回看该楼层'); }
    }));

    body.querySelectorAll('[data-cact]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-cact');
      const idx = parseInt(btn.getAttribute('data-cidx'), 10);
      const c = capList[idx];
      if(!c) return;
      if(act === 'review' || act === 'lever'){
        runCmd(buildCapCmd(act, c, ''));
        setModalOpen(false);
        return;
      }
      if(act === 'share'){
        capShareIdx = (capShareIdx === idx) ? -1 : idx;
        renderBody();
        return;
      }
      if(act === 'kk'){
        const stars = (Array.isArray(c.chars) && c.chars.length) ? c.chars.filter(n => n && n !== 'Fairy' && ROSTER.some(r => r.name === n)) : [];
        if(stars.length){
          kkTarget = (director.protagonistMode === 'belle_futa' && stars[0] === '铃' && stars[1]) ? stars[1] : stars[0];
        }
        const mLbl = c.kind === 'video' ? '剧情实拍视频' : '剧情实拍照片';
        kkDraftText = `[发送${mLbl}：《${c.title}》｜拍摄经过：${String(c.detail || '').slice(0, 90)}] 翻手机相册又看到这份珍藏了，拍得超清楚——你猜猜我要不要一直留着？`;
        capShareIdx = -1;
        switchTab('kk');
        showToast(`📱 已将实拍珍藏装填至与 ${kkTarget} 的敲敲输入框（可直接发送或切上方对象）`);
      }
    }));
    body.querySelectorAll('[data-cshare-pick]').forEach(btn => btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-cshare-pick'), 10);
      const viewer = btn.getAttribute('data-cviewer') || '';
      const c = capList[idx];
      if(!c || !viewer) return;
      capShareIdx = -1;
      runCmd(buildCapCmd('share', c, viewer));
      setModalOpen(false);
    }));
    body.querySelectorAll('[data-cshare-go]').forEach(btn => btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-cshare-go'), 10);
      const c = capList[idx];
      const selEl = D.getElementById('zzz-cap-sel-' + idx);
      const viewer = selEl ? selEl.value : '';
      if(!c || !viewer) return;
      capShareIdx = -1;
      runCmd(buildCapCmd('share', c, viewer));
      setModalOpen(false);
    }));

    body.querySelectorAll('[data-vact]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-vact');
      const idx = parseInt(btn.getAttribute('data-vidx'), 10);
      const v = fairyList[idx];
      if(!v) return;
      if(act === 'review' || act === 'lever'){
        runCmd(buildFairyCmd(act, v, ''));
        setModalOpen(false);
        return;
      }
      if(act === 'share'){
        vhsShareIdx = (vhsShareIdx === idx) ? -1 : idx;
        renderBody();
        return;
      }
      if(act === 'kk'){
        const stars = (Array.isArray(v.chars) && v.chars.length) ? v.chars.filter(n => n && n !== 'Fairy' && ROSTER.some(r => r.name === n)) : [];
        if(stars.length){
          kkTarget = (director.protagonistMode === 'belle_futa' && stars[0] === '铃' && stars[1]) ? stars[1] : stars[0];
        }
        kkDraftText = `[发送Fairy后台暗录片段：《${v.title}》] 刚整理后台档案时发现 Fairy 连这段都静默录下来了，画质和收音都很清晰呢——今晚有空来我这儿“当面核对”一下要不要删掉吗？`;
        vhsShareIdx = -1;
        switchTab('kk');
        showToast(`📱 已装填暗录片段到与 ${kkTarget} 的敲敲输入框（可直接发送，或切换上方对象）`);
      }
    }));
    body.querySelectorAll('[data-vshare-pick]').forEach(btn => btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-vshare-pick'), 10);
      const viewer = btn.getAttribute('data-vviewer') || '';
      const v = fairyList[idx];
      if(!v || !viewer) return;
      vhsShareIdx = -1;
      runCmd(buildFairyCmd('share', v, viewer));
      setModalOpen(false);
    }));
    body.querySelectorAll('[data-vshare-go]').forEach(btn => btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-vshare-go'), 10);
      const v = fairyList[idx];
      const selEl = D.getElementById('zzz-vhs-sel-' + idx);
      const viewer = selEl ? selEl.value : '';
      if(!v || !viewer) return;
      vhsShareIdx = -1;
      runCmd(buildFairyCmd('share', v, viewer));
      setModalOpen(false);
    }));
    return;
  }
  if(activeTab === 'kk'){
    const sortedRoster = ROSTER.slice().sort((a,b) => {
      const aScore = (state.agents[a.name] ? 2 : 0) + (getKkLog(a.name).length ? 1 : 0);
      const bScore = (state.agents[b.name] ? 2 : 0) + (getKkLog(b.name).length ? 1 : 0);
      return bScore - aScore;
    });
    const opts = sortedRoster.map(r => {
      const metMark = state.agents[r.name] ? '★ ' : '';
      const cnt = getKkLog(r.name).length;
      const cntMark = cnt ? ` [💬${cnt}]` : '';
      return `<option value="${esc(r.name)}" ${r.name===kkTarget?'selected':''}>${metMark}${esc(r.name)}（${esc(r.f)}）${cntMark}</option>`;
    }).join('');
    const curInfo = ROSTER.find(r=>r.name===kkTarget) || { name: kkTarget, f: '新艾利都', c: '#d8fa00' };
    const curSec = getAgentSecrecyType(curInfo);
    const curSt = state.agents[kkTarget];
    const relTag = !curSt ? 'Lv.0 未建联·自然口吻' : (curSt.hasBond ? `${BOND_LV_NAMES[curSt.bondLv]}（${curSt.bond}）${curSt.breakCount>0?'·破防×'+curSt.breakCount:''}` : (curSt.broken ? '已破防·深层依恋' : `瞬时失衡${curSt.lastDaze}%`));
    const secBadge = curSec === 'sky' ? '🔒算枢加密' : (curSec === 'krampus' ? '🔒黑枝专线' : (curSec === 'secret_if' ? '🔒隐匿单线' : 'KNOCK-KNOCK'));
    const curLog = getKkLog(kkTarget);
    const bubbles = curLog.length ? curLog.map((m, idx) => {
      const isMe = m.from === 'me';
      const prevSame = idx > 0 && curLog[idx-1].from === m.from;
      const avaCol = isMe ? '#d8fa00' : curInfo.c;
      const myName = getUserDisplayName();
      const ch = isMe ? (myName.charAt(0) || '我') : (m.name || kkTarget).charAt(0);
      const tmStr = m.time || '刚刚';
      const customSrc = isMe ? getCustomUserAvatar() : getCustomAgentAvatar(kkTarget);
      const avaInner = customSrc ? `<img src="${customSrc}" alt="${esc(isMe?myName:kkTarget)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />` : esc(ch);
      return `<div class="zkk-row ${isMe?'me':'agent'}" style="${prevSame?'margin-top:-6px;':''}"><div class="zkk-ava" style="background:${avaCol};overflow:hidden;padding:0;${prevSame?'visibility:hidden;':''}">${avaInner}</div><div class="zkk-col">${prevSame?'':`<div class="zkk-meta"><span>${esc(isMe?(myName+'（我）'):kkTarget)}</span><span>${esc(tmStr)}</span></div>`}<div class="zkk-bub">${esc(m.text)}</div></div></div>`;
    }).join('') : `<div class="zempty" style="padding:24px;">和 ${esc(kkTarget)} 还没有私信记录，点上方「✨ AI发一条」或直接发消息开聊吧</div>`;
    const engineTag = kkCfg.mode === 'tavern' ? '酒馆内置模型' : (kkCfg.key ? `外接:${kkCfg.model}` : '未配置API');
    const volcPresets = /volces\.com/i.test(kkCfg.url || '') ? ['deepseek-v3-250324','doubao-1-5-pro-32k','doubao-seed-1-6-250615','deepseek-r1-250528'] : [];
    const quickModels = Array.from(new Set([].concat(kkCfg.recentModels || [], kkCfg.fetchedModels || [], volcPresets))).slice(0, 24);
    const mChipsHtml = quickModels.length ? `<div class="zkk-mchips">${quickModels.map(m => `<button type="button" class="zkk-mchip ${m===kkCfg.model?'cur':''}" data-pickm="${esc(m)}">${esc(m)}</button>`).join('')}</div>` : '';
    const cfgPanel = kkCfgOpen ? `
  <div class="zkk-cfg">
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;">
      <span style="font-size:11.5px;font-weight:900;color:#00e5ff;">⚙️ Knock-Knock 独立模型接口（默认走酒馆内置模型，外接 Key 仅存本地浏览器）</span>
      <div style="display:flex;gap:5px;">
        <button type="button" class="zkk-mini ${kkCfg.mode==='tavern'?'accent':''}" id="zzz-kk-m-tavern">酒馆内置模型（推荐）</button>
        <button type="button" class="zkk-mini ${kkCfg.mode==='custom'?'accent':''}" id="zzz-kk-m-custom">外接 OpenAI 兼容 API</button>
      </div>
    </div>
    ${kkCfg.mode === 'custom' ? `
    <div class="zkk-cfg-row">
      <input type="text" id="zzz-kk-url" value="${esc(kkCfg.url)}" placeholder="API地址 (如 https://api.deepseek.com/v1)" />
      <input type="password" id="zzz-kk-key" value="${esc(kkCfg.key)}" placeholder="API Key (sk-...)" />
      <input type="text" id="zzz-kk-model" value="${esc(kkCfg.model)}" placeholder="模型名 (推荐非思考快速模型如 deepseek-chat)" />
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
      <button type="button" class="zkk-mini accent" id="zzz-kk-save">💾 保存配置</button>
      <button type="button" class="zkk-mini" id="zzz-kk-fetch">🔄 拉取模型列表</button>
      <button type="button" class="zkk-mini" id="zzz-kk-test">⚡ 测试生成一条</button>
      <span style="font-size:10.5px;color:#9a9aa6;">全程经酒馆后端安全转发，零跨域且自动按关系进度与保密等级防OOC</span>
    </div>${mChipsHtml}` : `<div style="font-size:11.5px;color:#a5f3fc;">当前使用「酒馆内置模型（TavernHelper.generateRaw）」，自动注入角色精炼人设、当前关系分档与加密隔离规则。</div>`}
  </div>` : '';
    body.innerHTML = `
<div class="zkk-shell">
  <div class="zkk-top">
    <div class="zkk-top-main">
      <span style="font-size:11.5px;font-weight:900;color:${curSec==='public'?'#d8fa00':'#eab308'};font-style:italic;flex-shrink:0;">${secBadge}</span>
      <select class="zkk-sel" id="zzz-kk-sel">${opts}</select>
      <span class="zkk-reltag">${esc(relTag)} · ${esc(engineTag)}</span>
    </div>
    <div class="zkk-top-acts">
      <button type="button" class="zkk-mini" id="zzz-kk-gen" title="让当前角色主动发消息">✨ AI发一条</button>
      <button type="button" class="zkk-rnd" id="zzz-kk-rnd-met" title="优先从已建联角色中随机抽人查岗">🎲 已建联查岗</button>
      <button type="button" class="zkk-mini" id="zzz-kk-rnd-all" title="从全员66人中随机触发新邂逅">🌐 随机邂逅</button>
      <button type="button" class="zkk-mini" id="zzz-kk-regen" title="重新生成对方最后一条回复">🔄 重生成</button>
      <button type="button" class="zkk-mini" id="zzz-kk-undo" title="撤回上一轮私信">↩ 撤回</button>
      <button type="button" class="zkk-mini" id="zzz-kk-clr" title="清空当前角色私信">🗑️</button>
      <button type="button" class="zkk-mini ${kkCfgOpen?'accent':''}" id="zzz-kk-cfgbtn">⚙️</button>
    </div>
  </div>
  ${cfgPanel}
  <div class="zkk-chat" id="zzz-kk-chat">${bubbles}${kkBusy ? '<div class="zkk-row agent"><div class="zkk-ava" style="background:'+curInfo.c+'">…</div><div class="zkk-bub" style="opacity:0.75;">对方正在输入中...</div></div>' : ''}</div>
  <div class="zkk-foot">
    <div class="zkk-quick">
      <button type="button" class="zkk-qbtn" data-kkq="正好刚忙完手头的事，你现在方便过来一趟吗？">“现在方便过来一趟吗？”</button>
      <button type="button" class="zkk-qbtn" data-kkq="有件重要的私事想单独和你聊聊，别让外人知道。">“有件私事想单独聊聊”</button>
      <button type="button" class="zkk-qbtn" data-kkq="今晚把时间留给你一个人，你想去哪儿或者想做什么？">“今晚留给你一个人”</button>
    </div>
    <div class="zkk-input-row">
      <input type="text" class="zkk-inp" id="zzz-kk-inp" placeholder="给 ${esc(kkTarget)} 发私信（回车由AI按关系分档实时回复）..." />
      <button type="button" class="zkk-send" id="zzz-kk-send" ${kkBusy?'disabled':''}>发送私信</button>
      <button type="button" class="zkk-sync" id="zzz-kk-sync" title="把当前私信对话同步到酒馆主剧情">📌 同步主剧情</button>
    </div>
  </div>
</div>`;
    const chatBox = D.getElementById('zzz-kk-chat');
    if(chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    if(kkDraftText){
      const draftInp = D.getElementById('zzz-kk-inp');
      if(draftInp){ draftInp.value = kkDraftText; try{ draftInp.focus(); }catch(e){} }
      kkDraftText = '';
    }
    const sel = D.getElementById('zzz-kk-sel');
    sel.addEventListener('change', () => { kkTarget = sel.value; renderBody(); });
    D.getElementById('zzz-kk-cfgbtn').addEventListener('click', () => { kkCfgOpen = !kkCfgOpen; renderBody(); });
    const saveKkToChat = () => {
      const trimmed = {};
      Object.keys(kkHistory || {}).forEach(k => {
        if(Array.isArray(kkHistory[k]) && kkHistory[k].length) trimmed[k] = kkHistory[k].slice(-24);
      });
      state.kkHistory = trimmed;
      persistAndInject();
    };
    D.getElementById('zzz-kk-clr').addEventListener('click', () => {
      kkHistory[kkTarget] = [];
      saveKkToChat();
      renderBody();
      showToast(`已清空与 ${kkTarget} 的私信记录`);
    });
    if(kkCfgOpen){
      D.getElementById('zzz-kk-m-custom').addEventListener('click', () => { kkCfg.mode = 'custom'; saveKkCfg(); renderBody(); });
      D.getElementById('zzz-kk-m-tavern').addEventListener('click', () => { kkCfg.mode = 'tavern'; saveKkCfg(); renderBody(); showToast('已切换为酒馆内置模型生成'); });
      const saveBtn = D.getElementById('zzz-kk-save');
      if(saveBtn){
        const readInputs = () => {
          kkCfg.url = (D.getElementById('zzz-kk-url').value || '').trim();
          kkCfg.key = (D.getElementById('zzz-kk-key').value || '').trim();
          kkCfg.model = (D.getElementById('zzz-kk-model').value || '').trim();
          saveKkCfg();
        };
        saveBtn.addEventListener('click', () => { readInputs(); rememberModel(kkCfg.model); showToast('外接 API 配置已保存到本地浏览器'); renderBody(); });
        D.getElementById('zzz-kk-fetch').addEventListener('click', () => { readInputs(); fetchKkModels(); });
        D.getElementById('zzz-kk-test').addEventListener('click', async () => {
          readInputs();
          kkCfgOpen = false;
          await triggerAiMsg(kkTarget, true);
        });
        body.querySelectorAll('[data-pickm]').forEach(ch => ch.addEventListener('click', () => {
          kkCfg.model = ch.getAttribute('data-pickm');
          saveKkCfg();
          const inp = D.getElementById('zzz-kk-model');
          if(inp) inp.value = kkCfg.model;
          renderBody();
          showToast('已切换模型：' + kkCfg.model);
        }));
      }
    }
    const nowHM = () => { const d = new Date(); return String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0'); };
    const triggerAiMsg = async (targetName, isInit) => {
      if(kkBusy) return;
      kkBusy = true;
      renderBody();
      try{
        const reply = await callKkModel(targetName, isInit);
        const chunks = splitKkBubbles(reply);
        const tm = nowHM();
        chunks.forEach(t => getKkLog(targetName).push({ from: 'agent', name: targetName, text: t, time: tm }));
        saveKkToChat();
      }catch(err){
        showToast('AI 生成失败：' + (err && err.message ? err.message : err));
        if(isInit){
          const fb = KK_TEMPLATES[Math.floor(Math.random()*KK_TEMPLATES.length)];
          getKkLog(targetName).push({ from: 'agent', name: targetName, text: fb, time: nowHM() });
          saveKkToChat();
        }
      }finally{
        kkBusy = false;
        renderBody();
      }
    };
    D.getElementById('zzz-kk-gen').addEventListener('click', () => triggerAiMsg(kkTarget, true));
    D.getElementById('zzz-kk-rnd-met').addEventListener('click', () => {
      const metNames = Object.keys(state.agents).filter(n => ROSTER.some(r => r.name === n));
      if(!metNames.length){
        const safePool = ['铃','妮可','朱鸢','艾莲·乔','启明星'];
        kkTarget = safePool[Math.floor(Math.random()*safePool.length)];
        showToast(`当前暂无已建联记录，改为由熟人 ${kkTarget} 发来私信...`);
      }else{
        kkTarget = metNames[Math.floor(Math.random()*metNames.length)];
        showToast(`已建联角色 ${kkTarget} 正在发来查岗私信...`);
      }
      triggerAiMsg(kkTarget, true);
    });
    D.getElementById('zzz-kk-rnd-all').addEventListener('click', () => {
      const pick = ROSTER[Math.floor(Math.random()*ROSTER.length)];
      kkTarget = pick.name;
      showToast(`随机邂逅：${kkTarget} 正在通过专线发来消息...`);
      triggerAiMsg(kkTarget, true);
    });
    D.getElementById('zzz-kk-regen').addEventListener('click', () => {
      if(kkBusy) return;
      const log = getKkLog(kkTarget);
      if(!log.length){ triggerAiMsg(kkTarget, true); return; }
      while(log.length && log[log.length - 1].from === 'agent') log.pop();
      saveKkToChat();
      const hasUserTail = log.length > 0 && log[log.length - 1].from === 'me';
      triggerAiMsg(kkTarget, !hasUserTail);
    });
    D.getElementById('zzz-kk-undo').addEventListener('click', () => {
      if(kkBusy) return;
      const log = getKkLog(kkTarget);
      if(!log.length){ showToast('当前没有可撤回的消息'); return; }
      if(log[log.length - 1].from === 'agent'){
        while(log.length && log[log.length - 1].from === 'agent') log.pop();
        if(log.length && log[log.length - 1].from === 'me') log.pop();
      }else{
        log.pop();
      }
      saveKkToChat();
      renderBody();
      showToast('已撤回上一轮私信');
    });
    const sendChat = (txtRaw) => {
      const txt = (txtRaw || '').trim();
      if(!txt || kkBusy) return;
      getKkLog(kkTarget).push({ from: 'me', text: txt, time: nowHM() });
      saveKkToChat();
      triggerAiMsg(kkTarget, false);
    };
    body.querySelectorAll('[data-kkq]').forEach(b => b.addEventListener('click', () => sendChat(b.getAttribute('data-kkq'))));
    D.getElementById('zzz-kk-send').addEventListener('click', () => sendChat(D.getElementById('zzz-kk-inp').value));
    D.getElementById('zzz-kk-inp').addEventListener('keydown', (e) => { if(e.key === 'Enter') sendChat(e.target.value); });
    D.getElementById('zzz-kk-sync').addEventListener('click', () => {
      const logs = getKkLog(kkTarget).slice(-6);
      if(!logs.length){ showToast('当前没有可同步的私信记录'); return; }
      const targetLabel = formatSummonLabel(kkTarget);
      const scriptTxt = logs.map(m => (m.from === 'me' ? `{{user}}：“${m.text}”` : `${targetLabel}：“${m.text}”`)).join(' ； ');
      const prompt = `【私信联动】{{user}}刚在终端上和${targetLabel}进行了私信互动（${scriptTxt}）。请将这段私信自然融入当前主线剧情（如在场代理人察觉动静，或${targetLabel}顺着私信内容采取行动/赶来现场）。`;
      runCmd(prompt);
      setModalOpen(false);
    });
    return;
  }

  if(activeTab === 'cg'){
    const isFolder = cgCfg.source !== 'static';
    const hasPicker = typeof P.showDirectoryPicker === 'function';
    const singlePills = Object.keys(cgState.singles).map(nm => {
      const b = cgState.singles[nm];
      return `<span class="zcg-pill" data-cg-jump="${esc(nm)}" title="点击进入该角色插图画廊">${esc(nm)} <b>SFW:${b.sfwCount}</b><em>NSFW:${b.nsfwCount}</em></span>`;
    }).join('');
    const comboPills = cgState.combos.map(cb => `<span class="zcg-pill" style="border-color:#00e5ff;">合拍·${esc(cb.label)} <b>SFW:${cb.sfwCount}</b><em>NSFW:${cb.nsfwCount}</em></span>`).join('');

    body.innerHTML = `
<div class="zdir-sec">
  <div class="zdir-title"><span>🖼️ 本地角色插图总开关（仅影响状态栏「私密影像」页签 · 0 Token · 0 体积）</span></div>
  <div class="zdir-toggles" style="margin-bottom:8px;">
    <div class="zdir-tog ${cgCfg.enabled?'on':''}" id="zzz-cg-enable">
      <div><div style="font-size:12.5px;font-weight:900;color:#fff;margin-bottom:2px;">🖼️ 开启状态栏本地插图面板</div><div style="font-size:10.5px;color:#9a9aa6;">开启后，在状态栏「私密影像」磁带盒下方展示当前角色的 2:3 竖图（第一层 SFW / 第二层 NSFW 细分子类）</div></div>
      <span class="zdir-pill">${cgCfg.enabled?'已开启':'已关闭'}</span>
    </div>
    <div class="zdir-tog ${cgCfg.defaultExpandNsfw?'xp-on':''}" id="zzz-cg-defnsfw">
      <div><div style="font-size:12.5px;font-weight:900;color:#fff;margin-bottom:2px;">🔞 默认展开第二层 NSFW</div><div style="font-size:10.5px;color:#9a9aa6;">关闭时默认仅展示第一层 SFW 防社死，需手动点开第二层查看 NSFW；开启后默认直接展开</div></div>
      <span class="zdir-pill">${cgCfg.defaultExpandNsfw?'默认展开':'默认收起'}</span>
    </div>
  </div>
  <div class="zcg-stat-grid">
    <div class="zcg-stat"><b>${cgState.ready ? '已就绪' : (cgState.needsPermission ? '待点授权' : '未挂载')}</b><span>当前状态</span></div>
    <div class="zcg-stat"><b>${cgState.charCount}</b><span>已识别角色</span></div>
    <div class="zcg-stat"><b>${cgState.totalImages}</b><span>图片总数</span></div>
  </div>
  ${cgState.error ? `<div style="padding:8px 10px;border-radius:10px;background:#2b1117;border:1.5px solid #ff2a7a;color:#fda4af;font-size:11.5px;font-weight:800;">⚠️ ${esc(cgState.error)}</div>` : ''}
</div>

<div class="zdir-sec">
  <div class="zdir-title"><span>📂 双源读取模式（PC 本机直选 / 手机与局域网静态目录）</span></div>
  <div class="zdir-mode-grid">
    <button type="button" class="zdir-pace ${isFolder?'active':''}" data-cgsrc="folder"><b>💻 源1 · 直选电脑任意文件夹</b><small>无需搬运图片，支持任意盘符；Chrome/Edge 本机访问记住句柄，刷新点一下恢复授权</small></button>
    <button type="button" class="zdir-pace ${!isFolder?'active':''}" data-cgsrc="static"><b>☁️ 源2 · 在线图包 / 静态目录（默认推荐）</b><small>默认直连官方在线图包（免下载即看），亦支持本地 public/zzz_cg 静态目录，全设备免授权</small></button>
  </div>
  ${isFolder ? `
  <div class="zdir-subbox">
    <div style="font-size:11.5px;color:#cbd5e1;font-weight:800;">当前记录目录：<span style="color:#d8fa00;">${esc(cgCfg.folderName || '尚未选择')}</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;">
      ${cgState.needsPermission ? `<button type="button" class="zfbtn active" id="zzz-cg-reauth" style="padding:6px 14px;">🔓 一键恢复授权（${esc(cgCfg.folderName||'本地图包')}）</button>` : ''}
      ${hasPicker ? `<button type="button" class="zfbtn active" id="zzz-cg-pick" style="padding:6px 14px;">📁 选择本地图包总文件夹</button>` : ''}
      ${cgState.dirHandle ? `<button type="button" class="zfbtn" id="zzz-cg-rescan" style="padding:6px 12px;">↻ 重新扫描新增图片</button>` : ''}
      <label class="zfbtn" style="padding:6px 12px;cursor:pointer;display:inline-flex;align-items:center;">📂 兼容方式导入目录<input type="file" id="zzz-cg-fallback-inp" webkitdirectory multiple style="display:none;" /></label>
    </div>
    <div style="font-size:10.5px;color:#9a9aa6;line-height:1.5;">提示：电脑用 Chrome/Edge 访问 <code>localhost</code> 时推荐点「选择本地图包总文件夹」，随生随放零拷贝；如使用手机连局域网，请切至右侧「源2」。</div>
  </div>` : `
  <div class="zdir-subbox">
    <div style="font-size:11.5px;color:#cbd5e1;font-weight:800;">酒馆静态图包 URL 前缀（需先运行 <code>双击_生成目录与索引.bat</code> 生成 <code>manifest.json</code>）：</div>
    <div style="display:flex;gap:7px;flex-wrap:wrap;">
      <input type="text" class="zdir-inp" id="zzz-cg-static-inp" style="flex:1;min-width:180px;" value="${esc(cgCfg.staticBase||CG_DEFAULT_STATIC_BASE)}" placeholder="https://zzzcg.pages.dev" />
      <button type="button" class="zfbtn active" id="zzz-cg-static-load" style="padding:6px 16px;">⚡ 加载 / 刷新图包</button><button type="button" class="zfbtn" id="zzz-cg-static-reset" style="padding:6px 12px;">☁️ 官方在线源</button>
    </div>
    <div style="font-size:10.5px;color:#9a9aa6;line-height:1.5;">默认已预填官方在线图包 <code>https://zzzcg.pages.dev</code>（零下载直接看全套 399 张图）；如需离线本地读取，可将图包解压至 <code>SillyTavern/public/zzz_cg/</code> 并改为 <code>/zzz_cg</code>。</div>
  </div>`}
</div>

<div class="zdir-sec" style="margin-bottom:0;">
  <div class="zdir-title"><span>🗂️ 已扫描角色与目录结构规范</span></div>
  ${singlePills || comboPills ? `
  <div class="zcg-pill-list" style="margin-bottom:10px;">${singlePills}${comboPills}</div>` : `<div style="font-size:11.5px;color:#9a9aa6;margin-bottom:8px;">挂载图包后，此处会实时列出所有识别到的角色及 SFW / NSFW 图片数量。</div>`}
  <div class="zdir-prev" style="font-size:11px;color:#cbd5e1;">标准文件夹结构（纯单人，支持全卡 66 位角色及别名，多人同场可在状态栏逐位切人）：
图包总目录/
├── 星见雅/
│   ├── sfw/           ← 第一层展示（可继续建 日常/ 泳装/ 等子目录）
│   └── nsfw/          ← 第二层展开（子文件夹名自动变成分类按钮，如 半脱诱惑/ 口交/ 乳交/ 后入/ 女上位/）
└── 朱鸢/</div>
</div>`;

    D.getElementById('zzz-cg-enable').addEventListener('click', () => {
      cgCfg.enabled = !cgCfg.enabled;
      saveCgCfg();
      notifyCgListeners();
      renderAll();
      showToast(cgCfg.enabled ? '已开启本地插图面板' : '已关闭本地插图面板');
    });
    D.getElementById('zzz-cg-defnsfw').addEventListener('click', () => {
      cgCfg.defaultExpandNsfw = !cgCfg.defaultExpandNsfw;
      saveCgCfg();
      notifyCgListeners();
      renderBody();
      showToast(cgCfg.defaultExpandNsfw ? '第二层 NSFW 已设为默认展开' : '第二层 NSFW 已设为默认收起防社死');
    });
    body.querySelectorAll('[data-cgsrc]').forEach(b => b.addEventListener('click', () => {
      cgCfg.source = b.getAttribute('data-cgsrc');
      saveCgCfg();
      renderBody();
    }));
    const pickBtn = D.getElementById('zzz-cg-pick');
    if(pickBtn) pickBtn.addEventListener('click', () => pickLocalCgFolder());
    const reauthBtn = D.getElementById('zzz-cg-reauth');
    if(reauthBtn) reauthBtn.addEventListener('click', () => reconnectSavedFolder());
    const rescanBtn = D.getElementById('zzz-cg-rescan');
    if(rescanBtn) rescanBtn.addEventListener('click', () => { if(cgState.dirHandle) scanDirectoryHandle(cgState.dirHandle); });
    const fbInp = D.getElementById('zzz-cg-fallback-inp');
    if(fbInp) fbInp.addEventListener('change', (e) => { if(e.target && e.target.files) importFromFileList(e.target.files); });
    const stLoad = D.getElementById('zzz-cg-static-load');
    if(stLoad) stLoad.addEventListener('click', () => {
      const inp = D.getElementById('zzz-cg-static-inp');
      cgCfg.staticBase = (inp && inp.value ? inp.value : CG_DEFAULT_STATIC_BASE).trim();
      saveCgCfg();
      loadStaticCgManifest(false);
    });
    const stReset = D.getElementById('zzz-cg-static-reset');
    if(stReset) stReset.addEventListener('click', () => {
      const inp = D.getElementById('zzz-cg-static-inp');
      if(inp) inp.value = CG_DEFAULT_STATIC_BASE;
      cgCfg.source = 'static';
      cgCfg.staticBase = CG_DEFAULT_STATIC_BASE;
      saveCgCfg();
      loadStaticCgManifest(false);
    });
    body.querySelectorAll('[data-cg-jump]').forEach(p => p.addEventListener('click', () => {
      openAgentGallery(p.getAttribute('data-cg-jump'));
    }));
    return;
  }

  if(activeTab === 'director'){
    enforceDirectorMutualExclusion();
    const isWise = director.protagonistMode === 'wise';
    const isFutaBelle = director.protagonistMode === 'belle_futa';
    const isCustom = director.protagonistMode === 'custom';
    const canNtlWise = !isWise;
    const isObs = isCustom && director.fairyMode === 'observer';
    const paces = [
      { id: 'slow', title: '🌸 纯爱拉扯慢热', desc: '放缓发情/失衡攀升，侧重暧昧试探、羞耻反差与细腻心理拉扯' },
      { id: 'normal', title: '⚡ 标准三阶段渐进', desc: '按默认 0~59% / 60~99% / 100% 三阶段 + 转场自然冷却推进' },
      { id: 'fast', title: '🔥 极速破防直球', desc: '最高优先级覆盖慢热限制，大幅加快失衡累积与 100% 破防连携' }
    ];
    const oneshots = [
      { key: 'onceBreak60', title: '⚡ 冲破 60% 临界点', desc: '下轮生效：推过 60% 失衡红线，触发前段冷傲→断崖崩坏反差' },
      { key: 'onceKnock', title: '🚪 吃醋查岗撞破', desc: '下轮生效：安排符合地点的吃醋角色敲门或撞见现场，制造修罗场' },
      { key: 'onceFestival', title: '🏮 切入拓金日 / 夏日活动', desc: '下轮生效：自然切入原作「拓金日」（点灯巡游/澄辉坪灯会）或「夏日度假活动」（绮梦度假村）' },
      { key: 'onceFairyHijack', title: '📡 Fairy 暗中截胡', desc: isObs ? '当前「纯后台观测」模式下不可用（无AI剧情干涉）' : '下轮生效：Fairy 暗中篡改联络坐标或屏蔽监控，将目标截胡引至私密点', disabled: isObs },
      { key: 'onceEncrypted', title: '🔒 加密突发通讯', desc: '下轮生效：插入一条加密紧急情报/暗线突发联络推动剧情转折' }
    ];
    const xpTogs = [
      { key: 'zeroBond', title: '🧊 零好感初遇', desc: '新登场角色强制以永久信赖 Lv.0(0~19) 陌生戒备起手，拒绝天生白给' },
      { key: 'antiBullshit', title: '🛡️ 硬核防口胡反制', desc: 'Lv.0~Lv.1 低信赖强推必遭符合战力/职务的物理阻拦与扣信赖（Lv.2+放宽）' },
      { key: 'xpMouthMask', title: '💋 禁嘴嗅闻打码', desc: '低信赖护唇拒吻时，特写隔衣/颈侧/发梢嗅闻与克制摩挲张力' },
      { key: 'xpCondomKeep', title: '🎈 避孕套贴身收藏', desc: '覆盖默认无套规则：戴套射满打结，藏入胸衣夹层或袜圈贴身带离' },
      { key: 'xpSmallHover', title: '🩰 小只马雌悬浮', desc: '娇小体型扶桌后入顶至双脚离地，2~3 句死死聚焦晃动小腿与蜷缩脚趾' },
      { key: 'xpLipstickLoop', title: '💄 口红循环覆盖（保素颜）', desc: '盖章→深喉舔净→再盖章+多女互舔情绪锁（严禁给 25 位素颜角色涂口红）' },
      { key: 'xpPubicMacro', title: '🔍 痕毛微距特写', desc: '仅在深喉/贴脸因果前提下限量 1~2 根沾唾液黏于唇角/脸颊的微距镜头' },
      { key: 'asmrVoice', title: '🎧 日式同人音声（ASMR）腔调', desc: '一键联动开启 5 条 ASMR 音声世界书（贴耳舔耳/乳头责/细腻口交/分层水声喘息），严守素颜红线与日常隔离' },
      { key: 'asmrBilingual', title: '🇯🇵 中日双语同人音声对白', desc: '一键开启「日语原声 + 中文译文」双语配音格式，自动兼容对话气泡头像与剧场同屏双语展示' }
    ];
    const togs = [
      { key: 'forceOptions', title: '⚡ 强制 9 条行动选项（Depth 0 追尾锁）', desc: '一键同步开启世界书《行动选项》并在 Depth 0 末尾硬锁定输出，彻底防模型写完状态栏漏吐选项（关闭 0 Token）' },
      { key: 'harem', title: '🔥 常驻修罗场 / 乱入', desc: '持续伺机让吃醋女代理人介入现场，升级多女争夺或双飞连携' },
      { key: 'fairy', title: '🤖 Fairy 高频毒舌吐槽', desc: isObs ? '当前「纯后台观测」模式下不触发剧情内吐槽' : '显著增强超级AI Fairy 在正文与监测中的冷面毒舌拆台与拱火', disabled: isObs },
      { key: 'liveIk', title: '📡 平行绳网弹幕加料', desc: '平行观影评论区每轮生成 3~4 条以上高能马甲吃瓜/吃醋玩梗跟帖（纯彩蛋，不干涉主线）' },
      { key: 'vhsRec', title: '📼 私密影像实录视角', desc: '强化隐秘录像带/加密影像镜头感并将归档状态设为正在高清录制中' },
      { key: 'strictEncrypt', title: '🔒 严守加密保密隔离', desc: '强制封锁浮空城/黑枝/暗线情报不外泄至地面公开绳网或无关角色' }
    ];
    const corePrev = buildDirectorCorePrompt();
    const modPrev = buildDirectorModulesPrompt() || '（未开启 Depth 2 硬核/XP 模块 → 0 Token 占用）';

    body.innerHTML = `
<div class="zdir-sec">
  <div class="zdir-title"><span>👤 主角身份卡与 Fairy 三轨权限（切换自动联锁世界书）</span><button type="button" class="zfbtn" id="zzz-dir-reset">↺ 全部恢复默认</button></div>
  <div class="zdir-mode-grid-3">
    <button type="button" class="zdir-pace ${isWise?'active':''}" data-pmode="wise"><b>📼 模式A · 法厄同·兄长位</b><small>扮演男店长兼法厄同；自动关闭《哲(独立NPC)》与扶她铃防分身，支持酒馆名顶替或强制叫哲</small></button>
    <button type="button" class="zdir-pace ${isFutaBelle?'active':''}" data-pmode="belle_futa"><b>⚡ 模式B · 扶她化·铃（闺蜜/隐奸）</b><small>扮演短裙藏巨物的双性妹妹「铃」（自动切换扶她铃世界书、开启哲独立NPC），支持闺蜜反攻与瞒哥隐奸 NTL</small></button>
    <button type="button" class="zdir-pace ${isCustom?'active':''}" data-pmode="custom"><b>🕶️ 模式C · 自定义他角 / 反串</b><small>完全解绑兄妹（自动开启哲与女性版铃独立NPC），自由定制身份或反串，支持 Root-0 暗线与 NTL</small></button>
  </div>
  ${isWise ? `
  <div class="zdir-subbox" style="border-color:rgba(216,250,0,0.45);">
    <div style="font-size:11.5px;font-weight:900;color:#d8fa00;">🏷️ 模式A 姓名防冲突策略（彻底杜绝“哲”与酒馆名撞车分身）</div>
    <div class="zdir-mode-grid" style="margin-bottom:4px;">
      <button type="button" class="zdir-pace ${director.modeANamePolicy!=='wise'?'active':''}" data-aname="user"><b>✨ 用酒馆名顶替原位（默认推荐）</b><small>你的酒馆名完全覆盖兄长/法厄同身份，全宇宙查无“哲”此人，绝不写双名括号或分身</small></button>
      <button type="button" class="zdir-pace ${director.modeANamePolicy==='wise'?'active':''}" data-aname="wise"><b>🎬 强制代入原著「哲」</b><small>自动开启《哲》世界书并忽略酒馆用户名，全程以原著男主「哲」称呼你</small></button>
    </div>
    <div style="font-size:11px;color:#d4d4d8;line-height:1.45;">• <b>世界书自动联锁</b>：${esc(_lastLoreSyncNote || '自动关闭《哲(独立NPC)》《铃(扶她化)》、开启《铃(女性攻略版)》')}</div>
  </div>` : ''}
  ${isFutaBelle ? `
  <div class="zdir-subbox" style="border-color:#a855f7;">
    <div style="font-size:11.5px;font-weight:900;color:#f0abfc;">⚡ 模式B · 扶她化·铃 世界书自动联锁已激活</div>
    <div style="font-size:11px;color:#d4d4d8;line-height:1.5;">
      • <b>世界书状态</b>：${esc(_lastLoreSyncNote || '自动关闭《铃（女性攻略版）》、开启《铃（扶她化·主角第二选择）》')}<br/>
      • <b>专属玩法</b>：以“同为女孩子”零防备闺蜜身份引全城御姐入室掀裙反攻；配合下方开启【NTL 背德夺爱 · 靶子：NPC 哲】，即可体验瞒着楼下亲哥哲一墙之隔无声隐奸撬走哥哥后宫！
    </div>
  </div>` : ''}
  ${isCustom ? `
  <div class="zdir-subbox">
    <div style="font-size:11.5px;font-weight:900;color:#00e5ff;">🤖 Fairy 权限定位（他角模式二选一）</div>
    <div class="zdir-mode-grid" style="margin-bottom:0;">
      <button type="button" class="zdir-pace ${!isObs?'active':''}" data-fmode="root0"><b>⚡ Root-0 隐秘第二主人（默认）</b><small>Fairy 底层暗中效忠你，在哲/铃/外人面前装不认识，可帮你暗中截胡与屏蔽监控</small></button>
      <button type="button" class="zdir-pace ${isObs?'active':''}" data-fmode="observer"><b>👁️ 纯后台系统观测（零干涉）</b><small>剧情内与 Fairy 互不相识、零外挂介入，最适合反串原著角色或硬核纯旅人路线</small></button>
    </div>
    <div style="font-size:11px;font-weight:800;color:#9a9aa6;">快捷身份预设（点击一键填入）：</div>
    <div class="zdir-presets">${IDENTITY_PRESETS.map(p => `<button type="button" class="zdir-preset" data-preset="${p.id}">${esc(p.label)}</button>`).join('')}</div>
    <div class="zdir-inps">
      <input type="text" class="zdir-inp" id="zzz-dir-cname" value="${esc(director.customName||'')}" placeholder="自定义姓名/代号（留空用酒馆用户名）" />
      <input type="text" class="zdir-inp" id="zzz-dir-ccall" value="${esc(director.customCall||'')}" placeholder="女角色常用称谓（如：先生 / 阁下 / 长官）" />
    </div>
    <input type="text" class="zdir-inp" id="zzz-dir-cbio" value="${esc(director.customBio||'')}" placeholder="一句话背景特质（如：TOPS隐秘财阀 / 反串浅羽悠真...）" />
    <div style="display:flex;justify-content:flex-end;gap:6px;">
      <button type="button" class="zfbtn" id="zzz-dir-id-save" style="background:#00e5ff;color:#000;">💾 应用他角身份</button>
    </div>
  </div>` : ''}
  ${(() => {
    const uAva = getCustomUserAvatar();
    const uName = getUserDisplayName();
    return `
  <div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(12,13,18,0.72);border:1px solid rgba(216,250,0,0.22);display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
    <div id="zzz-dir-uava-prev" style="width:44px;height:44px;border-radius:50%;overflow:hidden;background:#d8fa00;color:#000;border:2px solid #000;box-shadow:0 0 0 1.5px #d8fa00;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;flex-shrink:0;cursor:${uAva?'pointer':'default'};">${uAva ? `<img src="${uAva}" alt="${esc(uName)}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : esc((uName||'我').slice(0,1))}</div>
    <div style="flex:1 1 180px;min-width:0;">
      <div style="font-size:12.5px;font-weight:900;color:#fff;">👤 主角头像（${esc(uName)}）</div>
      <div style="font-size:10.5px;color:#9a9aa6;margin-top:2px;">选择本地图片作为你的专属头像，同步生效于正文对话气泡、敲敲私信与剧场设置（本地持久保存）</div>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button type="button" class="zfbtn" id="zzz-dir-uava-set" style="background:#d8fa00;color:#000;font-weight:900;">🖼️ 选择图片换头像</button>
      ${uAva ? '<button type="button" class="zfbtn" id="zzz-dir-uava-clr" style="color:#fca5a5;">↺ 恢复默认</button>' : ''}
    </div>
  </div>`;
  })()}
</div>

<div class="zdir-sec">
  <div class="zdir-title"><span style="color:#ff2a7a;">💔 NTL 背德夺爱引擎（撬墙角/覆写忠贞）</span></div>
  <div class="zdir-toggles" style="margin-bottom:${director.ntlEnabled?'8px':'0'};">
    <div class="zdir-tog ${director.ntlEnabled?'ntl-on':''}" data-tog="ntlEnabled">
      <div><div style="font-size:12.5px;font-weight:900;color:#fff;margin-bottom:2px;">💔 开启 NTL 背德夺爱模式</div><div style="font-size:10.5px;color:#9a9aa6;">强化一墙之隔、愧疚撕扯、当面/耳麦连线背叛与逐步覆写原配忠贞的极致背德感</div></div>
      <span class="zdir-pill">${director.ntlEnabled?'已开启':'已关闭'}</span>
    </div>
  </div>
  ${director.ntlEnabled ? `
  <div class="zdir-mode-grid" style="margin-bottom:0;">
    <button type="button" class="zdir-pace ${(!canNtlWise)?'is-disabled':(director.ntlTarget==='wise'?'active':'')}" data-ntlt="wise" data-dis="${!canNtlWise?'1':'0'}"><b>${!canNtlWise?'🔒 靶子：NPC 哲（模式A哲线已锁定）':(isFutaBelle?'🎯 靶子：楼下亲哥哲（妹妹隐奸撬后宫）':'🎯 靶子：NPC 哲（法厄同）')}</b><small>${!canNtlWise?'当前为哲模式无法自己绿自己，请先在上方切至【模式B·扶她化铃】或【模式C·自定义他角】':(isFutaBelle?'瞒着楼下对账的亲哥哥哲，以闺蜜谈心看片为名一墙之隔无声隐奸撬走薇薇安、朱鸢、星见雅、月城柳、艾莲等':'撬走铃、薇薇安、朱鸢、星见雅、月城柳等与哲亲近的角色')}</small></button>
    <button type="button" class="zdir-pace ${director.ntlTarget==='canon'?'active':''}" data-ntlt="canon" data-dis="0"><b>🎯 靶子：官配 / 上司 / 搭档</b><small>切入原有搭档、组织誓约、家族名分或职权压迫下的背德越界夺爱</small></button>
  </div>` : ''}
</div>

<div class="zdir-sec">
  <div class="zdir-title"><span>⚡ 节奏档位与单次爆点发射（单次用完自动复位）</span></div>
  <div class="zdir-paces" style="margin-bottom:10px;">${paces.map(p => `<button type="button" class="zdir-pace ${director.pace===p.id?'active':''}" data-pace="${p.id}"><b>${p.title}</b><small>${p.desc}</small></button>`).join('')}</div>
  <div class="zdir-toggles">${oneshots.map(t => `<div class="zdir-tog ${t.disabled?'is-disabled':(director[t.key]?'once-on':'')}" data-tog="${t.key}" data-dis="${t.disabled?'1':'0'}"><div><div style="font-size:12px;font-weight:900;color:#fff;margin-bottom:2px;">${t.title}</div><div style="font-size:10.5px;color:#9a9aa6;">${t.desc}</div></div><span class="zdir-pill">${t.disabled?'不可用':(director[t.key]?'下轮触发':'未激活')}</span></div>`).join('')}</div>
</div>

<div class="zdir-sec">
  <div class="zdir-title"><span style="color:#ff70c8;">🔥 硬核约束与 5 大 XP 微距规范（Depth 2 按需注入 · 关闭 0 Token）</span></div>
  <div class="zdir-toggles">${xpTogs.map(t => `<div class="zdir-tog ${director[t.key]?'xp-on':''}" data-tog="${t.key}"><div><div style="font-size:12px;font-weight:900;color:#fff;margin-bottom:2px;">${t.title}</div><div style="font-size:10.5px;color:#9a9aa6;">${t.desc}</div></div><span class="zdir-pill">${director[t.key]?'已激活':'关闭(0T)'}</span></div>`).join('')}</div>
</div>

<div class="zdir-sec">
  <div class="zdir-title"><span>🎛️ 常规持续事件开关 & 自定义导演备注</span></div>
  <div class="zdir-toggles" style="margin-bottom:10px;">${togs.map(t => `<div class="zdir-tog ${t.disabled?'is-disabled':(director[t.key]?'on':'')}" data-tog="${t.key}" data-dis="${t.disabled?'1':'0'}"><div><div style="font-size:12px;font-weight:900;color:#fff;margin-bottom:2px;">${t.title}</div><div style="font-size:10.5px;color:#9a9aa6;">${t.desc}</div></div><span class="zdir-pill">${t.disabled?'不可用':(director[t.key]?'已开启':'已关闭')}</span></div>`).join('')}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;">
    <span style="font-size:11.5px;font-weight:800;color:#d4d4d8;">📝 自定义导演备注（免写 OOC 括号）：</span>
    <div style="display:flex;gap:5px;"><button type="button" class="zfbtn" id="zzz-dir-note-save" style="background:#d8fa00;color:#000;">💾 应用备注</button><button type="button" class="zfbtn" id="zzz-dir-note-clr">清空</button></div>
  </div>
  <textarea class="zdir-ta" id="zzz-dir-custom" placeholder="例如：今晚在澄辉坪拓金灯会二楼雅间推进红豆与启明星的微醺拉扯，转场回六分街后自然冷却发情度...">${esc(director.customNote || '')}</textarea>
</div>


${(() => {
  const mf = zzzHotState.manifest;
  const anyUpd = zzzHotHasAnyUpdate();
  const targetVer = (mf && mf.appVersion) ? String(mf.appVersion) : zzzHotRuntime.version;
  const wbVerShow = zzzHotCfg.lastWbVersion || zzzHotRuntime.version;
  const regVerShow = zzzHotCfg.lastRegexVersion || zzzHotRuntime.version;
  const pillStyle = (hasUpd) => hasUpd
    ? 'display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:900;background:rgba(255,42,122,0.18);border:1px solid rgba(255,42,122,0.55);color:#ff85b3;'
    : 'display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:800;background:rgba(74,222,128,0.12);border:1px solid rgba(74,222,128,0.35);color:#86efac;';
  const mainBtnLabel = zzzHotState.upgrading
    ? ('⏳ ' + esc(zzzHotState.upgradeStep || '正在一键升级...'))
    : (anyUpd
      ? ('🚀 一键升级到最新版本' + (mf && mf.appVersion ? (' (v' + esc(mf.appVersion) + ')') : ''))
      : ('✅ 已是最新版本 (v' + esc(zzzHotRuntime.version) + ') · 点此一键重新检查并同步'));
  const mainBtnStyle = zzzHotState.upgrading
    ? 'width:100%;padding:11px 14px;border-radius:12px;background:#334155;color:#e2e8f0;border:2px solid #000;font-size:13.5px;font-weight:900;cursor:wait;margin-bottom:8px;'
    : (anyUpd
      ? 'width:100%;padding:11px 14px;border-radius:12px;background:linear-gradient(90deg,#d8fa00 0%,#00e5ff 100%);color:#000;border:2px solid #000;box-shadow:0 3px 0 #000,0 0 16px rgba(216,250,0,0.32);font-size:13.5px;font-weight:900;cursor:pointer;margin-bottom:8px;'
      : 'width:100%;padding:10px 14px;border-radius:12px;background:linear-gradient(90deg,rgba(216,250,0,0.22),rgba(0,229,255,0.18));color:#f4f5f8;border:1.5px solid rgba(216,250,0,0.45);font-size:12.5px;font-weight:900;cursor:pointer;margin-bottom:8px;');
  return `
<div class="zdir-sec" style="border-color:rgba(0,229,255,0.38);">
  <div class="zdir-title">
    <span style="color:#00e5ff;">☁️ 云端一键热更中心</span>
    <span style="font-size:11px;font-weight:800;color:#d8fa00;">当前运行：v${esc(zzzHotRuntime.version)}${anyUpd ? (' <span style="color:#ff85b3;">· 发现新版 v' + esc(targetVer) + '</span>') : ''}</span>
  </div>
  <button type="button" id="zzz-hot-upgrade-all" style="${mainBtnStyle}" ${zzzHotState.upgrading ? 'disabled' : ''}>${mainBtnLabel}</button>
  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
    <span style="${pillStyle(zzzHotState.hasAppUpdate)}">⚡ 前端 v${esc(zzzHotRuntime.version)}${zzzHotState.hasAppUpdate && mf ? (' → v' + esc(mf.appVersion)) : ''}</span>
    <span style="${pillStyle(zzzHotState.hasWbUpdate)}">📚 世界书 v${esc(wbVerShow)}${zzzHotState.hasWbUpdate && mf ? (' → v' + esc(mf.worldbookVersion)) : ''}</span>
    <span style="${pillStyle(false)}">☁️ 开场白 ${zzzHotState.greetings.length} 篇</span>
    <span style="${pillStyle(zzzHotState.hasRegexUpdate)}">🧩 正则 v${esc(regVerShow)}${zzzHotState.hasRegexUpdate && mf ? (' → v' + esc(mf.regexVersion)) : ''}</span>
    <div style="margin-left:auto;display:flex;gap:5px;flex-wrap:wrap;">
      <button type="button" class="zfbtn" id="zzz-hot-check" style="font-size:11px;padding:4px 9px;">${zzzHotState.checking ? '⏳ 检查中...' : '🔍 仅检查'}</button>
      <button type="button" class="zfbtn" id="zzz-hot-adv-toggle" style="font-size:11px;padding:4px 9px;">⚙️ 分项与源设置 ${zzzHotState.advancedOpen ? '▴' : '▾'}</button>
    </div>
  </div>
  <div style="font-size:11px;color:#cbd5e1;line-height:1.58;background:rgba(10,11,16,0.68);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:8px 10px;">
    • <b>一键升级说明</b>：自动按序拉取并校验最新<b>前端、世界书、云端开场白与卡内角色正则</b>；如有新版前端会自动刷新页面并接力补全同步，<b>全程保留你的个人开关与自建词条/正则</b>。${zzzHotState.lastUpgradeSummary ? ('<br/>• <span style="color:#d8fa00;font-weight:800;">' + esc(zzzHotState.lastUpgradeSummary) + '</span>') : ''}${zzzHotState.lastWbSyncSummary ? ('<br/>• <span style="color:#4ade80;">' + esc(zzzHotState.lastWbSyncSummary) + '</span>') : ''}${zzzHotState.lastRegexSyncSummary ? ('<br/>• <span style="color:#c084fc;">' + esc(zzzHotState.lastRegexSyncSummary) + '</span>') : ''}${mf && Array.isArray(mf.changelog) && mf.changelog.length ? ('<br/>• <b>云端日志 (v' + esc(mf.appVersion) + ')</b>：' + esc(mf.changelog.join('；'))) : (mf && typeof mf.changelog === 'string' && mf.changelog ? ('<br/>• <b>云端日志 (v' + esc(mf.appVersion) + ')</b>：' + esc(mf.changelog)) : '')}${zzzHotState.lastError ? ('<br/>• <span style="color:#f87171;">最近提示：' + esc(zzzHotState.lastError) + '</span>') : ''}
  </div>
  ${zzzHotState.advancedOpen ? `
  <div style="margin-top:8px;padding:9px 10px;border-radius:10px;background:rgba(12,14,22,0.78);border:1px dashed rgba(0,229,255,0.28);">
    <div style="font-size:11px;font-weight:900;color:#94a3b8;margin-bottom:6px;">🔧 分项操作与热更策略（普通用户无需操作，直接点上方一键升级即可）</div>
    <div class="zdir-mode-grid-3" style="margin-bottom:8px;">
      <button type="button" class="zdir-pace ${zzzHotCfg.mode==='auto'?'active':''}" data-hotmode="auto"><b>🚀 自动检查（推荐）</b><small>启动时静默核对云端清单并缓存新版</small></button>
      <button type="button" class="zdir-pace ${zzzHotCfg.mode==='manual'?'active':''}" data-hotmode="manual"><b>✋ 仅手动检查</b><small>启动时不联网，仅点击一键升级或检查时联网</small></button>
      <button type="button" class="zdir-pace ${zzzHotCfg.mode==='offline'?'active':''}" data-hotmode="offline"><b>🔒 纯离线模式</b><small>零后台请求，只跑卡内自带代码与本地开场白</small></button>
    </div>
    <div style="display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap;">
      <input type="text" class="zdir-inp" id="zzz-hot-url" value="${esc(zzzHotCfg.baseUrl)}" placeholder="https://zzz-core.pages.dev" style="flex:1 1 220px;margin:0;" />
      <button type="button" class="zfbtn" id="zzz-hot-save-url">💾 保存源地址</button>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button type="button" class="zfbtn" id="zzz-hot-dl-app" style="background:#d8fa00;color:#000;font-weight:900;">${zzzHotState.downloading ? '⏳ 下载校验中...' : ('⚡ 单独更新前端' + (mf ? (' (v' + esc(mf.appVersion) + ')') : ''))}</button>
      <button type="button" class="zfbtn" id="zzz-hot-sync-wb" style="background:#ff2a7a;color:#fff;font-weight:900;">${zzzHotState.syncingWb ? '⏳ 同步世界书中...' : '📚 单独同步世界书'}</button>
      <button type="button" class="zfbtn" id="zzz-hot-sync-regex" style="background:#a855f7;color:#fff;font-weight:900;">${zzzHotState.syncingRegex ? '⏳ 同步正则中...' : '🧩 单独同步角色正则'}</button>
      ${zzzHotState.cachedAppVersion ? '<button type="button" class="zfbtn" id="zzz-hot-rollback" style="color:#fca5a5;">⏪ 回退卡内内置版</button>' : ''}
    </div>
  </div>` : ''}
  ${zzzBuildRegexManagerHtml()}
</div>`;
})()}

<div class="zdir-sec" style="margin-bottom:0;">
  <div class="zdir-title"><span>📡 双层实时注入预览（Depth 0 核心态 / Depth 2 按需模块）</span></div>
  <div class="zdir-prev" style="margin-bottom:6px;">[Depth 0 Core] ${esc(corePrev)}</div>
  <div class="zdir-prev" style="color:#fbcfe8;">[Depth 2 Modules] ${esc(modPrev)}</div>
</div>`;

    const saveDir = (msg, markManual = true) => {
      if(markManual) director.userModified = true;
      enforceDirectorMutualExclusion();
      state.director = Object.assign({}, director);
      persistAndInject();
      syncDirectorPrompt();
      renderAll();
      showToast(msg || '控制台配置已实时生效');
    };
    body.querySelectorAll('[data-pmode]').forEach(b => b.addEventListener('click', async () => {
      const m = b.getAttribute('data-pmode');
      director.protagonistMode = m;
      if(m === 'wise'){
        if(director.ntlTarget === 'wise') director.ntlTarget = 'canon';
      }else{
        director.ntlTarget = director._prefCustomNtlTarget || 'wise';
      }
      if(m === 'belle_futa' && kkTarget === '铃') kkTarget = 'Fairy';
      const modeTitle = m === 'wise' ? '模式A：法厄同·哲' : (m === 'belle_futa' ? '模式B：扶她化·铃' : '模式C：自定义他角');
      // Immediately persist & inject prompt BEFORE awaiting async lorebook sync
      saveDir(`已切换至【${modeTitle}】（${zzzLastInjectChannel}）`);
      const wbRes = await syncBelleLorebookToggle(m, true);
      if(wbRes && wbRes.ok && _lastLoreSyncNote){
        showToast(`已切换至【${modeTitle}】（${zzzLastInjectChannel} · ${_lastLoreSyncNote}）`);
      }
    }));
    body.querySelectorAll('[data-aname]').forEach(b => b.addEventListener('click', async () => {
      const np = b.getAttribute('data-aname');
      director.modeANamePolicy = (np === 'wise') ? 'wise' : 'user';
      const wbRes = await syncBelleLorebookToggle('wise', true);
      const wbTip = (wbRes && wbRes.ok) ? ('（' + _lastLoreSyncNote + '）') : '';
      saveDir((director.modeANamePolicy === 'wise'
        ? '模式A已切换：【强制代入原著「哲」】'
        : '模式A已切换：【用酒馆名顶替原位】') + wbTip);
    }));
    body.querySelectorAll('[data-fmode]').forEach(b => b.addEventListener('click', () => {
      const fm = b.getAttribute('data-fmode');
      director.fairyMode = fm;
      saveDir(fm === 'observer' ? 'Fairy 已切换为【纯后台系统观测（零干涉）】' : 'Fairy 已切换为【Root-0 隐秘第二主人】');
    }));
    body.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
      const pid = b.getAttribute('data-preset');
      const ps = IDENTITY_PRESETS.find(x => x.id === pid);
      if(!ps) return;
      director.protagonistMode = 'custom';
      director.fairyMode = ps.fairy;
      director.customName = ps.name;
      director.customCall = ps.call;
      director.customBio = ps.bio;
      syncBelleLorebookToggle('custom', true);
      saveDir(`已套用预设身份：${ps.label}`);
    }));
    const uAvaSet = D.getElementById('zzz-dir-uava-set');
    if(uAvaSet) uAvaSet.addEventListener('click', () => {
      pickLocalImageAsAvatarDataUrl(async (dataUrl) => {
        await saveCustomAvatarToIdb(ZZZ_AVA_USER_KEY, dataUrl);
        try{ showToast('已更新主角自定义头像'); }catch(e){}
        renderBody();
      });
    });
    const uAvaClr = D.getElementById('zzz-dir-uava-clr');
    if(uAvaClr) uAvaClr.addEventListener('click', async () => {
      await deleteCustomAvatarFromIdb(ZZZ_AVA_USER_KEY);
      try{ showToast('已恢复主角默认头像'); }catch(e){}
      renderBody();
    });
    const uAvaPrev = D.getElementById('zzz-dir-uava-prev');
    if(uAvaPrev) uAvaPrev.addEventListener('click', () => {
      const u = getCustomUserAvatar();
      if(u) openCgLightbox(u, getUserDisplayName(), '主角自定义头像');
    });
    const idSaveBtn = D.getElementById('zzz-dir-id-save');
    if(idSaveBtn){
      idSaveBtn.addEventListener('click', () => {
        director.customName = (D.getElementById('zzz-dir-cname')?.value || '').trim();
        director.customCall = (D.getElementById('zzz-dir-ccall')?.value || '').trim();
        director.customBio = (D.getElementById('zzz-dir-cbio')?.value || '').trim();
        saveDir('他角身份设定已静默注入');
      });
    }
    body.querySelectorAll('[data-ntlt]').forEach(b => b.addEventListener('click', () => {
      if(b.getAttribute('data-dis') === '1'){
        showToast('当前为【模式A·法厄同·哲】，无法以哲为NTL靶子！请先在上方切至【模式B·扶她化铃】或【模式C·自定义他角】');
        return;
      }
      director.ntlTarget = b.getAttribute('data-ntlt');
      if(director.protagonistMode !== 'wise') director._prefCustomNtlTarget = director.ntlTarget;
      saveDir(director.ntlTarget === 'wise' ? (director.protagonistMode === 'belle_futa' ? 'NTL 靶子已锁定为【楼下亲哥哲（隐奸撬后宫）】' : 'NTL 靶子已锁定为【NPC 哲】') : 'NTL 靶子已切换为【官配/上司/搭档】');
    }));
    body.querySelectorAll('[data-pace]').forEach(b => b.addEventListener('click', () => {
      director.pace = b.getAttribute('data-pace');
      saveDir();
    }));
    body.querySelectorAll('[data-tog]').forEach(b => b.addEventListener('click', () => {
      if(b.getAttribute('data-dis') === '1'){ showToast('当前模式下该开关已锁定禁用'); return; }
      const k = b.getAttribute('data-tog');
      director[k] = !director[k];
      if(k === 'zeroBond'){
        director.userModified = true;
        enforceDirectorMutualExclusion();
        parseAllMessages();
        showToast(director.zeroBond ? '已开启【零好感初遇】：首轮记忆同步与基准好感已压制为 Lv.0 陌生起手（切页或首轮生成生效）' : '已关闭【零好感初遇】：已恢复默认好感读取');
        return;
      }
      if(k === 'asmrVoice' || k === 'asmrBilingual' || k === 'forceOptions'){
        syncAsmrLorebookToggle(director.asmrVoice, director.asmrBilingual, true, director.forceOptions);
        const msg = k === 'forceOptions'
          ? (director.forceOptions ? '已开启【⚡ 强制 9 条行动选项（Depth 0 追尾锁）】并同步启用世界书选项词条' : '已关闭【⚡ 强制 9 条行动选项】并同步关闭世界书选项词条（0 Token）')
          : (k === 'asmrVoice'
            ? (director.asmrVoice ? '已开启【🎧 日式同人音声（ASMR）腔调】并同步启用 5 条核心音声世界书' : '已关闭【🎧 日式同人音声腔调】并同步关闭对应世界书（0 Token）')
            : (director.asmrBilingual ? '已开启【🇯🇵 中日双语同人音声对白】并同步启用双语开关（气泡+剧场同屏生效）' : '已关闭【🇯🇵 中日双语同人音声对白】并恢复纯中文对白'));
        saveDir(msg);
        return;
      }
      saveDir();
    }));
    D.getElementById('zzz-dir-reset').addEventListener('click', async () => {
      director = defaultDirector();
      await syncBelleLorebookToggle('wise', true);
      await syncAsmrLorebookToggle(false, false, true, false);
      saveDir('已全部恢复默认配置（模式A·哲，世界书已恢复开启女性版铃并关闭ASMR开关）', false);
    });
    D.getElementById('zzz-dir-note-save').addEventListener('click', () => {
      const ta = D.getElementById('zzz-dir-custom');
      director.customNote = ta ? ta.value.trim() : '';
      saveDir(director.customNote ? '自定义导演备注已静默注入' : '已清空自定义导演备注');
    });
    D.getElementById('zzz-dir-note-clr').addEventListener('click', () => {
      director.customNote = '';
      saveDir('已清空自定义导演备注');
    });
    body.querySelectorAll('[data-hotmode]').forEach(b => b.addEventListener('click', () => {
      const m = b.getAttribute('data-hotmode');
      zzzHotCfg.mode = (m === 'manual' || m === 'offline') ? m : 'auto';
      zzzHotSaveCfg(zzzHotCfg);
      const lb = zzzHotCfg.mode === 'auto' ? '自动热更' : (zzzHotCfg.mode === 'manual' ? '仅手动检查' : '纯离线模式');
      showToast('热更策略已切换为：【' + lb + '】');
      renderBody();
    }));
    const hotSaveUrlBtn = D.getElementById('zzz-hot-save-url');
    if(hotSaveUrlBtn) hotSaveUrlBtn.addEventListener('click', () => {
      const inp = D.getElementById('zzz-hot-url');
      zzzHotCfg.baseUrl = zzzHotNormBase(inp ? inp.value : '');
      zzzHotSaveCfg(zzzHotCfg);
      showToast('热更源地址已保存：' + zzzHotCfg.baseUrl);
      renderBody();
    });
    const hotUpAllBtn = D.getElementById('zzz-hot-upgrade-all');
    if(hotUpAllBtn) hotUpAllBtn.addEventListener('click', () => { zzzHotUpgradeAll(true); });
    const hotAdvToggle = D.getElementById('zzz-hot-adv-toggle');
    if(hotAdvToggle) hotAdvToggle.addEventListener('click', () => {
      zzzHotState.advancedOpen = !zzzHotState.advancedOpen;
      renderBody();
    });
    const hotChkBtn = D.getElementById('zzz-hot-check');
    if(hotChkBtn) hotChkBtn.addEventListener('click', () => { zzzHotCheckUpdates(true); });
    const hotDlBtn = D.getElementById('zzz-hot-dl-app');
    if(hotDlBtn) hotDlBtn.addEventListener('click', async () => {
      const r = await zzzHotCheckUpdates(false);
      const mf = (r && r.ok && r.manifest) ? r.manifest : zzzHotState.manifest;
      if(!mf) return;
      await zzzHotDownloadAndCacheApp(mf, false, { manualForce: true });
    });
    const hotWbBtn = D.getElementById('zzz-hot-sync-wb');
    if(hotWbBtn) hotWbBtn.addEventListener('click', () => { zzzHotSyncWorldbook(); });
    const hotRegBtn = D.getElementById('zzz-hot-sync-regex');
    if(hotRegBtn) hotRegBtn.addEventListener('click', () => { zzzHotSyncRegex(); });
    const hotRegToggle = D.getElementById('zzz-hot-regex-toggle-panel');
    if(hotRegToggle) hotRegToggle.addEventListener('click', () => {
      zzzHotState.regexListOpen = !zzzHotState.regexListOpen;
      renderBody();
    });
    const hotRegReload = D.getElementById('zzz-hot-regex-reload');
    if(hotRegReload) hotRegReload.addEventListener('click', () => { zzzHotReloadChatForRegex(false); });
    body.querySelectorAll('[data-reg-tog]').forEach(b => b.addEventListener('click', () => {
      const rid = b.getAttribute('data-reg-tog');
      if(rid) zzzHotToggleCharRegex(rid);
    }));
    body.querySelectorAll('[data-reg-rst]').forEach(b => b.addEventListener('click', () => {
      const rid = b.getAttribute('data-reg-rst');
      if(rid) zzzHotResetOneRegex(rid);
    }));
    const hotRbBtn = D.getElementById('zzz-hot-rollback');
    if(hotRbBtn) hotRbBtn.addEventListener('click', () => { zzzHotClearCloudAppCache(); });
  }
}


// ============================================================================
// NATIVE SHADOW-DOM HUD & OPTIONS ENGINE (v1.3 · 彻底免 ```html 正则冲突)
// ============================================================================
const ZZZ_HUD_SHADOW_CSS = ":host{display:block!important;width:100%!important;margin:10px 0 6px!important;padding:0!important;border:0!important;background:transparent!important;text-align:left!important;box-sizing:border-box!important;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif!important;color:#f4f4f6;line-height:1.45;}\n.ik-app{\n--ik-lime:#d8fa00;\n--ik-lime-rgb:216,250,0;\n--ik-cyan:#00e5ff;\n--ik-pink:#ff2a7a;\n--ik-orange:#ff8a00;\n--ik-bg:#121214;\n--ik-card:#1f1f23;\n--ik-card2:#28282d;\n--ik-ink:#f4f4f6;\n--ik-sub:#9a9aa6;\nwidth:100%;max-width:780px;margin:6px auto;padding:4px;\ncontainer-type:inline-size;\nfont-family:\"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans SC\",system-ui,sans-serif;\ncolor:var(--ik-ink);\n}\n.ik-app *{box-sizing:border-box;}\n.ik-window{\nbackground:\nrepeating-linear-gradient(-45deg,#121214 0px,#121214 7px,#17171a 7px,#17171a 14px);\nborder:3px solid #000;\nborder-radius:20px 6px 20px 20px;\nbox-shadow:0 12px 28px rgba(0,0,0,0.85),inset 0 1px 0 rgba(255,255,255,0.12);\noverflow:hidden;\nposition:relative;\n}\n.ik-topbar{\ndisplay:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;\npadding:10px 14px;\nbackground:linear-gradient(180deg,#232328 0%,#141417 100%);\nborder-bottom:3px solid #000;\nbox-shadow:inset 0 1px 0 rgba(255,255,255,0.1);\n}\n.ik-lv-pill{\ndisplay:flex;align-items:center;gap:9px;\nbackground:#0c0c0e;border:2px solid #000;border-radius:999px;\npadding:4px 12px 4px 5px;\nbox-shadow:inset 0 2px 5px rgba(0,0,0,0.9),0 1px 0 rgba(255,255,255,0.08);\n}\n.ik-lv-ring{\nwidth:32px;height:32px;border-radius:50%;\nbackground:conic-gradient(var(--ik-lime) 0 78%,#2b2b30 78% 100%);\npadding:3px;display:flex;align-items:center;justify-content:center;flex-shrink:0;\n}\n.ik-lv-core{\nwidth:100%;height:100%;border-radius:50%;background:#111;color:#fff;\ndisplay:flex;flex-direction:column;align-items:center;justify-content:center;\nfont-size:10px;font-weight:900;line-height:1;font-style:italic;\n}\n.ik-lv-core span{font-size:7px;color:var(--ik-lime);font-style:normal;}\n.ik-lv-meta{display:flex;flex-direction:column;gap:2px;}\n.ik-lv-name{font-size:11.5px;font-weight:900;color:#fff;letter-spacing:0.04em;display:flex;align-items:center;gap:5px;}\n.ik-faction-tag{\nfont-size:9.5px;font-weight:900;padding:1px 6px;border-radius:999px;\nbackground:var(--ik-lime);color:#000;letter-spacing:0.04em;\n}\n.ik-exp-track{width:96px;height:5px;background:#26262b;border-radius:999px;overflow:hidden;border:1px solid #000;}\n.ik-exp-fill{height:100%;width:78%;background:var(--ik-lime);border-radius:999px;}\n.ik-nav-dock{\ndisplay:flex;align-items:center;gap:4px;\nbackground:#09090b;border:2px solid #000;border-radius:999px;padding:3px;\nbox-shadow:inset 0 2px 6px rgba(0,0,0,0.9),0 1px 0 rgba(255,255,255,0.08);\n}\n.ik-nav-btn{\nborder:none;background:transparent;color:#a1a1aa;\nfont-size:12px;font-weight:900;font-style:italic;letter-spacing:0.04em;\npadding:5px 13px;border-radius:999px;cursor:pointer;\ndisplay:inline-flex;align-items:center;gap:5px;transition:all .16s;\n}\n.ik-nav-btn:hover{color:#fff;background:rgba(255,255,255,0.06);}\n.ik-nav-btn.active{\nbackground:var(--ik-lime);color:#000;\nbox-shadow:0 0 12px rgba(var(--ik-lime-rgb),0.4),inset 0 1px 0 rgba(255,255,255,0.5);\n}\n.ik-nav-cnt{\nfont-size:10px;font-style:normal;font-weight:900;padding:0 5px;border-radius:999px;\nbackground:rgba(0,0,0,0.22);color:inherit;\n}\n.ik-close-btn{\nwidth:30px;height:30px;border-radius:50%;\nbackground:linear-gradient(180deg,#3a3a42,#232328);\nborder:2px solid #000;color:#fff;font-size:13px;font-weight:900;\ncursor:pointer;display:flex;align-items:center;justify-content:center;\nbox-shadow:inset 0 1px 0 rgba(255,255,255,0.2);transition:all .15s;\n}\n.ik-close-btn:hover{background:var(--ik-lime);color:#000;}\n.ik-strip{\ndisplay:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;\npadding:9px 14px;background:#18181c;border-bottom:2px solid #000;\n}\n.ik-loc-pill{\ndisplay:inline-flex;align-items:center;gap:6px;\nbackground:#0f0f12;border:2px solid #000;border-radius:999px;\npadding:3px 11px;font-size:11.5px;font-weight:800;color:#e4e4e7;\n}\n.ik-loc-dot{width:7px;height:7px;border-radius:50%;background:var(--ik-lime);box-shadow:0 0 6px var(--ik-lime);}\n.ik-agents{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;}\n.ik-agent-pill{\ndisplay:inline-flex;align-items:center;flex-wrap:wrap;gap:4px;\nbackground:#26262c;border:2px solid #000;border-radius:999px;\npadding:3px 10px;font-size:11.5px;font-weight:900;color:#fff;\nbox-shadow:inset 0 1px 0 rgba(255,255,255,0.12);\n}\n.ik-agent-title{color:var(--ik-lime);font-size:11px;font-weight:800;}\n.ik-agent-act{color:#a1a1aa;font-size:10.5px;font-weight:600;}\n.ik-bars-wrap{padding:10px 14px;background:#141418;border-bottom:2px solid #000;}\n.ik-bars{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,182px),1fr));gap:8px;}\n.ik-meter{\nbackground:#1e1e23;border:2px solid #000;border-radius:12px;padding:7px 10px;\nbox-shadow:inset 0 1px 0 rgba(255,255,255,0.08);\n}\n.ik-meter.is-break{\nborder-color:var(--ik-pink);\nbox-shadow:0 0 0 2px #000,0 0 14px rgba(255,42,122,0.4);\n}\n.ik-meter-top{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:900;margin-bottom:5px;}\n.ik-meter-num{font-style:italic;font-size:12.5px;font-weight:900;}\n.ik-pipe{\nheight:10px;background:#0a0a0c;border:2px solid #000;border-radius:999px;overflow:hidden;\nbox-shadow:inset 0 2px 4px rgba(0,0,0,0.9);\n}\n.ik-pipe-fill{height:100%;border-radius:999px;transition:width .35s ease;}\n.ik-meter.is-bond{border-color:#d97706;box-shadow:0 0 0 2px #000,0 0 10px rgba(245,158,11,0.22);}\n.ik-fill-bond{background:repeating-linear-gradient(-45deg,#f59e0b 0 8px,#fbbf24 8px 16px);}\n.ik-fill-bond-max{background:linear-gradient(90deg,#f59e0b,#fde047,#fb923c,#f59e0b);background-size:200% 100%;animation:ikFlow 2.2s linear infinite;}\n.ik-meter.is-succubus{border-color:#d946ef!important;background:linear-gradient(145deg,rgba(46,16,52,0.88),rgba(20,14,26,0.92))!important;box-shadow:0 0 12px rgba(255,46,147,0.28),inset 0 0 10px rgba(217,70,239,0.12)!important;}\n.ik-fill-bond-max100{background:linear-gradient(90deg,#9333ea,#ff2e93,#ff7bc1,#c026d3);background-size:200% 100%;animation:ikFlow 3.2s linear infinite;}\n.ik-fill-eth{background:repeating-linear-gradient(-45deg,var(--ik-lime) 0 8px,#b6e600 8px 16px);}\n.ik-fill-daze{background:repeating-linear-gradient(-45deg,#38bdf8 0 8px,#0ea5e9 8px 16px);}\n.ik-quad-row{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin-top:2px;}\n.ik-quad-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;border:2px solid #000;font-size:11px;font-weight:900;line-height:1.3;box-shadow:0 2px 0 #000;}\n.ik-quad-badge small{font-size:10px;font-weight:700;opacity:0.9;}\n.ik-quad-badge.is-q-facade{background:linear-gradient(90deg,rgba(255,138,0,0.28),rgba(255,42,122,0.28));border-color:#fb923c;color:#fed7aa;}\n.ik-quad-badge.is-q-mind{background:linear-gradient(90deg,rgba(56,189,248,0.26),rgba(168,85,247,0.28));border-color:#38bdf8;color:#e0f2fe;}\n.ik-quad-badge.is-q-collapse{background:linear-gradient(90deg,rgba(255,42,122,0.34),rgba(217,70,239,0.34));border-color:#ff2a7a;color:#ffe4e6;box-shadow:0 2px 0 #000,0 0 12px rgba(255,42,122,0.38);}\n.ik-fill-hi{background:repeating-linear-gradient(-45deg,#ff2a7a 0 8px,#ff6ba3 8px 16px);}\n.ik-fill-max{\nbackground:linear-gradient(90deg,#ff8a00,#ff2a7a,#d8fa00,#00e5ff,#ff8a00);\nbackground-size:220% 100%;animation:ikFlow 1.4s linear infinite;\n}\n.ik-body.is-fold{display:none;}\n.ik-stage{padding:12px 14px;}\n.ik-pane{display:none;}\n.ik-pane.active{display:block;animation:ikPop .18s ease;}\n.ik-card{\nbackground:var(--ik-card);border:2.5px solid #000;border-radius:16px 4px 16px 16px;\nbox-shadow:0 4px 0 #000,inset 0 1px 0 rgba(255,255,255,0.1);\noverflow:hidden;margin-bottom:10px;\n}\n.ik-card:last-child{margin-bottom:0;}\n.ik-card-hd{\ndisplay:flex;align-items:center;justify-content:space-between;gap:8px;\npadding:8px 12px;\nbackground:repeating-linear-gradient(-45deg,#25252b 0 6px,#202025 6px 12px);\nborder-bottom:2px solid #000;\n}\n.ik-card-title{font-size:12px;font-weight:900;font-style:italic;letter-spacing:0.04em;color:#fff;display:flex;align-items:center;gap:6px;}\n.ik-pill-badge{font-size:10px;font-style:normal;font-weight:900;padding:2px 8px;border-radius:999px;background:#000;color:var(--ik-lime);border:1px solid rgba(255,255,255,0.12);}\n.ik-card-bd{padding:10px 12px;font-size:clamp(12.5px,3.1cqw,14px);line-height:1.68;color:var(--ik-ink);word-break:break-word;white-space:pre-wrap;}\n.ik-grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;}\n.ik-fairy-hd{background:repeating-linear-gradient(-45deg,#132230 0 6px,#0e1a26 6px 12px);}\n.ik-fairy-badge{background:#00e5ff;color:#000;}\n.ik-eq{display:inline-flex;align-items:flex-end;gap:2px;height:11px;}\n.ik-eq i{width:2.5px;height:6px;background:#00e5ff;border-radius:2px;}\n.ik-pane.active .ik-eq i{animation:ikEq .85s infinite ease-in-out;}\n.ik-pane.active .ik-eq i:nth-child(2){animation-delay:.14s;}\n.ik-pane.active .ik-eq i:nth-child(3){animation-delay:.28s;}\n.ik-pane.active .ik-eq i:nth-child(4){animation-delay:.42s;}\n.ik-split{padding:4px 0;}\n.ik-split+.ik-split{margin-top:8px;padding-top:8px;border-top:1px dashed #3a3a44;}\n.ik-char-pre{display:inline-block;padding:1px 8px;margin-right:6px;border-radius:999px;background:#000;color:var(--ik-lime);font-weight:900;font-size:0.9em;border:1px solid rgba(var(--ik-lime-rgb),0.45);}\n.ik-tag{display:inline-block;padding:1px 8px;margin:0 4px 3px 0;border-radius:999px;background:#2f2f37;border:1.5px solid #000;color:var(--ik-lime);font-size:11px;font-weight:900;}\n.ik-tag-break{display:inline-block;padding:1px 8px;margin:0 4px 3px 0;border-radius:999px;background:var(--ik-pink);border:1.5px solid #000;color:#fff;font-size:11px;font-weight:900;}\n.ik-thought-card{border-color:#000;background:linear-gradient(180deg,#1a202c 0%,#161922 100%);}\n.ik-thought-hd{background:repeating-linear-gradient(-45deg,#192538 0 6px,#131c2b 6px 12px);border-bottom:2px solid #000;}\n.ik-thought-title{color:#bae6fd;}\n.ik-thought-badge{background:#38bdf8;color:#000;border-color:#000;}\n.ik-tag-psy{display:inline-block;padding:1px 8px;margin:0 4px 4px 0;border-radius:999px;background:#132436;border:1.5px solid #000;color:#7dd3fc;font-size:11px;font-weight:900;}\n.ik-quote-box{margin-top:5px;padding:7px 10px;background:rgba(56,189,248,0.07);border-left:3px solid #38bdf8;border-radius:0 10px 10px 0;color:#d8dce6;font-size:0.96em;line-height:1.65;}\n.ik-desire-card{\nbackground:linear-gradient(180deg,#26111d 0%,#190b14 100%);\nborder:2.5px solid #ff2a7a;\nbox-shadow:0 4px 0 #000,0 0 18px rgba(255,42,122,0.28),inset 0 1px 0 rgba(255,150,195,0.2);\n}\n.ik-desire-hd{\nbackground:repeating-linear-gradient(-45deg,#42102a 0 6px,#2d0b1d 6px 12px);\nborder-bottom:2px solid #ff2a7a;\n}\n.ik-desire-title{color:#ff85b3;text-shadow:0 0 10px rgba(255,42,122,0.35);}\n.ik-desire-badge{background:#ff2a7a;color:#fff;border-color:#000;box-shadow:0 0 10px rgba(255,42,122,0.55);}\n.ik-desire-box{\npadding:8px 11px;\nbackground:linear-gradient(90deg,rgba(255,42,122,0.21) 0%,rgba(255,42,122,0.05) 100%);\nborder:1.5px solid rgba(255,42,122,0.5);\nborder-left:4px solid #ff2a7a;\nborder-radius:10px;\ncolor:#fff2f7;\nfont-weight:700;\nline-height:1.66;\n}\n.ik-desire-box+.ik-desire-box{margin-top:8px;}\n.ik-desire-who{\ndisplay:inline-flex;align-items:center;gap:4px;\npadding:1px 9px;margin:0 6px 3px 0;border-radius:999px;\nbackground:#ff2a7a;color:#fff;font-size:11px;font-weight:900;\nborder:1.5px solid #000;box-shadow:0 1px 0 #000;vertical-align:baseline;\n}\n.ik-norm-ws{white-space:normal;}\n.ik-thread-top{\ndisplay:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;\npadding:10px 14px;\nbackground:repeating-linear-gradient(-45deg,#24242a 0 6px,#1e1e23 6px 12px);\nborder-bottom:2px solid #000;\n}\n.ik-op{display:flex;align-items:center;gap:9px;}\n.ik-ava{\nwidth:34px;height:34px;border-radius:50%;border:2.5px solid #000;\nbox-shadow:0 0 0 2px #fff;flex-shrink:0;\ndisplay:flex;align-items:center;justify-content:center;\nfont-size:14px;font-weight:900;color:#000;background:var(--ik-lime);\n}\n.ik-op-name{font-size:13px;font-weight:900;color:#fff;}\n.ik-op-sub{font-size:10.5px;color:var(--ik-sub);display:flex;align-items:center;gap:8px;}\n.ik-views{\ndisplay:inline-flex;align-items:center;gap:4px;\nbackground:#0c0c0e;border:1.5px solid #000;border-radius:999px;\npadding:2px 9px;font-size:11px;font-weight:900;color:var(--ik-lime);\n}\n.ik-post-body{padding:12px 14px;background:#1a1a1f;border-bottom:2px solid #000;}\n.ik-post-title{font-size:15px;font-weight:900;color:#fff;line-height:1.45;margin-bottom:6px;}\n.ik-post-tags{display:flex;flex-wrap:wrap;gap:5px;}\n.ik-hash{font-size:10.5px;font-weight:900;padding:2px 8px;border-radius:999px;background:#2a2a32;color:#d4d4d8;border:1.5px solid #000;}\n.ik-hash.hot{background:var(--ik-lime);color:#000;}\n.ik-comments{padding:10px 12px;background:#151519;display:flex;flex-direction:column;gap:8px;}\n.ik-cmt{\ndisplay:flex;gap:10px;align-items:flex-start;\npadding:9px 11px;background:#222228;border:2px solid #000;border-radius:14px;\nbox-shadow:inset 0 1px 0 rgba(255,255,255,0.06);\n}\n.ik-cmt-ava{\nwidth:30px;height:30px;border-radius:50%;border:2px solid #000;\nflex-shrink:0;display:flex;align-items:center;justify-content:center;\nfont-size:12px;font-weight:900;color:#000;\n}\n.ik-cmt-main{flex:1;min-width:0;}\n.ik-cmt-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;}\n.ik-cmt-user{font-size:12px;font-weight:900;color:#e4e4e7;}\n.ik-cmt-right{display:flex;align-items:center;gap:5px;}\n.ik-floor{font-size:10px;font-weight:900;background:#0e0e11;color:#a1a1aa;border:1px solid #333;border-radius:999px;padding:1px 7px;}\n.ik-like{font-size:10.5px;font-weight:900;background:#141418;color:#a1a1aa;border:1.5px solid #000;border-radius:999px;padding:1px 8px;cursor:pointer;user-select:none;transition:all .14s;}\n.ik-like.on{background:var(--ik-pink);color:#fff;}\n.ik-cmt-txt{font-size:12.5px;line-height:1.58;color:#f4f4f5;}\n.ik-vhs{\nbackground:linear-gradient(180deg,#25252b 0%,#16161a 100%);\nborder:2.5px solid #000;border-radius:16px;padding:12px 14px;\nbox-shadow:0 4px 0 #000,inset 0 1px 0 rgba(255,255,255,0.12);\n}\n.ik-vhs-hd{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:900;color:var(--ik-sub);margin-bottom:10px;}\n.ik-vhs-win{\ndisplay:flex;align-items:center;gap:12px;background:#0b0b0d;border:2px solid #000;\nborder-radius:12px;padding:12px 14px;margin-bottom:10px;\n}\n.ik-reel{width:38px;height:38px;border-radius:50%;border:3px dashed #666;position:relative;flex-shrink:0;}\n.ik-pane.active .ik-reel{animation:ikSpin 5.5s linear infinite;}\n.ik-reel::after{content:\"\";position:absolute;inset:9px;border-radius:50%;background:var(--ik-lime);border:2px solid #000;}\n.ik-vhs-tag{flex:1;background:#1e1e23;border:2px solid #000;border-left:5px solid var(--ik-lime);border-radius:8px;padding:8px 10px;}\n.ik-vhs-st{font-size:10px;font-weight:900;color:var(--ik-lime);letter-spacing:0.08em;margin-bottom:3px;}\n.ik-vhs-nm{font-size:13.5px;font-weight:900;color:#fff;line-height:1.45;}\n.ik-dock{\npadding:9px 14px;background:#141418;border-top:2.5px solid #000;\n}\n.ik-dock-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;}\n.ik-dock-btn{\nbackground:#24242b;color:#fff;border:2px solid #000;border-radius:999px;\npadding:4px 12px;font-size:11.5px;font-weight:900;cursor:pointer;\nbox-shadow:inset 0 1px 0 rgba(255,255,255,0.15);transition:all .15s;\n}\n.ik-dock-btn:hover{background:var(--ik-lime);color:#000;}\n.ik-mode-btn{\nbackground:#0d0d10;color:#a1a1aa;border:2px solid #000;border-radius:999px;\npadding:3px 10px;font-size:10.5px;font-weight:900;cursor:pointer;transition:all .15s;\n}\n.ik-mode-btn.append{background:var(--ik-cyan);color:#000;}\n.ik-mode-btn.direct{background:var(--ik-orange);color:#000;}\n.ik-cmd-list{display:none;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:7px;margin-top:9px;}\n.ik-cmd-list.open{display:grid;}\n.ik-cmd{\nbackground:linear-gradient(180deg,#2d2d35,#202026);color:#f4f4f5;\nborder:2px solid #000;border-radius:999px;padding:7px 10px;\nfont-size:11.5px;font-weight:900;cursor:pointer;text-align:center;\nbox-shadow:0 2px 0 #000,inset 0 1px 0 rgba(255,255,255,0.16);transition:all .14s;\n}\n.ik-cmd:hover{background:var(--ik-lime);color:#000;transform:translateY(-1px);}\n.ik-toast{\ndisplay:none;margin-top:8px;padding:5px 10px;border-radius:999px;\nbackground:var(--ik-lime);color:#000;border:2px solid #000;\nfont-size:11px;font-weight:900;text-align:center;\n}\n@keyframes ikFlow{0%{background-position:0% 50%}100%{background-position:220% 50%}}\n@keyframes ikEq{0%,100%{height:3px}50%{height:11px}}\n@keyframes ikSpin{to{transform:rotate(360deg)}}\n@keyframes ikPop{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}\n\n.ik-top-actions{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;}\n.ik-hub-btn{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 11px;border-radius:999px;background:#d8fa00;color:#000;border:2px solid #000;font-size:11.5px;font-weight:900;font-style:italic;cursor:pointer;white-space:nowrap;box-shadow:0 2px 0 #000,0 0 10px rgba(216,250,0,0.3);transition:all .15s;}\n.ik-hub-btn:hover{transform:translateY(-1px);filter:brightness(1.06);}\n.ik-hub-btn:active{transform:scale(0.96);}\n.ik-vn-btn{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 11px;border-radius:999px;background:#00e5ff;color:#000;border:2px solid #000;font-size:11.5px;font-weight:900;font-style:italic;cursor:pointer;white-space:nowrap;box-shadow:0 2px 0 #000,0 0 10px rgba(0,229,255,0.32);transition:all .15s;}\n.ik-vn-btn:hover{transform:translateY(-1px);filter:brightness(1.08);}\n.ik-vn-btn:active{transform:scale(0.96);}\n\n.ik-cg-card{margin-top:10px;background:linear-gradient(180deg,#202026 0%,#141418 100%);border:2.5px solid #000;border-radius:16px;overflow:hidden;box-shadow:0 4px 0 #000,inset 0 1px 0 rgba(255,255,255,0.1);}\n.ik-cg-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:repeating-linear-gradient(-45deg,#25252d 0 6px,#1e1e25 6px 12px);border-bottom:2px solid #000;}\n.ik-cg-title{font-size:11.5px;font-weight:900;font-style:italic;color:#fff;display:flex;align-items:center;gap:6px;}\n.ik-cg-cfgbtn{background:#2a2a33;color:#d8fa00;border:1.5px solid #000;border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:900;cursor:pointer;}\n.ik-cg-cfgbtn:hover{background:#d8fa00;color:#000;}\n.ik-cg-bd{padding:11px 12px;}\n.ik-cg-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:9px 11px;background:#16161b;border:1.5px dashed #3a3a46;border-radius:12px;font-size:11.5px;color:#cbd5e1;font-weight:800;}\n.ik-cg-cta{background:var(--ik-lime);color:#000;border:2px solid #000;border-radius:999px;padding:4px 12px;font-size:11px;font-weight:900;cursor:pointer;}\n.ik-cg-grid{display:grid;grid-template-columns:240px minmax(0,1fr);gap:12px;align-items:start;}\n.ik-cg-frame{width:100%;aspect-ratio:2/3;background:#09090c;border:2.5px solid #000;border-radius:12px;overflow:hidden;position:relative;cursor:zoom-in;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 2px 12px rgba(0,0,0,0.9);}\n.ik-cg-frame.is-nsfw{border-color:#ff2a7a;box-shadow:0 0 0 2px #000,0 0 16px rgba(255,42,122,0.34);}\n.ik-cg-frame img{width:100%;height:100%;object-fit:contain;display:block;}\n.ik-cg-empty{padding:14px;text-align:center;font-size:11.5px;color:#8e8e9a;font-weight:800;line-height:1.5;}\n.ik-cg-corner{position:absolute;top:7px;left:7px;padding:2px 8px;border-radius:999px;border:1.5px solid #000;font-size:10px;font-weight:900;background:var(--ik-lime);color:#000;pointer-events:none;}\n.ik-cg-corner.nsfw{background:#ff2a7a;color:#fff;}\n.ik-cg-idx{position:absolute;right:7px;bottom:7px;padding:2px 8px;border-radius:999px;background:rgba(0,0,0,0.78);border:1px solid rgba(255,255,255,0.2);font-size:10px;font-weight:900;color:#fff;pointer-events:none;}\n.ik-cg-side{display:flex;flex-direction:column;gap:9px;min-width:0;}\n.ik-cg-lbl{font-size:10.5px;font-weight:900;color:#9a9aa6;letter-spacing:0.04em;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;}\n.ik-cg-pills{display:flex;flex-wrap:wrap;gap:5px;}\n.ik-cg-pill{background:#25252e;color:#e4e4e7;border:1.5px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:900;cursor:pointer;transition:all .14s;}\n.ik-cg-pill:hover{border-color:var(--ik-lime);}\n.ik-cg-pill.active{background:var(--ik-lime);color:#000;}\n.ik-cg-pill.combo{border-color:#00e5ff;color:#a5f3fc;}\n.ik-cg-pill.combo.active{background:#00e5ff;color:#000;}\n.ik-cg-pill.nsfw-sub.active{background:#ff2a7a;color:#fff;border-color:#000;}\n.ik-cg-box{background:#15151a;border:1.5px solid #2b2b34;border-radius:12px;padding:8px 10px;}\n.ik-cg-box.sfw-on{border-color:rgba(var(--ik-lime-rgb),0.55);}\n.ik-cg-box.nsfw-box{background:linear-gradient(180deg,#23101a 0%,#160b12 100%);border-color:#ff2a7a;}\n.ik-cg-nsfw-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#2a121f;color:#ff85b3;border:2px solid #ff2a7a;border-radius:11px;padding:7px 11px;font-size:11.5px;font-weight:900;cursor:pointer;transition:all .14s;}\n.ik-cg-nsfw-btn:hover{background:#3a162a;}\n.ik-cg-nsfw-btn.open{background:#ff2a7a;color:#fff;border-color:#000;}\n.ik-cg-nsfw-btn.is-empty{opacity:0.55;border-color:#444;background:#19191f;color:#8e8e9a;cursor:default;}\n.ik-cg-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;}\n.ik-cg-act{background:#282832;color:#f4f4f6;border:1.5px solid #000;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:900;cursor:pointer;}\n.ik-cg-act:hover{background:var(--ik-lime);color:#000;}\n.ik-cg-act.hi{background:var(--ik-lime);color:#000;}\n.ik-cg-fname{font-size:10px;color:#8e8e9a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:4px;}\n@container (max-width: 520px){\n.ik-cg-grid{grid-template-columns:1fr;gap:10px;}\n.ik-cg-frame{max-width:min(80vw,268px);margin:0 auto;}\n.ik-cg-pill,.ik-cg-act,.ik-cg-nsfw-btn{min-height:34px;}\n}\n@media (max-width: 560px){\n.ik-cg-grid{grid-template-columns:1fr;gap:10px;}\n.ik-cg-frame{max-width:min(80vw,268px);margin:0 auto;}\n.ik-cg-pill,.ik-cg-act,.ik-cg-nsfw-btn{min-height:34px;}\n}\n\n/* ZZZ_CRT_MOBILE_CSS */\n@container (max-width: 480px){\n.ik-app{padding:0;margin:4px 0;}\n.ik-window{border-width:2px;border-radius:14px 5px 14px 14px;}\n.ik-topbar{padding:8px 10px;gap:6px;}\n.ik-lv-pill{flex:1 1 auto;min-width:0;gap:7px;padding:3px 9px 3px 4px;order:1;}\n.ik-lv-ring{width:28px;height:28px;padding:2.5px;}\n.ik-lv-core{font-size:9px;}\n.ik-lv-name{font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.ik-faction-tag{font-size:9px;padding:1px 5px;flex-shrink:0;}\n.ik-exp-track{width:76px;height:4px;}\n.ik-top-actions{order:2;gap:5px;}\n.ik-hub-btn{height:28px;padding:0 8px;font-size:11px;}\n.ik-hub-lbl{display:none;}\n.ik-close-btn{width:28px;height:28px;font-size:12px;flex-shrink:0;}\n.ik-nav-dock{order:3;width:100%;justify-content:space-between;padding:2.5px;gap:2px;}\n.ik-nav-btn{flex:1 1 0;justify-content:center;padding:5px 6px;font-size:11.5px;white-space:nowrap;}\n.ik-strip{padding:7px 10px;gap:6px;}\n.ik-loc-pill{padding:3px 9px;font-size:11px;line-height:1.35;border-radius:10px;}\n.ik-agent-pill{padding:3px 9px;font-size:11px;border-radius:10px;}\n.ik-meter{padding:6px 9px;border-radius:10px;}\n.ik-meter-top{font-size:10.5px;margin-bottom:4px;}\n.ik-meter-num{font-size:12px;}\n.ik-thread-top{flex-wrap:nowrap;padding:8px 10px;gap:6px;}\n.ik-op{min-width:0;flex:1 1 auto;gap:7px;}\n.ik-op-name{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.ik-op-sub{font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.ik-views{flex-shrink:0;white-space:nowrap;font-size:10.5px;padding:2px 7px;}\n.ik-post-body{padding:9px 10px;}\n.ik-post-title{font-size:13.5px;line-height:1.4;margin-bottom:5px;}\n.ik-cmt{padding:7px 9px;gap:8px;border-radius:11px;}\n.ik-cmt-ava{width:26px;height:26px;font-size:11px;}\n.ik-cmt-user{font-size:11.5px;}\n.ik-cmt-txt{font-size:12px;line-height:1.5;}\n.ik-vhs{padding:9px 10px;border-radius:12px;}\n.ik-vhs-win{padding:9px 10px;gap:8px;}\n.ik-vhs-nm{font-size:12.5px;}\n.ik-dock{padding:8px 10px;}\n.ik-dock-btn{padding:4px 10px;font-size:11px;}\n.ik-mode-btn{padding:3px 8px;font-size:10px;}\n.ik-cmd-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:7px;}\n.ik-cmd{padding:7px 6px;font-size:11px;}\n}\n@media (max-width: 560px){\n.ik-app{padding:0;margin:4px 0;}\n.ik-topbar{padding:8px 10px;gap:6px;}\n.ik-lv-pill{flex:1 1 auto;min-width:0;gap:7px;padding:3px 9px 3px 4px;order:1;}\n.ik-lv-name{font-size:10.5px;white-space:nowrap;}\n.ik-top-actions{order:2;gap:5px;}\n.ik-hub-btn{height:28px;padding:0 8px;font-size:11px;}\n.ik-hub-lbl{display:none;}\n.ik-nav-dock{order:3;width:100%;justify-content:space-between;}\n.ik-nav-btn{flex:1 1 0;justify-content:center;padding:5px 6px;font-size:11.5px;white-space:nowrap;}\n.ik-thread-top{flex-wrap:nowrap;padding:8px 10px;}\n.ik-op{min-width:0;flex:1 1 auto;}\n.ik-views{flex-shrink:0;white-space:nowrap;}\n.ik-cmd-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;}\n}\n/* END_ZZZ_CRT_MOBILE_CSS */";
const ZZZ_HUD_SHADOW_HTML = "<div class=\"ik-app\">\n<div class=\"ik-window\">\n<div class=\"ik-topbar\">\n<div class=\"ik-lv-pill\">\n<div class=\"ik-lv-ring\"><div class=\"ik-lv-core\"><span>LV</span>60</div></div>\n<div class=\"ik-lv-meta\">\n<div class=\"ik-lv-name\"><span>绳网 · INTER-KNOT</span><span class=\"ik-faction-tag\" data-role=\"faction\">PHAETHON</span></div>\n<div class=\"ik-exp-track\"><div class=\"ik-exp-fill\"></div></div>\n</div>\n</div>\n<div class=\"ik-nav-dock\">\n<button type=\"button\" class=\"ik-nav-btn active\" data-tab=\"ik\">推送 <span class=\"ik-nav-cnt\" data-role=\"ik-cnt\">HOT</span></button>\n<button type=\"button\" class=\"ik-nav-btn\" data-tab=\"bio\">委托监测</button>\n<button type=\"button\" class=\"ik-nav-btn\" data-tab=\"vhs\" data-role=\"vhs-tab\">私密影像</button>\n</div>\n<div class=\"ik-top-actions\"><button type=\"button\" class=\"ik-vn-btn\" data-act=\"open-vn\" title=\"从当前楼层进入绝区零剧场模式\">🎬 剧场</button><button type=\"button\" class=\"ik-hub-btn\" data-act=\"open-hub\" title=\"打开绳网大厅\">🌐 <span class=\"ik-hub-lbl\">绳网</span>大厅</button><button type=\"button\" class=\"ik-close-btn\" data-act=\"fold\" title=\"收起 / 展开\">—</button></div>\n</div>\n<div class=\"ik-strip\">\n<div class=\"ik-loc-pill\"><span class=\"ik-loc-dot\"></span><span data-raw=\"loc\">新艾利都</span></div>\n<div class=\"ik-agents\" data-raw=\"char\"></div>\n</div>\n<div class=\"ik-bars-wrap\" data-role=\"bars-wrap\">\n<div class=\"ik-bars\" data-role=\"bars\"></div>\n</div>\n<div class=\"ik-body\" data-role=\"body\">\n<div class=\"ik-stage\">\n<div class=\"ik-pane active\" data-panel=\"ik\">\n<div data-raw=\"ik\" class=\"ik-card-bd\"></div>\n</div>\n<div class=\"ik-pane\" data-panel=\"bio\">\n<div class=\"ik-card\">\n<div class=\"ik-card-hd ik-fairy-hd\">\n<div class=\"ik-card-title\"><span class=\"ik-eq\"><i></i><i></i><i></i><i></i></span><span data-role=\"hdd-title\">FAIRY.AI // 实时战术与生理监测</span></div>\n<span class=\"ik-pill-badge ik-fairy-badge\" data-role=\"hdd-badge\">H.D.D. LINK</span>\n</div>\n<div class=\"ik-card-bd\" data-raw=\"hdd\"></div>\n</div>\n<div class=\"ik-grid-2\" style=\"margin-bottom:10px;\">\n<div class=\"ik-card ik-thought-card\" style=\"margin-bottom:0;\">\n<div class=\"ik-card-hd ik-thought-hd\"><div class=\"ik-card-title ik-thought-title\">💭 表面矜持与深层心理 · THOUGHTS</div><span class=\"ik-pill-badge ik-thought-badge\">表层心声</span></div>\n<div class=\"ik-card-bd ik-norm-ws\" data-raw=\"thoughts\"></div>\n</div>\n<div class=\"ik-card ik-desire-card\" style=\"margin-bottom:0;\">\n<div class=\"ik-card-hd ik-desire-hd\"><div class=\"ik-card-title ik-desire-title\">💗 角色真实本能渴求 · TRUE DESIRE</div><span class=\"ik-pill-badge ik-desire-badge\">♥ 真实渴求</span></div>\n<div class=\"ik-card-bd ik-norm-ws\" data-raw=\"desire\"></div>\n</div>\n</div>\n<div class=\"ik-card\">\n<div class=\"ik-card-hd\"><div class=\"ik-card-title\">肉体状态与视觉反馈 · BIO</div><span class=\"ik-pill-badge\">SCAN</span></div>\n<div class=\"ik-card-bd\" data-raw=\"app\"></div>\n</div>\n</div>\n<div class=\"ik-pane\" data-panel=\"vhs\">\n<div data-role=\"vhs-box\"></div>\n<div data-role=\"cg-box\"></div>\n</div>\n</div>\n<div class=\"ik-dock\">\n<div class=\"ik-dock-bar\">\n<button type=\"button\" class=\"ik-dock-btn\" data-act=\"cmd-toggle\">⚡ 战术快捷指令槽 ▾</button>\n<button type=\"button\" class=\"ik-dock-btn\" data-act=\"open-hub\" style=\"background:rgba(216,250,0,0.16);color:#d8fa00;border-color:#000;\">🌐 绳网大厅</button>\n<button type=\"button\" class=\"ik-mode-btn append\" data-act=\"cmd-mode\" title=\"点击切换：追加叠加 / 覆盖填入 / 一键直发\">模式：追加叠加</button>\n</div>\n<div class=\"ik-cmd-list\" data-role=\"cmd-grid\">\n<button type=\"button\" class=\"ik-cmd\" data-cmd=\"【战术指令】顺势加强肢体与感官压制，大幅推高当前代理人的以太发情度与失衡值(Daze)，若失衡值达到100%则触发终极失衡连携破防。\">⚡ 推进失衡连携</button>\n<button type=\"button\" class=\"ik-cmd\" data-cmd=\"【绳网联动】将刚才发生的暧昧动静通过匿名帖子曝光到绳网里区，触发其他未出场的女代理人实时跟帖吃瓜、吃醋或试图赶来现场。\">🌐 刷新绳网吃瓜</button>\n<button type=\"button\" class=\"ik-cmd\" data-cmd=\"【场景切换】结束当前小节，自然转场至下一个地点，或让另一位女代理人突然敲门/意外撞见现场。\">🎬 切场/召唤角色</button>\n</div>\n<div class=\"ik-toast\" data-role=\"toast\"></div>\n</div>\n</div>\n</div>\n</div>";
const ZZZ_OPT_SHADOW_CSS = ":host {\n    --zzz-bg: rgba(14, 16, 22, 0.88);\n    --zzz-panel: rgba(24, 27, 36, 0.78);\n    --zzz-border: rgba(216, 250, 0, 0.28);\n    --zzz-volt: #d8fa00;\n    --zzz-cyan: #00e5ff;\n    --zzz-pink: #ff2a7a;\n    --zzz-amber: #facc15;\n    --zzz-purple: #c084fc;\n    --zzz-text: #eef2f7;\n    --zzz-muted: #98a2b3;\n  }\n  * { box-sizing: border-box; }\n  :host {\n    display: block !important;\n    width: 100% !important;\n    text-align: left !important;\n    margin: 0;\n    padding: 6px 4px;\n    background: transparent;\n    font-family: -apple-system, BlinkMacSystemFont, \"PingFang SC\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif;\n    color: var(--zzz-text);\n  }\n  .zzz-opt-card {\n    position: relative;\n    max-width: 780px;\n    margin: 0 auto;\n    background: var(--zzz-bg);\n    border: 1px solid var(--zzz-border);\n    border-radius: 12px;\n    overflow: hidden;\n    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);\n    backdrop-filter: blur(8px);\n    -webkit-backdrop-filter: blur(8px);\n  }\n  .zzz-opt-card::before {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    background: repeating-linear-gradient(\n      0deg,\n      rgba(255, 255, 255, 0.018) 0px,\n      rgba(255, 255, 255, 0.018) 1px,\n      transparent 1px,\n      transparent 3px\n    );\n  }\n  .zzz-opt-summary {\n    list-style: none;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n    padding: 10px 14px;\n    background: linear-gradient(90deg, rgba(216, 250, 0, 0.12) 0%, rgba(0, 229, 255, 0.06) 55%, rgba(255, 42, 122, 0.08) 100%);\n    user-select: none;\n    transition: background 0.2s ease;\n  }\n  .zzz-opt-summary::-webkit-details-marker { display: none; }\n  .zzz-opt-summary:hover {\n    background: linear-gradient(90deg, rgba(216, 250, 0, 0.18) 0%, rgba(0, 229, 255, 0.1) 55%, rgba(255, 42, 122, 0.12) 100%);\n  }\n  .zzz-opt-title-wrap {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    min-width: 0;\n  }\n  .zzz-opt-badge {\n    font-size: 10px;\n    font-weight: 800;\n    letter-spacing: 0.08em;\n    padding: 2px 7px;\n    border-radius: 999px;\n    background: var(--zzz-volt);\n    color: #0d1016;\n    flex-shrink: 0;\n  }\n  .zzz-opt-title {\n    font-size: 13px;\n    font-weight: 700;\n    color: var(--zzz-text);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .zzz-opt-sub {\n    font-size: 11px;\n    color: var(--zzz-muted);\n    margin-left: 4px;\n  }\n  .zzz-opt-toggle {\n    font-size: 11px;\n    font-weight: 700;\n    color: var(--zzz-volt);\n    border: 1px solid rgba(216, 250, 0, 0.4);\n    border-radius: 6px;\n    padding: 3px 9px;\n    background: rgba(216, 250, 0, 0.08);\n    flex-shrink: 0;\n  }\n  .zzz-opt-list {\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    padding: 10px 12px 12px;\n    border-top: 1px solid rgba(255, 255, 255, 0.07);\n  }\n  .zzz-opt-btn {\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    width: 100%;\n    text-align: left;\n    padding: 9px 12px;\n    border-radius: 9px;\n    border: 1px solid rgba(255, 255, 255, 0.1);\n    background: var(--zzz-panel);\n    color: var(--zzz-text);\n    cursor: pointer;\n    font-family: inherit;\n    transition: transform 0.18s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;\n  }\n  .zzz-opt-btn:hover {\n    transform: translateY(-1px);\n    background: rgba(34, 39, 52, 0.92);\n    border-color: rgba(216, 250, 0, 0.55);\n    box-shadow: 0 0 14px rgba(216, 250, 0, 0.14);\n  }\n  .zzz-opt-btn.tone-nsfw:hover {\n    border-color: rgba(255, 42, 122, 0.65);\n    box-shadow: 0 0 14px rgba(255, 42, 122, 0.18);\n  }\n  .zzz-opt-btn.tone-nav:hover {\n    border-color: rgba(250, 204, 21, 0.6);\n    box-shadow: 0 0 14px rgba(250, 204, 21, 0.16);\n  }\n  .zzz-opt-btn.active {\n    background: rgba(216, 250, 0, 0.14);\n    border-color: var(--zzz-volt);\n    box-shadow: 0 0 16px rgba(216, 250, 0, 0.25);\n  }\n  .zzz-opt-btn.tone-nsfw.active {\n    background: rgba(255, 42, 122, 0.16);\n    border-color: var(--zzz-pink);\n    box-shadow: 0 0 16px rgba(255, 42, 122, 0.28);\n  }\n  .zzz-opt-main {\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    font-size: 13px;\n    line-height: 1.5;\n    color: #f3f6fb;\n  }\n  .zzz-opt-idx {\n    font-size: 11px;\n    font-weight: 800;\n    color: var(--zzz-volt);\n    background: rgba(216, 250, 0, 0.12);\n    border: 1px solid rgba(216, 250, 0, 0.28);\n    border-radius: 5px;\n    padding: 1px 6px;\n    margin-top: 2px;\n    flex-shrink: 0;\n  }\n  .zzz-opt-btn.tone-nsfw .zzz-opt-idx {\n    color: #ff6aa3;\n    background: rgba(255, 42, 122, 0.14);\n    border-color: rgba(255, 42, 122, 0.35);\n  }\n  .zzz-opt-btn.tone-nav .zzz-opt-idx {\n    color: var(--zzz-amber);\n    background: rgba(250, 204, 21, 0.12);\n    border-color: rgba(250, 204, 21, 0.32);\n  }\n  .zzz-opt-emoji {\n    font-size: 14px;\n    line-height: 1.4;\n    flex-shrink: 0;\n  }\n  .zzz-opt-body {\n    flex: 1;\n    word-break: break-word;\n  }\n  .zzz-opt-meta {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 8px;\n    padding-left: 28px;\n    font-size: 11px;\n  }\n  .zzz-opt-tags {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 6px;\n  }\n  .zzz-opt-cat {\n    font-weight: 700;\n    padding: 1px 7px;\n    border-radius: 999px;\n    color: var(--zzz-cyan);\n    background: rgba(0, 229, 255, 0.12);\n    border: 1px solid rgba(0, 229, 255, 0.28);\n  }\n  .zzz-opt-btn.tone-nsfw .zzz-opt-cat {\n    color: #ff85b5;\n    background: rgba(255, 42, 122, 0.14);\n    border-color: rgba(255, 42, 122, 0.34);\n  }\n  .zzz-opt-btn.tone-nav .zzz-opt-cat {\n    color: var(--zzz-amber);\n    background: rgba(250, 204, 21, 0.12);\n    border-color: rgba(250, 204, 21, 0.3);\n  }\n  .zzz-opt-hint {\n    color: var(--zzz-muted);\n  }\n  .zzz-opt-copied {\n    font-size: 11px;\n    font-weight: 700;\n    color: var(--zzz-volt);\n    opacity: 0;\n    transition: opacity 0.2s ease;\n    flex-shrink: 0;\n  }\n  .zzz-opt-btn.active .zzz-opt-copied {\n    opacity: 1;\n  }";
const ZZZ_OPT_SHADOW_HTML = "<details class=\"zzz-opt-card\" id=\"zzz-opt-details\"><summary class=\"zzz-opt-summary\"><div class=\"zzz-opt-title-wrap\"><span class=\"zzz-opt-badge\">HDD // ACTIONS</span><span class=\"zzz-opt-title\">行动选项指令台</span><span class=\"zzz-opt-sub\" id=\"zzz-opt-count\">点击填入输入框</span></div><span class=\"zzz-opt-toggle\" id=\"zzz-opt-toggle\">展开 ▾</span></summary><div class=\"zzz-opt-list\" id=\"zzz-opt-container\"></div></details>";

const zzzActiveHudHosts = new Set();
let zzzHudSyncTimer = null;
let zzzChatObserver = null;

function zzzStripThinkBlocks(rawMes){
  return String(rawMes || '').replace(/<(?:think|thinking|thought)(?:\s[^<>]*)?>[\s\S]*?<\/(?:think|thinking|thought)\s*>/gi, '');
}

function zzzExtractLatestStatusFromRaw(rawMes){
  const text = zzzStripThinkBlocks(rawMes);
  if(!text) return '';
  let last = '';
  const tagRe = /<zzz_status>((?:(?!<zzz_status\b)[\s\S])*?)<\/zzz_status>/gi;
  let m;
  while((m = tagRe.exec(text)) !== null){
    if(m[1] && m[1].trim() && /\[Location\|/i.test(m[1])) last = m[1].trim();
  }
  if(last) return last;
  // Fallback auto-heal for missing or typoed closing tag (never swallows external preset blocks)
  const bareRe = /(?:\[Location\|[\s\S]*?\[InterKnot\|(?:(?!<\/zzz_(?:status|options)>|<\/(?:status|options)>|<zzz_options|<options|```)[\s\S])*?\])/gi;
  while((m = bareRe.exec(text)) !== null){
    if(m[0] && m[0].trim()) last = m[0].trim();
  }
  return last;
}

function zzzExtractLatestOptionsFromRaw(rawMes){
  const text = zzzStripThinkBlocks(rawMes);
  if(!text) return '';
  // 1) 主路径：反向锚定（最后一个 </zzz_options> 往前找最近 <zzz_options>，且不跨越 <zzz_status>）
  const openRe = /<zzz_options(?:\s[^<>]*)?>/gi;
  const closeRe = /<\/zzz_options\s*>/gi;
  const opens = [];
  let m;
  while((m = openRe.exec(text)) !== null) opens.push({ start: m.index, end: m.index + m[0].length });
  const closes = [];
  while((m = closeRe.exec(text)) !== null) closes.push({ start: m.index, end: m.index + m[0].length });

  for(let ci = closes.length - 1; ci >= 0; ci--){
    const closeStart = closes[ci].start;
    let nearestOpen = null;
    for(let oi = opens.length - 1; oi >= 0; oi--){
      if(opens[oi].end <= closeStart){ nearestOpen = opens[oi]; break; }
    }
    if(!nearestOpen) continue;
    if(ci > 0 && closes[ci - 1].start >= nearestOpen.end) continue;
    const inner = text.slice(nearestOpen.end, closeStart).trim();
    if(inner && !/<zzz_status\b/i.test(inner)) return inner;
  }

  // 2) 未闭合截断自救：模型吐完部分/全部 9 条选项但末尾被截断漏了 </zzz_options>
  for(let oi = opens.length - 1; oi >= 0; oi--){
    const tail = text.slice(opens[oi].end).replace(/<zzz_status\b[\s\S]*$/i, '').trim();
    if(tail && /(?:^|\n)\s*1[\.、\)\s]/.test(tail)) return tail;
  }
  return '';
}

function zzzRunHostCleanup(host){
  if(!host) return;
  if(Array.isArray(host.__zzzCleanups)){
    host.__zzzCleanups.forEach(fn => { try{ fn(); }catch(e){} });
    host.__zzzCleanups = [];
  }
}

function zzzHydrateStatusCard(root, fullTxt, registerCleanup){
  try{
    function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
var fields={Location:"",Character:"",HDD_Monitor:"",Thoughts:"",Desire:"",Appearance:"",Capture:"",InterKnot:""};
var fRe=/[\[\uff3b]\s*(Location|Character|HDD_Monitor|Thoughts|Desire|Appearance|Capture|InterKnot)\s*[\|\uff5c]/gi;
var hits=[],fm;
while((fm=fRe.exec(fullTxt))!==null){
var canon={location:"Location",character:"Character",hdd_monitor:"HDD_Monitor",thoughts:"Thoughts",desire:"Desire",appearance:"Appearance",capture:"Capture",interknot:"InterKnot"}[fm[1].toLowerCase()]||fm[1];
hits.push({key:canon,start:fm.index,bodyStart:fRe.lastIndex});
}
for(var hi=0;hi<hits.length;hi++){
var endIdx=(hi+1<hits.length)?hits[hi+1].start:fullTxt.length;
var chunk=fullTxt.slice(hits[hi].bodyStart,endIdx).trim().replace(/[\]\uff3d]\s*$/,"").trim();
fields[hits[hi].key]=chunk;
}

var curMode={mode:"wise",fairy:"host",ntl:false,zeroBond:false,zeroBondOpening:false,chatLen:0};
try{
if(P&&P.__zzzMode&&typeof P.__zzzMode==="object"){
curMode.mode=P.__zzzMode.mode||"wise";
curMode.fairy=P.__zzzMode.fairy||(curMode.mode==="wise"?"host":"root0");
curMode.ntl=!!P.__zzzMode.ntl;
curMode.zeroBond=!!P.__zzzMode.zeroBond;
curMode.chatLen=Number(P.__zzzMode.chatLen||0);
curMode.zeroBondOpening=(P.__zzzMode.zeroBondOpening!==undefined)?!!P.__zzzMode.zeroBondOpening:(curMode.zeroBond&&curMode.chatLen<=1);
}else if(/Root-0|【Fairy加密影像】|最高权限主人/i.test(fullTxt)){
curMode={mode:"custom",fairy:"root0",ntl:/NTL|门外就是哥哥|法厄同的把柄|截胡协议/i.test(fullTxt)};
}else if(/纯后台系统观测|纯后台观测|观测简报[：:]/i.test(fullTxt)){
curMode={mode:"custom",fairy:"observer",ntl:false};
}
}catch(e){
if(/Root-0|【Fairy加密影像】|最高权限主人/i.test(fullTxt)){
curMode={mode:"custom",fairy:"root0",ntl:false};
}else if(/纯后台系统观测|纯后台观测|观测简报[：:]/i.test(fullTxt)){
curMode={mode:"custom",fairy:"observer",ntl:false};
}
}
var modeDefaultTag=curMode.mode==="wise"?"PHAETHON":(curMode.fairy==="observer"?"AGENT-LINK":"ROOT-0 // OVERRIDE");
var ftInit=root.querySelector('[data-role="faction"]');
if(ftInit)ftInit.textContent=modeDefaultTag;
var hddTitleEl=root.querySelector('[data-role="hdd-title"]');
var hddBadgeEl=root.querySelector('[data-role="hdd-badge"]');
if(curMode.mode==="custom"&&curMode.fairy==="observer"){
if(hddTitleEl)hddTitleEl.textContent="SYSTEM // 后台生理与数值观测";
if(hddBadgeEl)hddBadgeEl.textContent="AGENT-LINK";
}else if(curMode.mode==="custom"){
if(hddTitleEl)hddTitleEl.textContent="FAIRY.AI // ROOT-0 暗线监测";
if(hddBadgeEl)hddBadgeEl.textContent="ROOT-0 // OVERRIDE";
}
var vhsTabEl=root.querySelector('[data-role="vhs-tab"]');
if(vhsTabEl)vhsTabEl.textContent=(curMode.mode==="wise"?"馆藏VHS":"私密影像");

var locEl=root.querySelector('[data-raw="loc"]');
if(locEl)locEl.textContent=fields.Location||"新艾利都";
var charEl=root.querySelector('[data-raw="char"]');
var charRaw=fields.Character||"";

var charSegs=charRaw?(typeof zzzSplitCharacterSegments==="function"?zzzSplitCharacterSegments(charRaw,false):charRaw.split(/\s*(?:[\/／]|&|＆)\s*/)):[];
var agentBaseNames=charSegs.map(function(c){
var m=c.match(/^([^〈<（(]+)/);
return m?m[1].trim():c.trim();
}).filter(Boolean);

var factions=[
{keys:["零号·安比","零号安比","0号·安比","0号安比","大安比"],tag:"白银小队",c:"#60a5fa",rgb:"96,165,250"},
{keys:["11号","扳机","席德","芙罗拉","芙洛拉","奥菲丝","鬼火","伊瑟尔德","研究员蕾","蕾博士","蕾"],tag:"奥波勒斯",c:"#fb923c",rgb:"251,146,60"},
{keys:["星见雅","月城柳","苍角"],tag:"对空六课",c:"#00e5ff",rgb:"0,229,255"},
{keys:["朱鸢","青衣","简·杜","简","希希芙","茜希雅"],tag:"治安局",c:"#38b6ff",rgb:"56,182,255"},
{keys:["艾莲·乔","艾莲","丽娜","可琳·威克斯","可琳"],tag:"维多利亚",c:"#ff4d79",rgb:"255,77,121"},
{keys:["妮可·德玛拉","妮可","安比·德玛拉","安比","猫又","猫宫又奈"],tag:"狡兔屋",c:"#ff5ca8",rgb:"255,92,168"},
{keys:["珂蕾妲","格莉丝"],tag:"白祇重工",c:"#ff8c00",rgb:"255,140,0"},
{keys:["凯撒·金","凯撒","柏妮思","露西","派派","波可娜"],tag:"卡吕冬",c:"#ff6a1a",rgb:"255,106,26"},
{keys:["耀嘉音","伊芙琳"],tag:"天琴座",c:"#ffd54f",rgb:"255,213,79"},
{keys:["薇薇安"],tag:"反舌鸟",c:"#c084fc",rgb:"192,132,252"},
{keys:["仪玄","叶瞬光","小光","橘福福"],tag:"云岿山",c:"#facc15",rgb:"250,204,21"},
{keys:["浮波柚叶","柚叶","爱丽丝","伊德海莉","卢西娅","露西娅"],tag:"怪啖屋",c:"#2dd4bf",rgb:"45,212,191"},
{keys:["爱芮","千夏","南宫羽","塞西莉亚","塞西莉亚·罗蕾","瑟汐"],tag:"妄想天使",c:"#ff70c8",rgb:"255,112,200"},
{keys:["知更鸟","卡芙卡"],tag:"未明界域",c:"#38bdf8",rgb:"56,189,248"},
{keys:["琉音","黛雅琳","照","普罗米娅","菲欧妮"],tag:"坎卜斯",c:"#ff5252",rgb:"255,82,82"},
{keys:["维琳娜","诺姆","蕾米埃尔","拉米尔","希格莉德","克拉蕾","洛克茜","艾尔妲","林德薇恩","德蕾琪娜"],tag:"罗斯凯利法",c:"#eab308",rgb:"234,179,8"},
{keys:["莎拉","莎拉·弗洛伦"],tag:"称颂会",c:"#a855f7",rgb:"168,85,247"},
{keys:["红豆"],tag:"卫非地",c:"#facc15",rgb:"250,204,21"},
{keys:["可可","兰","启明星"],tag:"光映广场",c:"#d8fa00",rgb:"216,250,0"},
{keys:["铃","Fairy","丝琪","思琪","埃珐","亚莎"],tag:"六分街",c:"#d8fa00",rgb:"216,250,0"}
];
var matchedFac=null;
for(var bi=0;bi<agentBaseNames.length&&!matchedFac;bi++){
var bn=agentBaseNames[bi];
for(var pass=0;pass<2&&!matchedFac;pass++)for(var fi=0;fi<factions.length;fi++){
if(factions[fi].keys.some(function(k){return pass===0?(bn===k):(k.length>1&&bn.indexOf(k)!==-1);})){
matchedFac=factions[fi];break;
}
}
}
if(matchedFac){
root.style.setProperty("--ik-lime",matchedFac.c);
root.style.setProperty("--ik-lime-rgb",matchedFac.rgb);
var ft=root.querySelector('[data-role="faction"]');
if(ft)ft.textContent=matchedFac.tag;
}

if(charEl&&charSegs.length){
charEl.innerHTML=charSegs.map(function(c){
var m=c.match(/^([^〈（(]+?)(?:\s*〈([^〉]+)〉)?(?:\s*[（(]([^）)]+)[）)])?/);
if(!m)return '<span class="ik-agent-pill">'+esc(c)+'</span>';
var s='<span class="ik-agent-pill"><span>'+esc(m[1].trim())+'</span>';
if(m[2])s+='<span class="ik-agent-title">〈'+esc(m[2])+'〉</span>';
if(m[3])s+='<span class="ik-agent-act">· '+esc(m[3])+'</span>';
return s+'</span>';
}).join("");
}

function fmtTags(txt){
return esc(txt).replace(/【([^】]+)】/g,function(_,m){
if(/失衡|破防|DAZE|连携|100%/i.test(m))return '<span class="ik-tag-break">【'+m+'】</span>';
return '<span class="ik-tag">【'+m+'】</span>';
});
}
function fmtMulti(el,rawTxt){
if(!el)return;
var raw=(rawTxt||"").trim();
var parts=raw.split(/\s+\/\s+/);
if(parts.length>1){
el.innerHTML=parts.map(function(p){
var h=fmtTags(p).replace(/^([^：:<]{1,14})([：:])/,function(_,n,col){return '<span class="ik-char-pre">'+n+col+'</span>';});
return '<div class="ik-split">'+h+'</div>';
}).join("");
}else{el.innerHTML=fmtTags(raw);}
}

var hddEl=root.querySelector('[data-raw="hdd"]');
var barsEl=root.querySelector('[data-role="bars"]');
var barsWrap=root.querySelector('[data-role="bars-wrap"]');
var hudParsedEntries=[];
if(hddEl&&barsEl){
var hddRaw=fields.HDD_Monitor||"";
var cardMatched=[],cardFallback=[];
charSegs.forEach(function(cs){
  var h=(cs.split(/[〈<（(]/)[0]||cs).trim();
  var mNm=(typeof matchAgentName==="function")?matchAgentName(h):null;
  if(mNm){if(cardMatched.indexOf(mNm)===-1)cardMatched.push(mNm);}
  else if(h&&!/[）)〉>】\]]/.test(h)&&h.length<=16){if(cardFallback.indexOf(h)===-1)cardFallback.push(h);}
});
var cardPresent=cardMatched.length?cardMatched:cardFallback;
var parsedCard=(typeof zzzParseHddMonitor==="function")?zzzParseHddMonitor(hddRaw,cardPresent):{entries:[],fairyLines:[]};
hudParsedEntries=parsedCard.entries||[];
var barsHtml="";
var quadBadges=[];
var fairyLines=parsedCard.fairyLines||[];
var showNamePrefix=(hudParsedEntries.length>1);
var zbOv=!!curMode.zeroBondOpening;
hudParsedEntries.forEach(function(en){
  var pref=(showNamePrefix&&en.name&&en.name!=="__single__")?(en.name+" · "):"";
  if(en.bond!==null){
    var bp=en.bond;
    var rawTagTxt=en.bondTag||"";
    var isMaxBondCard=(!zbOv&&bp>=100);
    var bLvTxt=isMaxBondCard?((rawTagTxt&&!/Lv\.?4|刻印/i.test(rawTagTxt))?rawTagTxt:"Lv.MAX 彻底沦陷"):(rawTagTxt||(bp>=80?"Lv.4 刻印":(bp>=60?"Lv.3 信赖":(bp>=40?"Lv.2 亲近":(bp>=20?"Lv.1 熟识":"Lv.0 陌生")))));
    if(zbOv&&bp>10){bp=10;bLvTxt="Lv.0 陌生 · 🧊零好感覆写";}
    var bMeterCls=isMaxBondCard?"ik-meter is-bond is-succubus":"ik-meter is-bond";
    var bCls=isMaxBondCard?"ik-fill-bond-max100":(bp>=80?"ik-fill-bond-max":"ik-fill-bond");
    var bCol=isMaxBondCard?"#ff66b2":(bp>=80?"#fde047":"#fbbf24");
    var bIcon=isMaxBondCard?(ZZZ_SUCCUBUS_HEART_SVG+" "):"";
    barsHtml+='<div class="'+bMeterCls+'"><div class="ik-meter-top"><span>'+esc(pref)+'BOND 永久信赖</span><span class="ik-meter-num" style="color:'+bCol+'">'+bIcon+bp+' · '+esc(bLvTxt)+'</span></div><div class="ik-pipe"><div class="ik-pipe-fill '+bCls+'" style="width:'+bp+'%"></div></div></div>';
  }
  var _epCard=null,_dpCard=null;
  if(en.ether!==null){
    var ep=en.ether;
    if(zbOv&&ep>10)ep=10;
    _epCard=ep;
    var eCls=ep>=100?"ik-fill-max":(ep>=65?"ik-fill-hi":"ik-fill-eth");
    var eCol=ep>=100?"#ff8a00":(ep>=65?"#ff6ba3":"var(--ik-lime)");
    var eTxt=ep>=100?"100% 过载":(ep>=65?(ep+"% 灼湿"):(ep+"%"));
    barsHtml+='<div class="ik-meter'+(ep>=100?' is-break':'')+'"><div class="ik-meter-top"><span>'+esc(pref)+'ETHER 生理发情</span><span class="ik-meter-num" style="color:'+eCol+'">'+eTxt+'</span></div><div class="ik-pipe"><div class="ik-pipe-fill '+eCls+'" style="width:'+ep+'%"></div></div></div>';
  }
  if(en.daze!==null){
    var dp=en.daze;
    if(zbOv&&dp>12)dp=12;
    _dpCard=dp;
    var dCls=dp>=100?"ik-fill-max":(dp>=65?"ik-fill-hi":"ik-fill-daze");
    var dCol=dp>=100?"#ff2a7a":(dp>=65?"#ff6ba3":"#38bdf8");
    var dTxt=dp>=100?"100% BREAK!":(dp>=65?(dp+"% 动摇"):(dp<=45?(dp+"% 矜持"):(dp+"% 松动")));
    barsHtml+='<div class="ik-meter'+(dp>=100?' is-break':'')+'"><div class="ik-meter-top"><span>'+esc(pref)+'DAZE 心理失衡</span><span class="ik-meter-num" style="color:'+dCol+'">'+dTxt+'</span></div><div class="ik-pipe"><div class="ik-pipe-fill '+dCls+'" style="width:'+dp+'%"></div></div></div>';
  }
  if(_epCard!==null&&_dpCard!==null&&typeof zzzCalcDualQuadrant==="function"){
    var qObj=zzzCalcDualQuadrant(_epCard,_dpCard);
    if(qObj){
      quadBadges.push('<span class="ik-quad-badge '+qObj.cls+'">'+esc(pref)+qObj.icon+' '+esc(qObj.label)+' <small>· '+esc(qObj.sub)+'</small></span>');
    }
  }
});
if(quadBadges.length){barsHtml+='<div class="ik-quad-row">'+quadBadges.join("")+'</div>';}
barsEl.innerHTML=barsHtml;
if(barsWrap&&!barsHtml)barsWrap.style.display="none";
hddEl.innerHTML=fairyLines.length?fairyLines.map(function(l){return '<div class="ik-split">'+fmtTags(l)+'</div>';}).join(""):fmtTags(hddRaw);
}

var rawThoughts=(fields.Thoughts||"").trim();
var rawDesire=(fields.Desire||"").trim();
if(!rawDesire&&rawThoughts){
var tSegs=rawThoughts.split(/\s+\/\s+/);
var keptT=[],extD=[];
tSegs.forEach(function(seg){
var s=seg.trim();
if(!s)return;
var mSh=s.match(/^(?:共同|真实|当前|内心|深层)?(?:渴求|渴望)[：:]\s*([\s\S]+)$/);
if(mSh){extD.push("共同渴求："+mSh[1].trim());return;}
var mTl=s.match(/^([\s\S]*?[”"」』])\s*[，,。；;—\-▸]*\s*(?:【[^】]*渴求】\s*)?(?:内心|心底|深层|真实|当前|实则|暗自)?(?:渴求|渴望)[：:]?\s*([\s\S]+)$/);
if(mTl){
keptT.push(mTl[1].trim());
var cp=s.match(/^([^：:<【“"「]{1,14})[：:]/);
extD.push(cp?(cp[1].trim()+"："+mTl[2].trim()):mTl[2].trim());
}else{keptT.push(s);}
});
rawThoughts=keptT.join(" / ");
rawDesire=extD.join(" / ");
}else if(rawDesire&&rawThoughts){
rawThoughts=rawThoughts.split(/\s+\/\s+/).filter(function(seg){
return !/^(?:共同|真实|当前|内心|深层)?(?:渴求|渴望)[：:]/.test(seg.trim());
}).map(function(seg){
return seg.replace(/([”"」』])\s*(?:内心|心底|深层|真实|当前|实则|暗自)?(?:渴求|渴望)[：:]?[\s\S]*$/,function(_,q){return q;}).trim();
}).join(" / ");
}
function renderThoughts(el,txt){
if(!el)return;
var s=(txt||"").trim();
if(!s){el.innerHTML='<span style="color:#8e8e9a;">暂无心理波动记录</span>';return;}
var parts=s.split(/\s+\/\s+/);
el.innerHTML=parts.map(function(p){
var rem=p.trim();
var preHtml="";
var pm=rem.match(/^([^：:<【“"「]{1,14})[：:]\s*/);
if(pm){preHtml='<span class="ik-char-pre">'+esc(pm[1].trim())+'</span>';rem=rem.slice(pm[0].length).trim();}
var tagsHtml="";
rem=rem.replace(/【([^】]+)】/g,function(_,t){
if(/失衡|破防|DAZE|连携|100%/i.test(t)){tagsHtml+='<span class="ik-tag-break">【'+esc(t)+'】</span>';}
else{tagsHtml+='<span class="ik-tag-psy">【'+esc(t)+'】</span>';}
return "";
}).trim();
var qHtml=rem?('<div class="ik-quote-box">'+esc(rem)+'</div>'):"";
return '<div class="ik-split">'+(preHtml||tagsHtml?('<div>'+preHtml+tagsHtml+'</div>'):'')+qHtml+'</div>';
}).join("");
}
function renderDesire(el,txt){
if(!el)return;
var s=(txt||"").trim();
if(!s){el.innerHTML='<div class="ik-desire-box"><span class="ik-desire-who">♥ 真实渴求</span>等待进一步贴身互动以刺破心理防线……</div>';return;}
var singleAgent=(agentBaseNames.length===1&&agentBaseNames[0].indexOf("H.D.D.")===-1)?agentBaseNames[0]:"";
var parts=s.split(/\s+\/\s+/);
el.innerHTML=parts.map(function(p){
var rem=p.trim();
var badgeTxt=singleAgent?(singleAgent+" · 真实渴求"):"真实渴求";
var pm=rem.match(/^([^：:<【]{1,14})[：:]\s*([\s\S]*)$/);
if(pm){
var k=pm[1].trim();
rem=pm[2].trim();
badgeTxt=(k.indexOf("渴求")!==-1||k.indexOf("渴望")!==-1)?k:(k+" · 真实渴求");
}
return '<div class="ik-desire-box"><span class="ik-desire-who">♥ '+esc(badgeTxt)+'</span>'+fmtTags(rem)+'</div>';
}).join("");
}
renderThoughts(root.querySelector('[data-raw="thoughts"]'),rawThoughts);
renderDesire(root.querySelector('[data-raw="desire"]'),rawDesire);
fmtMulti(root.querySelector('[data-raw="app"]'),fields.Appearance);

var ikEl=root.querySelector('[data-raw="ik"]');
var vhsBox=root.querySelector('[data-role="vhs-box"]');
var ikCnt=root.querySelector('[data-role="ik-cnt"]');
if(ikEl){
var ikRaw=fields.InterKnot||"";
var vhsText="待机预热中：等待录制最新私密影像";
var vhsTagType="vhs";
var vhsMatch=ikRaw.match(/(?:\s*\/\s*)?【(Random\s*Play私密VHS|Fairy加密影像|私密影像档案|Private\s*Archive)[^】]*】([\s\S]*)$/i);
if(vhsMatch){
var rawTag=vhsMatch[1]||"";
vhsTagType=/Fairy/i.test(rawTag)?"root0":(/私密影像档案|Private/i.test(rawTag)?"archive":"vhs");
vhsText=vhsMatch[2].trim();
ikRaw=ikRaw.slice(0,vhsMatch.index).trim();
}
var replies=ikRaw.split(/\s*▸\s*/);
var postHead=replies.shift()||ikRaw;
var tm=postHead.match(/《([^》]+)》/);
var isSky=/罗斯凯利法|天之算枢|算枢内网|浮空城加密/.test(postHead);
var isKrampus=/黑枝加密|坎卜斯内部/.test(postHead);
var isSecret=/绝密加密频段|内部静默归档|称颂会暗网/.test(postHead);
var title=tm?tm[1]:postHead.replace(/【(?:平行绳网热议|平行观测热议|绳网里区热帖|罗斯凯利法加密内网|天之算枢加密频道|黑枝加密频段|绝密加密频段|加密暗网简报)[^】]*】/g,"").trim();
var cols=["#d8fa00","#00e5ff","#ff70c8","#ffaa00","#c084fc","#34d399"];
var cmtHtml=replies.filter(function(r){return r&&r.trim();}).map(function(r,idx){
var rm=r.match(/「([^」]+)」[：:]?\s*([\s\S]*)/);
var un=rm?rm[1]:(isSky?"算枢内网成员":(isKrampus?"黑枝加密终端":(isSecret?"暗网静默节点":"匿名绳匠")));
var um=rm?rm[2].trim():r.trim();
var col=cols[idx%cols.length];
var lk=18+(idx*23+un.length*11)%180;
return '<div class="ik-cmt"><div class="ik-cmt-ava" style="background:'+col+'">'+esc(un.charAt(0)||"网")+'</div><div class="ik-cmt-main"><div class="ik-cmt-hd"><span class="ik-cmt-user">'+esc(un)+'</span><div class="ik-cmt-right"><span class="ik-floor">'+(idx+1)+'F</span><span class="ik-like" data-like="'+lk+'">♥ '+lk+'</span></div></div><div class="ik-cmt-txt">'+fmtTags(um)+'</div></div></div>';
}).join("");
if(ikCnt)ikCnt.textContent=replies.length?String(replies.length):"HOT";
var views=isSky?(32+(title.length*7)%68):(isKrampus?(18+(title.length*5)%45):(isSecret?(12+(title.length*3)%20):(420+(title.length*37)%560)));
var opAva=isSky?"枢":(isKrampus?"枝":(isSecret?"密":"观"));
var opName=isSky?"罗斯凯利法 · 算枢加密内网":(isKrampus?"坎卜斯黑枝 · 内部加密频段":(isSecret?"绝密加密频段 · 内部静默归档":"平行绳网 · 观影热议"));
var opSub=isSky?"ROSCAELIFER // CLASSIFIED INTRANET":(isKrampus?"KRAMPUS // ENCRYPTED CHANNEL":(isSecret?"SILENT ARCHIVE // BLACK CHANNEL":"PARALLEL INTER-KNOT // 平行位面 · 不干涉主线"));
var tagsHtml=isSky?'<span class="ik-hash hot"># 算枢绝密</span><span class="ik-hash"># 仅限浮空城内网</span><span class="ik-hash"># 加密阅后即焚</span>':(isKrampus?'<span class="ik-hash hot"># 黑枝加密</span><span class="ik-hash"># 合规内频</span><span class="ik-hash"># 权限锁定</span>':(isSecret?'<span class="ik-hash hot"># 静默归档</span><span class="ik-hash"># 物理屏蔽</span><span class="ik-hash"># 零外泄</span>':'<span class="ik-hash hot"># 平行位面</span><span class="ik-hash"># 吃瓜不干涉主线</span><span class="ik-hash"># 匿名马甲</span>'));
ikEl.className="";
ikEl.innerHTML=
'<div class="ik-card" style="margin-bottom:0;"><div class="ik-thread-top"><div class="ik-op"><div class="ik-ava">'+opAva+'</div><div><div class="ik-op-name">'+opName+'</div><div class="ik-op-sub"><span>'+opSub+'</span></div></div></div><div class="ik-views">👁 '+views+'</div></div><div class="ik-post-body"><div class="ik-post-title">'+esc(title||"新艾利都深夜匿名动态")+'</div><div class="ik-post-tags">'+tagsHtml+'</div></div><div class="ik-comments">'+(cmtHtml||'<div class="ik-cmt-txt" style="padding:6px;">'+fmtTags(ikRaw)+'</div>')+'</div></div>';
if(vhsBox){
var capHtml="";
if(fields.Capture&&typeof zzzParseCaptureField==="function"){
var capItems=zzzParseCaptureField(fields.Capture,0,fields.Location||"",[]);
if(capItems.length){
capHtml=capItems.map(function(ci){
var mTag=ci.kind==="video"?"🎥 本楼剧情实拍 · 视频":"📷 本楼剧情实拍 · 照片";
return '<div class="ik-vhs" style="margin-bottom:10px;border-color:#ff2a7a;background:linear-gradient(180deg,#2d1523 0%,#180f16 100%);"><div class="ik-vhs-hd"><span style="color:#ff85b3;">'+mTag+'</span><span style="color:#d8fa00;">★ 已收入珍藏相册</span></div><div class="ik-vhs-tag" style="border-left-color:#ff2a7a;margin-bottom:6px;"><div class="ik-vhs-nm">《'+esc(ci.title)+'》</div><div style="font-size:11.5px;line-height:1.55;color:#e4e4e7;margin-top:5px;"><b style="color:#fdba74;">📝 拍摄经过：</b>'+esc(ci.detail)+'</div></div></div>';
}).join("");
}
}
var vt=vhsText.match(/《([^》]+)》/);
var vHead=vhsTagType==="root0"?"FAIRY ROOT-0 // 后台加密暗录":(vhsTagType==="vhs"?"FAIRY × RANDOM PLAY // 后台暗录VHS":(curMode.mode==="wise"?"FAIRY × RANDOM PLAY // 后台暗录VHS":(curMode.fairy==="observer"?"SYSTEM // 后台暗录档案":"FAIRY ROOT-0 // 后台加密暗录")));
var vs=vhsText.replace(/《[^》]+》/g,"").replace(/[：:]/g,"").trim()||(curMode.mode==="wise"?"Fairy 后台静默暗录槽":"Fairy 后台加密暗录槽");
var vn=vt?vt[1]:vhsText;
vhsBox.innerHTML=capHtml+
'<div class="ik-vhs"><div class="ik-vhs-hd"><span>'+vHead+'</span><span style="color:#00e5ff;">● FAIRY-REC</span></div><div class="ik-vhs-win"><div class="ik-reel"></div><div class="ik-vhs-tag"><div class="ik-vhs-st">'+esc(vs)+'</div><div class="ik-vhs-nm">'+esc(vn)+'</div></div><div class="ik-reel"></div></div><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;color:#8e8e9a;"><span>FAIRY BACKGROUND ARCHIVE</span><span>角色默认不知情</span></div></div>';
}
}

var cgBox=root.querySelector('[data-role="cg-box"]');
(function initLocalCgPanel(){
if(!cgBox)return;
var cgBridge=null;
try{cgBridge=(P&&P.__zzzImgBridge)||null;}catch(e){}
if(!cgBridge){cgBox.innerHTML="";return;}

var ctxText=(fields.Location+" "+fields.Character+" "+fields.Thoughts+" "+fields.Desire+" "+fields.Appearance).toLowerCase();
var dazeNums=(fields.HDD_Monitor||"").match(/失衡[^0-9]{0,12}(\d{1,3})\s*%/g)||[];
var maxDaze=0;
dazeNums.forEach(function(s){var mm=s.match(/(\d{1,3})\s*%/);if(mm){var v=parseInt(mm[1],10);if(v>maxDaze)maxDaze=v;}});
if(Array.isArray(hudParsedEntries)){hudParsedEntries.forEach(function(en){if(en&&en.daze!==null&&en.daze>maxDaze)maxDaze=en.daze;});}

var selTabId="";
var activeTier="sfw";
var nsfwOpen=false;
var selSfwCat="";
var selNsfwCat="";
var curIdx=0;
var curResolvedSrc="";
var curResolvedMeta="";
var localBlobUrl="";
var nsfwInitDone={};

function revokeLocalBlob(){
if(localBlobUrl){try{(P.URL||URL).revokeObjectURL(localBlobUrl);}catch(e){}localBlobUrl="";}
}

function scoreSubCat(catName,tier){
var c=String(catName||"").toLowerCase();
var sc=0;
if(c&&c!=="默认"&&c!=="综合"&&ctxText.indexOf(c)!==-1)sc+=100;
if(tier==="nsfw"){
var rules=[
{k:/肛交|后庭|后穴|菊穴|anal/,w:78,p:/肛交|后庭|后穴|菊穴|菊口|屁眼|肛门|肛口|肠壁|直肠|肠肉|肠液|括约肌|走后门|捅进后门|插进后门|顶进后门|开发后门|爆菊|肛塞|后庭开发|插进后穴|顶进后穴|捅进后穴|操进后穴|肏进后穴/},
{k:/半脱|诱惑|凌乱|前戏|暧昧|试探|undress|tease|blush|壁咚/,p:/解开|纽扣|领口|裙摆|拉链|凌乱|内衣|半脱|暧昧|壁咚|试探|发烫|羞红|耳根|贴身|拉扯/},
{k:/口交|深喉|blowjob|口活/,p:/口交|深喉|含住|口活|吞吐|舔弄|嘴角|唇印/},
{k:/乳交|paizuri|夹/,p:/乳交|乳沟|夹住|双峰|雪乳|奶|乳肉/},
{k:/后入|doggy|扶桌|悬浮/,p:/后入|扶桌|翘臀|蜜桃臀|离地|悬空|背对|打桩/},
{k:/女上位|骑乘|cowgirl|上位|破防|高潮|break|ahegao/,p:/女上位|骑乘|跨坐|坐到|大腿上|上位|破防|高潮|失衡破防|100%|潮吹|失神/},
{k:/足交|黑丝|丝袜|footjob/,p:/足交|黑丝|白丝|连裤丝袜|大腿袜|脚踝/},
{k:/内射|creampie|避孕套/,p:/内射|灌满|避孕套|精液|子宫/}
];
for(var i=0;i<rules.length;i++){
if(rules[i].k.test(c)&&rules[i].p.test(ctxText))sc+=(rules[i].w||55);
}
if(maxDaze>=100&&/女上位|骑乘|cowgirl|破防|高潮|break|ahegao/.test(c))sc+=45;
else if(maxDaze>=80&&/后入|doggy|女上位|骑乘|肛交/.test(c))sc+=36;
else if(maxDaze>=60&&/口交|乳交|后入|女上位|骑乘|肛交|侍奉/.test(c))sc+=32;
else if(maxDaze<60&&/半脱|诱惑|凌乱|前戏|暧昧|undress|tease/.test(c))sc+=38;
}else{
if(/泳装|海滩|度假/.test(c)&&/泳装|海滩|绮梦度假村|夏日/.test(ctxText))sc+=60;
if(/拓金|灯会|旗袍|节庆/.test(c)&&/拓金|灯会|旗袍|澄辉坪/.test(ctxText))sc+=60;
if(/默认|日常|立绘/.test(c))sc+=10;
}
return sc;
}

function pickBestCat(catMap,tier){
var keys=Object.keys(catMap||{});
if(!keys.length)return "";
var best=keys[0],bestScore=-1;
for(var i=0;i<keys.length;i++){
var s=scoreSubCat(keys[i],tier);
if(s>bestScore){bestScore=s;best=keys[i];}
}
return best;
}

function renderCgPanel(){
var st=cgBridge.getStatus();
if(!st||!st.enabled){cgBox.innerHTML="";return;}

if(st.needsPermission){
cgBox.innerHTML='<div class="ik-cg-card"><div class="ik-cg-hd"><div class="ik-cg-title">🖼️ 角色本地插图 · LOCAL CG</div><button type="button" class="ik-cg-cfgbtn" data-cg-act="cfg">⚙️ 图包设置</button></div><div class="ik-cg-bd"><div class="ik-cg-bar"><span>📂 已记住本地图包「'+esc(st.folderName||'本地图包')+'」，刷新页面需点一下恢复读取权限</span><button type="button" class="ik-cg-cta" data-cg-act="reauth">🔓 一键恢复授权</button></div></div></div>';
bindCgSimpleActions();
return;
}

if(!st.ready){
cgBox.innerHTML='<div class="ik-cg-card"><div class="ik-cg-hd"><div class="ik-cg-title">🖼️ 角色本地插图 · LOCAL CG</div><button type="button" class="ik-cg-cfgbtn" data-cg-act="cfg">⚙️ 挂载图包</button></div><div class="ik-cg-bd"><div class="ik-cg-bar"><span>尚未挂载本地角色图包（支持 PC 直选文件夹 / 手机静态目录，0 体积 0 Token）</span><button type="button" class="ik-cg-cta" data-cg-act="cfg">📂 去绳网大厅挂载</button></div></div></div>';
bindCgSimpleActions();
return;
}

var tabs=cgBridge.getAvailableForAgents(agentBaseNames);
if(!tabs||!tabs.length){
cgBox.innerHTML='<div class="ik-cg-card"><div class="ik-cg-hd"><div class="ik-cg-title">🖼️ 角色本地插图 · LOCAL CG</div><button type="button" class="ik-cg-cfgbtn" data-cg-act="cfg">⚙️ 图包设置</button></div><div class="ik-cg-bd"><div class="ik-cg-bar"><span>当前状态栏暂无可匹配的角色条目</span></div></div></div>';
bindCgSimpleActions();
return;
}

var curTab=null;
for(var ti=0;ti<tabs.length;ti++){if(tabs[ti].id===selTabId){curTab=tabs[ti];break;}}
if(!curTab){
for(var tj=0;tj<tabs.length;tj++){if(tabs[tj].hasImages){curTab=tabs[tj];break;}}
if(!curTab)curTab=tabs[0];
selTabId=curTab.id;
activeTier=(st.defaultExpandNsfw&&curTab.nsfwCount>0)?"nsfw":"sfw";
nsfwOpen=(activeTier==="nsfw");
selSfwCat=pickBestCat(curTab.sfw,"sfw");
selNsfwCat=pickBestCat(curTab.nsfw,"nsfw");
curIdx=0;
}

var sfwKeys=Object.keys(curTab.sfw||{});
var nsfwKeys=Object.keys(curTab.nsfw||{});
if(!selSfwCat||!curTab.sfw[selSfwCat])selSfwCat=pickBestCat(curTab.sfw,"sfw");
if(!selNsfwCat||!curTab.nsfw[selNsfwCat])selNsfwCat=pickBestCat(curTab.nsfw,"nsfw");
if(activeTier==="sfw"&&!sfwKeys.length&&nsfwKeys.length){activeTier="nsfw";nsfwOpen=true;}
if(activeTier==="nsfw"&&!nsfwKeys.length){activeTier="sfw";nsfwOpen=false;}

var activeMap=activeTier==="nsfw"?curTab.nsfw:curTab.sfw;
var activeCat=activeTier==="nsfw"?selNsfwCat:selSfwCat;
var list=(activeCat&&activeMap[activeCat])?activeMap[activeCat]:[];
if(curIdx>=list.length)curIdx=0;
if(curIdx<0)curIdx=Math.max(0,list.length-1);
var curEntry=list[curIdx]||null;

var rolePillsHtml=tabs.map(function(t){
var cls="ik-cg-pill"+(t.type==="combo"?" combo":"")+(t.id===curTab.id?" active":"");
var cntTxt=(t.sfwCount+t.nsfwCount)>0?(" ("+(t.sfwCount+t.nsfwCount)+")"):" (无图)";
return '<button type="button" class="'+cls+'" data-cg-role="'+esc(t.id)+'">'+esc(t.label)+cntTxt+'</button>';
}).join("");

var sfwPillsHtml=sfwKeys.length?sfwKeys.map(function(k){
var isAct=(activeTier==="sfw"&&selSfwCat===k);
return '<button type="button" class="ik-cg-pill'+(isAct?" active":"")+'" data-cg-sfw="'+esc(k)+'">'+esc(k)+' ('+curTab.sfw[k].length+')</button>';
}).join(""):'<span style="font-size:11px;color:#8e8e9a;">暂无 SFW 图（放进 '+esc(curTab.label.replace(/^合拍·/,""))+'/sfw/ 即可）</span>';

var smartNsfwCat=pickBestCat(curTab.nsfw,"nsfw");
var nsfwPillsHtml=nsfwKeys.map(function(k){
var isAct=(activeTier==="nsfw"&&selNsfwCat===k);
var star=(k===smartNsfwCat&&scoreSubCat(k,"nsfw")>0)?"✨ ":"";
return '<button type="button" class="ik-cg-pill nsfw-sub'+(isAct?" active":"")+'" data-cg-nsfw="'+esc(k)+'">'+star+esc(k)+' ('+curTab.nsfw[k].length+')</button>';
}).join("");

var tierLabel=activeTier==="nsfw"?("🔞 NSFW · "+activeCat):("SFW · "+(activeCat||"默认"));
var idxLabel=list.length?((curIdx+1)+" / "+list.length):"0 / 0";

cgBox.innerHTML=
'<div class="ik-cg-card">'+
'<div class="ik-cg-hd"><div class="ik-cg-title">🖼️ 角色本地插图 · LOCAL CG (2:3)</div><button type="button" class="ik-cg-cfgbtn" data-cg-act="cfg">⚙️ 图包设置</button></div>'+
'<div class="ik-cg-bd"><div class="ik-cg-grid">'+
'<div class="ik-cg-frame'+(activeTier==="nsfw"?" is-nsfw":"")+'" data-cg-act="zoom" title="点击全屏查看高清原图">'+
(curEntry?'<img data-cg-img="1" alt="'+esc(curTab.label)+'" /><span class="ik-cg-corner'+(activeTier==="nsfw"?" nsfw":"")+'">'+esc(tierLabel)+'</span><span class="ik-cg-idx">'+idxLabel+'</span>':'<div class="ik-cg-empty">「'+esc(curTab.label)+'」<br/>暂未放入对应插图<br/><span style="font-size:10px;opacity:0.75;">将 2:3 图片放入角色目录后刷新即可</span></div>')+
'</div>'+
'<div class="ik-cg-side">'+
'<div><div class="ik-cg-lbl"><span>① 选择在场角色</span><span>'+(st.source==="static"?"静态目录":"本地文件夹")+'</span></div><div class="ik-cg-pills">'+rolePillsHtml+'</div></div>'+
'<div class="ik-cg-box'+(activeTier==="sfw"?" sfw-on":"")+'"><div class="ik-cg-lbl"><span>② 第一层 · SFW 常规插图</span><span>'+curTab.sfwCount+' 张</span></div><div class="ik-cg-pills">'+sfwPillsHtml+'</div></div>'+
'<div class="ik-cg-box'+(nsfwOpen&&curTab.nsfwCount>0?" nsfw-box":"")+'">'+
'<button type="button" class="ik-cg-nsfw-btn'+(curTab.nsfwCount===0?" is-empty":(nsfwOpen?" open":""))+'" data-cg-act="toggle-nsfw"><span>🔞 第二层 · '+esc(curTab.label)+' 私密图 (NSFW)</span><span>'+(curTab.nsfwCount>0?(nsfwOpen?"收起 ▴":"展开 "+curTab.nsfwCount+" 张 ▾"):"暂无")+'</span></button>'+
(nsfwOpen&&curTab.nsfwCount>0?'<div style="margin-top:8px;"><div class="ik-cg-lbl"><span style="color:#ff85b3;">NSFW 细分子类（✨为当前剧情推荐）</span>'+(activeTier==="nsfw"&&curTab.sfwCount>0?'<button type="button" class="ik-cg-cfgbtn" data-cg-act="back-sfw">↩ 返回 SFW</button>':'')+'</div><div class="ik-cg-pills">'+nsfwPillsHtml+'</div></div>':'')+
'</div>'+
(list.length?'<div class="ik-cg-acts"><button type="button" class="ik-cg-act" data-cg-act="prev">◀ 上一张</button><button type="button" class="ik-cg-act hi" data-cg-act="next">🔄 换一张</button><button type="button" class="ik-cg-act" data-cg-act="zoom">🔍 全屏原图</button></div><div class="ik-cg-fname">📄 '+esc(curEntry.name)+'</div>':'')+
'</div></div></div></div>';

bindCgFullActions(curTab,list);
if(curEntry){
var imgEl=cgBox.querySelector('[data-cg-img="1"]');
var wantBuf=false;
curResolvedSrc="";
curResolvedMeta=curTab.label+" · "+tierLabel+" · "+curEntry.name;
Promise.resolve(cgBridge.resolveEntry(curEntry,wantBuf)).then(function(res){
if(!res||!imgEl)return;
revokeLocalBlob();
if(res.type==="buffer"&&res.buffer){
localBlobUrl=(P.URL||URL).createObjectURL(new Blob([res.buffer],{type:res.mime||"image/png"}));
curResolvedSrc=localBlobUrl;
imgEl.src=localBlobUrl;
}else if(res.src){
curResolvedSrc=res.src;
imgEl.src=res.src;
}
}).catch(function(){});
}
}

function bindCgSimpleActions(){
cgBox.querySelectorAll('[data-cg-act="cfg"]').forEach(function(b){b.addEventListener("click",function(){cgBridge.openConfig();});});
cgBox.querySelectorAll('[data-cg-act="reauth"]').forEach(function(b){b.addEventListener("click",function(){cgBridge.requestReconnect();});});
}

function bindCgFullActions(curTab,list){
bindCgSimpleActions();
cgBox.querySelectorAll('[data-cg-role]').forEach(function(b){
b.addEventListener("click",function(){
var nid=b.getAttribute("data-cg-role");
if(nid===selTabId)return;
selTabId=nid;
activeTier="sfw";
nsfwOpen=false;
selSfwCat="";
selNsfwCat="";
curIdx=0;
renderCgPanel();
});
});
cgBox.querySelectorAll('[data-cg-sfw]').forEach(function(b){
b.addEventListener("click",function(){
activeTier="sfw";
selSfwCat=b.getAttribute("data-cg-sfw");
curIdx=0;
renderCgPanel();
});
});
cgBox.querySelectorAll('[data-cg-nsfw]').forEach(function(b){
b.addEventListener("click",function(){
activeTier="nsfw";
nsfwOpen=true;
selNsfwCat=b.getAttribute("data-cg-nsfw");
curIdx=0;
renderCgPanel();
});
});
var tBtn=cgBox.querySelector('[data-cg-act="toggle-nsfw"]');
if(tBtn&&curTab.nsfwCount>0){
tBtn.addEventListener("click",function(){
nsfwOpen=!nsfwOpen;
if(nsfwOpen){
activeTier="nsfw";
if(!nsfwInitDone[curTab.id]){
selNsfwCat=pickBestCat(curTab.nsfw,"nsfw");
nsfwInitDone[curTab.id]=true;
}
curIdx=0;
}else if(curTab.sfwCount>0){
activeTier="sfw";
curIdx=0;
}
renderCgPanel();
});
}
var backBtn=cgBox.querySelector('[data-cg-act="back-sfw"]');
if(backBtn){
backBtn.addEventListener("click",function(){activeTier="sfw";curIdx=0;renderCgPanel();});
}
var prevBtn=cgBox.querySelector('[data-cg-act="prev"]');
if(prevBtn){prevBtn.addEventListener("click",function(){if(list.length>1){curIdx=(curIdx-1+list.length)%list.length;renderCgPanel();}});}
var nextBtn=cgBox.querySelector('[data-cg-act="next"]');
if(nextBtn){nextBtn.addEventListener("click",function(){if(list.length>1){curIdx=(curIdx+1)%list.length;renderCgPanel();}});}
cgBox.querySelectorAll('[data-cg-act="zoom"]').forEach(function(z){
z.addEventListener("click",function(){if(curResolvedSrc)cgBridge.openLightbox(curResolvedSrc,curTab.label,curResolvedMeta);});
});
}

renderCgPanel();
var unsub=cgBridge.subscribe(renderCgPanel);
if(typeof registerCleanup==="function"){registerCleanup(function(){revokeLocalBlob();try{unsub();}catch(e){}});}
})();

var tabs=root.querySelectorAll(".ik-nav-btn");
var panes=root.querySelectorAll(".ik-pane");
var HUD_TAB_KEY="zzz_hud_last_tab_v1";
function readSavedHudTab(){
  try{
    var _P=P||window;
    if(_P&&_P.__zzzHudLastTab)return String(_P.__zzzHudLastTab);
    var st=(_P&&_P.localStorage)||window.localStorage;
    if(st){var v=st.getItem(HUD_TAB_KEY);if(v)return String(v);}
  }catch(e){}
  return "";
}
function saveHudTab(id){
  if(!id)return;
  try{
    var _P=P||window;
    if(_P)_P.__zzzHudLastTab=String(id);
    var st=(_P&&_P.localStorage)||window.localStorage;
    if(st)st.setItem(HUD_TAB_KEY,String(id));
  }catch(e){}
}
function applyHudTab(id){
  if(!id)return false;
  var matched=null;
  tabs.forEach(function(x){if(x.getAttribute("data-tab")===id)matched=x;});
  if(!matched)return false;
  tabs.forEach(function(x){x.classList.toggle("active",x===matched);});
  panes.forEach(function(p){p.classList.toggle("active",p.getAttribute("data-panel")===id);});
  return true;
}
var savedHudTab=readSavedHudTab();
if(savedHudTab)applyHudTab(savedHudTab);
tabs.forEach(function(tb){
tb.addEventListener("click",function(){
var id=tb.getAttribute("data-tab");
applyHudTab(id);
saveHudTab(id);
});
});
var foldBtn=root.querySelector('[data-act="fold"]');
var bodyEl=root.querySelector('[data-role="body"]');
if(foldBtn&&bodyEl){
foldBtn.addEventListener("click",function(){
var c=bodyEl.classList.toggle("is-fold");
foldBtn.textContent=c?"+":"—";
});
}
root.querySelectorAll(".ik-like").forEach(function(lk){
lk.addEventListener("click",function(){
var n=parseInt(lk.getAttribute("data-like")||"0",10);
var on=lk.classList.toggle("on");
lk.textContent="♥ "+(on?n+1:n);
});
});
root.querySelectorAll('[data-act="open-vn"]').forEach(function(openVnBtn){
openVnBtn.addEventListener("click",function(){
try{
  var targetId = -1;
  var rn = root.getRootNode ? root.getRootNode() : null;
  var hostEl = rn && rn.host ? rn.host : null;
  var mesEl = hostEl && hostEl.closest ? hostEl.closest('.mes[mesid]') : null;
  if(mesEl){
    var mid = parseInt(mesEl.getAttribute('mesid'), 10);
    if(Number.isFinite(mid)) targetId = mid;
  }
  if(typeof vnOpenTheater === 'function'){ vnOpenTheater(targetId); return; }
}catch(e){}
showToast("请开启酒馆助手【角色脚本】后刷新页面以使用剧场模式");
});});
root.querySelectorAll('[data-act="open-hub"]').forEach(function(openHubBtn){
openHubBtn.addEventListener("click",function(){
try{var _P=P||window;
if(_P&&typeof _P.__zzzOpenInterKnotHub==="function"){_P.__zzzOpenInterKnotHub();return;}
var pDoc=_P&&_P.document?_P.document:D;
var fab=pDoc?pDoc.getElementById("zzz-fab-btn"):null;if(fab){fab.click();return;}
if(pDoc){var sBtns=pDoc.querySelectorAll("button,.menu_button,.qr--button");for(var i=0;i<sBtns.length;i++){if((sBtns[i].textContent||"").indexOf("打开绳网大厅")!==-1){sBtns[i].click();return;}}}
}catch(e){}
showToast("未检测到绳网大厅：请在酒馆扩展「酒馆助手」中开启【角色脚本】后刷新页面");
});});
var cmdToggle=root.querySelector('[data-act="cmd-toggle"]');
var cmdGrid=root.querySelector('[data-role="cmd-grid"]');
var cmdMode=root.querySelector('[data-act="cmd-mode"]');
var toastEl=root.querySelector('[data-role="toast"]');
var modeIdx=0;
var modes=[
{key:"append",cls:"append",label:"模式：追加叠加"},
{key:"replace",cls:"",label:"模式：覆盖填入"},
{key:"direct",cls:"direct",label:"模式：一键直发"}
];
if(cmdToggle&&cmdGrid){
cmdToggle.addEventListener("click",function(){
var op=cmdGrid.classList.toggle("open");
cmdToggle.textContent=op?"⚡ 战术快捷指令槽 ▴":"⚡ 战术快捷指令槽 ▾";
});
}
if(cmdMode){
cmdMode.addEventListener("click",function(){
modeIdx=(modeIdx+1)%modes.length;
var m=modes[modeIdx];
cmdMode.className="ik-mode-btn"+(m.cls?" "+m.cls:"");
cmdMode.textContent=m.label;
});
}
function showToast(msg){
if(!toastEl)return;
toastEl.textContent=msg;toastEl.style.display="block";
clearTimeout(toastEl._t);
toastEl._t=setTimeout(function(){toastEl.style.display="none";},2400);
}
function runCmd(text){
var mode=modes[modeIdx].key;
try{
var _P=P||window;
var pDoc=_P&&_P.document?_P.document:D;
var ta=pDoc.querySelector("#send_textarea");
var tip=(mode==="direct")?"已发送指令并触发回复":(mode==="append"?"已叠加追加到输入框":"已覆盖填入输入框");
if(ta&&mode!=="direct"){
var finalText=(mode==="append"&&ta.value&&ta.value.trim())?(ta.value.replace(/\s+$/,"")+"\n"+text):text;
ta.value=finalText;
ta.dispatchEvent(new (P.Event||Event)("input",{bubbles:true}));
showToast(tip);return;
}
var safePipe=String(text||"").replace(/\|/g,"｜");
if(mode==="direct"){
var fn=(typeof triggerSlash==="function")?triggerSlash:(_P&&typeof _P.triggerSlash==="function"?_P.triggerSlash:null);
if(fn){fn("/send "+safePipe+" | /trigger");showToast(tip);return;}
if(ta){
ta.value=text;ta.dispatchEvent(new (P.Event||Event)("input",{bubbles:true}));
var sb=pDoc.querySelector("#send_but");if(sb)sb.click();
showToast(tip);return;
}
}
}catch(err){}
if(navigator.clipboard&&navigator.clipboard.writeText){
navigator.clipboard.writeText(text).then(function(){showToast("已复制指令到剪贴板，请直接粘贴发送");}).catch(function(){showToast("指令："+text);});
}else{showToast("指令："+text);}
}
root.querySelectorAll(".ik-cmd").forEach(function(btn){
btn.addEventListener("click",function(){runCmd(btn.getAttribute("data-cmd")||"");});
});
  }catch(e){
    console.warn('[ZZZ Native HUD Error]', e);
  }
}

function zzzHydrateOptionsCard(sr, rawOptions){
  try{
    const container = sr.getElementById('zzz-opt-container');
    const countEl = sr.getElementById('zzz-opt-count');
    const detailsEl = sr.getElementById('zzz-opt-details');
    const toggleEl = sr.getElementById('zzz-opt-toggle');
    if(!container) return;

    function cleanActionForInput(raw){
      return String(raw || '')
        .replace(/\s*[\(（][^()（）]*[\)）]\s*$/g, '')
        .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }
    function classifyTone(cat, hint, idx){
      const s = (cat + ' ' + hint);
      if(idx >= 8 || /移动|快进|转场|时间|休息|过夜|撤退/.test(s)) return 'tone-nav';
      if(/主导|侍奉|命门|隐奸|调教|高潮|冲刺|口交|深喉|破防|压迫|背德|情趣|挑逗|反攻|连携|内射/.test(s)) return 'tone-nsfw';
      return 'tone-sfw';
    }
    function parseLine(line, fallbackIdx){
      const trimmed = line.trim();
      const numMatch = trimmed.match(/^(\d+)[\.、\)]\s*(.*)$/);
      const idx = numMatch ? parseInt(numMatch[1], 10) : fallbackIdx;
      let rest = numMatch ? numMatch[2].trim() : trimmed;
      let cat = '', hint = '';
      const metaMatch = rest.match(/[\(（]([^()（）]+)[\)）]\s*$/);
      if(metaMatch){
        const metaInner = metaMatch[1].trim();
        const parts = metaInner.split(/[|｜]/);
        cat = (parts[0] || '').trim();
        hint = parts.slice(1).join(' / ').trim();
        rest = rest.slice(0, metaMatch.index).trim();
      }
      let emoji = '';
      const emojiMatch = rest.match(/^([\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}][\uFE0F\u200D\u{1F000}-\u{1FAFF}]*)\s*/u);
      if(emojiMatch){
        emoji = emojiMatch[1];
        rest = rest.slice(emojiMatch[0].length).trim();
      }
      return { idx, emoji, body: rest, cat, hint, actionText: cleanActionForInput(rest) };
    }
    function appendToSTInput(text){
      if(!text) return false;
      try{
        const input = D.querySelector('#send_textarea');
        if(input){
          const cur = input.value.trim();
          input.value = cur ? (cur + '\n' + text) : text;
          input.dispatchEvent(new (P.Event || Event)('input', { bubbles: true }));
          input.focus();
          return true;
        }
      }catch(err){ console.warn('[ZZZ Native Options Input Error]', err); }
      return false;
    }

    const lines = String(rawOptions || '')
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(l => l.length > 0 && !/^<\/?(?:zzz_)?(?:options|status)/i.test(l) && !/^\[(?:Location|Character|HDD_Monitor|Thoughts|Desire|Appearance|InterKnot)\|/i.test(l));

    container.innerHTML = '';
    if(countEl) countEl.textContent = '共 ' + lines.length + ' 项 · 点击填入输入框';

    lines.forEach((line, i) => {
      const item = parseLine(line, i + 1);
      const tone = classifyTone(item.cat, item.hint, item.idx);
      const btn = D.createElement('button');
      btn.type = 'button';
      btn.className = 'zzz-opt-btn ' + tone;
      btn.setAttribute('data-action', item.actionText);

      const mainRow = D.createElement('div');
      mainRow.className = 'zzz-opt-main';
      const idxSpan = D.createElement('span');
      idxSpan.className = 'zzz-opt-idx';
      idxSpan.textContent = String(item.idx).padStart(2, '0');
      mainRow.appendChild(idxSpan);

      if(item.emoji){
        const emoSpan = D.createElement('span');
        emoSpan.className = 'zzz-opt-emoji';
        emoSpan.textContent = item.emoji;
        mainRow.appendChild(emoSpan);
      }
      const bodySpan = D.createElement('span');
      bodySpan.className = 'zzz-opt-body';
      bodySpan.textContent = item.body || line;
      mainRow.appendChild(bodySpan);
      btn.appendChild(mainRow);

      if(item.cat || item.hint){
        const metaRow = D.createElement('div');
        metaRow.className = 'zzz-opt-meta';
        const tagsWrap = D.createElement('div');
        tagsWrap.className = 'zzz-opt-tags';
        if(item.cat){
          const catSpan = D.createElement('span');
          catSpan.className = 'zzz-opt-cat';
          catSpan.textContent = item.cat;
          tagsWrap.appendChild(catSpan);
        }
        if(item.hint){
          const hintSpan = D.createElement('span');
          hintSpan.className = 'zzz-opt-hint';
          hintSpan.textContent = item.hint;
          tagsWrap.appendChild(hintSpan);
        }
        metaRow.appendChild(tagsWrap);
        const copiedSpan = D.createElement('span');
        copiedSpan.className = 'zzz-opt-copied';
        copiedSpan.textContent = '✓ 已填入';
        metaRow.appendChild(copiedSpan);
        btn.appendChild(metaRow);
      }

      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        appendToSTInput(btn.getAttribute('data-action'));
        container.querySelectorAll('.zzz-opt-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
      container.appendChild(btn);
    });

    if(detailsEl && toggleEl){
      detailsEl.addEventListener('toggle', () => {
        toggleEl.textContent = detailsEl.open ? '收起 ▴' : '展开 ▾';
      });
    }
  }catch(e){
    console.warn('[ZZZ Native Options Error]', e);
  }
}

function zzzMountHudOnHost(host, rawStatus, modeSig){
  if(!host || !rawStatus) return;
  const sig = rawStatus + '||' + modeSig;
  if(host.__zzzHudSig === sig && host.shadowRoot && host.shadowRoot.childNodes.length > 0){
    return;
  }
  zzzRunHostCleanup(host);
  host.__zzzCleanups = [];
  host.__zzzHudSig = sig;
  host.style.cssText = 'display:block!important;width:100%!important;margin:10px 0 6px!important;padding:0!important;border:0!important;background:transparent!important;';
  const sr = host.shadowRoot || host.attachShadow({ mode: 'open' });
  sr.innerHTML = '<style>' + ZZZ_HUD_SHADOW_CSS + '</style>' + ZZZ_HUD_SHADOW_HTML;
  const root = sr.querySelector('.ik-app');
  if(root){
    zzzHydrateStatusCard(root, rawStatus, (fn) => {
      if(typeof fn === 'function') host.__zzzCleanups.push(fn);
    });
  }
  zzzActiveHudHosts.add(host);
}

function zzzMountOptionsOnHost(host, rawOptions){
  if(!host || !rawOptions) return;
  if(host.__zzzOptSig === rawOptions && host.shadowRoot && host.shadowRoot.childNodes.length > 0){
    return;
  }
  host.__zzzOptSig = rawOptions;
  host.style.cssText = 'display:block!important;width:100%!important;margin:8px 0 4px!important;padding:0!important;border:0!important;background:transparent!important;';
  const sr = host.shadowRoot || host.attachShadow({ mode: 'open' });
  sr.innerHTML = '<style>' + ZZZ_OPT_SHADOW_CSS + '</style>' + ZZZ_OPT_SHADOW_HTML;
  zzzHydrateOptionsCard(sr, rawOptions);
  zzzActiveHudHosts.add(host);
}


// ============================================================================
// P01 GREETING LAUNCHER ENGINE (v1.3 · 首页35页开场白一键秒切终端)
// ============================================================================
const ZZZ_LAUNCHER_CSS = ":host{\n  display:block!important;width:100%!important;margin:6px 0 10px!important;padding:0!important;\n  font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif!important;\n  color:#f4f4f6;text-align:left!important;box-sizing:border-box!important;\n}\n*{box-sizing:border-box;}\n.zgl-wrap{\n  background:linear-gradient(180deg,#14151a 0%,#0f1014 100%);\n  border:2px solid #2a2c35;border-radius:16px;overflow:hidden;\n  box-shadow:0 12px 32px rgba(0,0,0,0.55),inset 0 1px 0 rgba(255,255,255,0.06);\n}\n.zgl-hd{\n  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;\n  padding:13px 16px;\n  background:linear-gradient(90deg,rgba(216,250,0,0.14) 0%,rgba(0,229,255,0.07) 55%,rgba(236,72,153,0.1) 100%);\n  border-bottom:2px solid #262830;\n}\n.zgl-brand{display:flex;align-items:center;gap:10px;min-width:0;}\n.zgl-badge{\n  background:#d8fa00;color:#0e1014;font-size:10.5px;font-weight:900;letter-spacing:0.06em;\n  padding:3px 9px;border-radius:999px;flex-shrink:0;box-shadow:0 0 12px rgba(216,250,0,0.35);\n}\n.zgl-title{font-size:15px;font-weight:900;color:#fff;letter-spacing:0.02em;}\n.zgl-sub{font-size:11px;color:#a1a6b5;margin-top:2px;}\n.zgl-hd-acts{display:flex;align-items:center;gap:7px;flex-wrap:wrap;}\n.zgl-hbtn{\n  cursor:pointer;border:1.5px solid #353844;border-radius:999px;padding:6px 12px;\n  font-size:11.5px;font-weight:800;background:#1e2028;color:#f1f5f9;\n  transition:all 0.16s ease;display:inline-flex;align-items:center;gap:5px;\n}\n.zgl-hbtn:hover{border-color:#d8fa00;color:#d8fa00;transform:translateY(-1px);}\n.zgl-hbtn.volt{background:#d8fa00;color:#0e1014;border-color:#000;}\n.zgl-hbtn.volt:hover{filter:brightness(1.06);color:#0e1014;}\n.zgl-ctrl{\n  padding:10px 14px;background:#16171d;border-bottom:1px solid #23252e;\n  display:flex;flex-direction:column;gap:9px;\n}\n.zgl-tabs{display:flex;flex-wrap:wrap;gap:6px;}\n.zgl-tab{\n  cursor:pointer;border:1px solid #2e313d;border-radius:999px;padding:4px 11px;\n  font-size:11.5px;font-weight:700;background:#1d1f27;color:#b8becd;\n  transition:all 0.15s ease;\n}\n.zgl-tab:hover{border-color:rgba(216,250,0,0.5);color:#fff;}\n.zgl-tab.active{background:#d8fa00;color:#0e1014;border-color:#d8fa00;font-weight:900;}\n.zgl-tab.pink.active{background:#ec4899;color:#fff;border-color:#ec4899;}\n.zgl-tab.crimson.active{background:#ff2a7a;color:#fff;border-color:#ff2a7a;}\n.zgl-search-row{display:flex;align-items:center;gap:8px;}\n.zgl-search{\n  flex:1;min-width:0;background:#0e0f13;color:#f8fafc;border:1.5px solid #2c2f3b;\n  border-radius:10px;padding:7px 12px;font-size:12.5px;outline:none;\n}\n.zgl-search:focus{border-color:#d8fa00;box-shadow:0 0 0 2px rgba(216,250,0,0.15);}\n.zgl-stat{font-size:11px;color:#8f95a6;white-space:nowrap;}\n.zgl-body{padding:12px 14px 14px;max-height:540px;overflow-y:auto;}\n.zgl-body::-webkit-scrollbar{width:6px;}\n.zgl-body::-webkit-scrollbar-thumb{background:#343746;border-radius:999px;}\n.zgl-sec{margin-bottom:14px;}\n.zgl-sec:last-child{margin-bottom:0;}\n.zgl-sec-hd{\n  display:flex;align-items:center;justify-content:space-between;gap:8px;\n  margin-bottom:8px;padding-bottom:5px;border-bottom:1px dashed #2b2e3a;\n}\n.zgl-sec-title{font-size:12.5px;font-weight:900;color:#d8fa00;letter-spacing:0.02em;}\n.zgl-sec-title.pink{color:#f472b6;}\n.zgl-sec-title.crimson{color:#ff5492;}\n.zgl-sec-title.purple{color:#c084fc;}\n.zgl-sec-title.cyan{color:#22d3ee;}\n.zgl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}\n.zgl-card{\n  cursor:pointer;text-align:left;width:100%;font-family:inherit;\n  background:#1b1d24;border:1.5px solid #2b2e39;border-radius:11px;\n  padding:9px 11px;display:flex;flex-direction:column;gap:5px;\n  transition:transform 0.14s ease,border-color 0.15s ease,background 0.15s ease,box-shadow 0.15s ease;\n  color:#eef2f7;position:relative;\n}\n.zgl-card:hover{\n  transform:translateY(-1px);background:#222530;border-color:#d8fa00;\n  box-shadow:0 4px 16px rgba(216,250,0,0.14);\n}\n.zgl-card.tone-futa:hover{border-color:#ec4899;box-shadow:0 4px 16px rgba(236,72,153,0.18);}\n.zgl-card.tone-ntl:hover{border-color:#ff2a7a;box-shadow:0 4px 16px rgba(255,42,122,0.18);}\n.zgl-card.busy{opacity:0.65;pointer-events:none;}\n.zgl-thumb-wrap{position:relative;width:100%;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:#0d0e13;margin-bottom:4px;border:1px solid rgba(255,255,255,0.08);}.zgl-thumb{display:block;width:100%;height:100%;object-fit:cover;transition:transform 0.24s ease;}.zgl-card:hover .zgl-thumb{transform:scale(1.03);}.zgl-card-top{display:flex;align-items:center;justify-content:space-between;gap:6px;}\n.zgl-card-head{display:flex;align-items:center;gap:7px;min-width:0;}\n.zgl-pg{\n  font-size:10.5px;font-weight:900;padding:2px 7px;border-radius:6px;flex-shrink:0;\n  background:rgba(216,250,0,0.14);color:#d8fa00;border:1px solid rgba(216,250,0,0.35);\n}\n.zgl-card.tone-futa .zgl-pg{background:rgba(236,72,153,0.16);color:#f472b6;border-color:rgba(236,72,153,0.4);}\n.zgl-card.tone-ntl .zgl-pg{background:rgba(255,42,122,0.16);color:#ff669c;border-color:rgba(255,42,122,0.4);}\n.zgl-card.tone-sandbox .zgl-pg{background:rgba(0,229,255,0.14);color:#22d3ee;border-color:rgba(0,229,255,0.35);}\n.zgl-name{font-size:13px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.zgl-go{font-size:10.5px;font-weight:800;color:#d8fa00;opacity:0.75;flex-shrink:0;}\n.zgl-card:hover .zgl-go{opacity:1;}\n.zgl-desc{font-size:11.5px;color:#aeb5c5;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}\n.zgl-tags{display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin-top:1px;}\n.zgl-tag{\n  font-size:10px;font-weight:700;padding:1px 6px;border-radius:999px;\n  background:rgba(255,255,255,0.06);color:#cbd5e1;border:1px solid rgba(255,255,255,0.1);\n}\n.zgl-tag.mode{background:rgba(216,250,0,0.1);color:#d8fa00;border-color:rgba(216,250,0,0.28);}\n.zgl-tag.futa{background:rgba(236,72,153,0.14);color:#f9a8d4;border-color:rgba(236,72,153,0.35);}\n.zgl-tag.ntl{background:rgba(255,42,122,0.14);color:#fda4af;border-color:rgba(255,42,122,0.35);}\n.zgl-ft{\n  padding:8px 14px;background:#111217;border-top:1px solid #22242d;\n  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;\n  font-size:11px;color:#8f95a6;\n}\n.zgl-ft-btn{\n  cursor:pointer;background:transparent;border:1px solid #2f3240;color:#a5adbe;\n  border-radius:6px;padding:3px 8px;font-size:11px;\n}\n.zgl-ft-btn:hover{border-color:#d8fa00;color:#d8fa00;}\n.zgl-empty{text-align:center;padding:26px 10px;color:#8f95a6;font-size:12.5px;}\n@media (max-width:640px){\n  .zgl-grid{grid-template-columns:1fr;}\n  .zgl-hd{padding:11px 12px;}\n  .zgl-body{padding:10px 10px 12px;max-height:62vh;}\n}";

function zzzIsDirectoryGreeting(rawMes){
  const t = String(rawMes || '');
  return t.indexOf('三模式豪华开场白目录') !== -1 || (t.indexOf('本页（**第 1 页**）为纯目录导航页') !== -1 && t.indexOf('第 2 页') !== -1);
}

function zzzStripHtmlMd(s){
  return String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();
}

function zzzParseGreetingCatalog(rawMes){
  const lines = String(rawMes || '').split(/\r?\n/);
  const sections = [];
  let curSec = null;

  function classifyGroup(title){
    if(/1v1|单人/.test(title)) return { key: 'solo', label: '顶流 1v1', tone: 'normal', cls: '' };
    if(/阵营|王牌组合/.test(title)) return { key: 'faction', label: '阵营搭档', tone: 'normal', cls: '' };
    if(/扶她/.test(title)) return { key: 'futa', label: '扶她铃 NTL', tone: 'futa', cls: 'pink' };
    if(/NTL|背德/.test(title)) return { key: 'ntl', label: '他角 NTL', tone: 'ntl', cls: 'crimson' };
    if(/IF|浮空城|节庆/.test(title)) return { key: 'if', label: 'IF / 节庆', tone: 'if', cls: 'purple' };
    if(/沙盒|自定义/.test(title)) return { key: 'sandbox', label: '自由沙盒', tone: 'sandbox', cls: 'cyan' };
    return { key: 'other', label: '精选开场', tone: 'normal', cls: '' };
  }

  lines.forEach(line => {
    const trimmed = line.trim();
    if(/^###\s*▸/.test(trimmed)){
      const cleanH = zzzStripHtmlMd(trimmed.replace(/^###\s*▸\s*/, ''));
      const g = classifyGroup(cleanH);
      curSec = { title: cleanH, key: g.key, label: g.label, tone: g.tone, cls: g.cls, items: [] };
      sections.push(curSec);
      return;
    }
    const im = trimmed.match(/^-\s*\*\*第\s*(\d+)\s*页\*\*｜([\s\S]+)$/);
    if(im){
      const page = parseInt(im[1], 10);
      if(!Number.isFinite(page) || page < 2) return;
      const bodyClean = zzzStripHtmlMd(im[2]);
      let modeTag = '';
      const modeM = bodyClean.match(/\[([^\]]+)\]/);
      if(modeM) modeTag = modeM[1].trim();
      const noMode = bodyClean.replace(/\[[^\]]+\]/g, '').trim();

      let title = noMode;
      let desc = '';
      let faction = '';
      const parenIdx = noMode.indexOf('（');
      if(parenIdx > 0){
        title = noMode.slice(0, parenIdx).trim();
        let inner = noMode.slice(parenIdx + 1).replace(/）\s*$/, '').trim();
        const dotIdx = inner.indexOf(' · ');
        if(dotIdx > 0){
          faction = inner.slice(0, dotIdx).trim();
          desc = inner.slice(dotIdx + 3).trim();
        }else{
          desc = inner;
        }
      }
      if(!curSec){
        curSec = { title: '精选开场白', key: 'other', label: '全部', tone: 'normal', cls: '', items: [] };
        sections.push(curSec);
      }
      const itemTone = /扶她/.test(modeTag + title + faction) ? 'futa' : (/NTL|Root-0/.test(modeTag) ? 'ntl' : curSec.tone);
      curSec.items.push({
        page,
        swipeIdx: page - 1,
        title,
        faction,
        desc,
        modeTag,
        groupKey: curSec.key,
        tone: itemTone,
        searchBlob: (page + ' ' + title + ' ' + faction + ' ' + desc + ' ' + modeTag + ' ' + curSec.title).toLowerCase()
      });
    }
  });
  return sections.filter(s => s.items.length > 0);
}


// ======================== [v1.4 CLOUD HOT-UPDATE ENGINE] ========================
const ZZZ_HOT_APP_VERSION = '1.4.3.3';
const ZZZ_HOT_DEFAULT_BASE = 'https://zzz-core.pages.dev';
const ZZZ_HOT_CFG_KEY = 'zzz_hotupdate_cfg_v1';
const ZZZ_HOT_POST_RELOAD_KEY = 'zzz_hot_post_reload_v1';
const ZZZ_HOT_IDB_NAME = 'zzz_hotupdate_v1';
const ZZZ_HOT_IDB_STORE = 'bundles';

const zzzHotRuntime = (function(){
  try{
    const ext = (P && P.__ZZZ_HOT_CTX__) || (window && window.__ZZZ_HOT_CTX__) || null;
    if(ext && typeof ext === 'object'){
      return {
        source: ext.runtimeSource || 'builtin',
        version: ext.runtimeVersion || ZZZ_HOT_APP_VERSION,
        builtinVersion: ext.builtinVersion || ZZZ_HOT_APP_VERSION,
        defaultBase: ext.defaultBaseUrl || ZZZ_HOT_DEFAULT_BASE,
        cachedAppVersion: ext.cachedAppVersion || ''
      };
    }
  }catch(e){}
  return {
    source: 'builtin',
    version: ZZZ_HOT_APP_VERSION,
    builtinVersion: ZZZ_HOT_APP_VERSION,
    defaultBase: ZZZ_HOT_DEFAULT_BASE,
    cachedAppVersion: ''
  };
})();

function zzzHotNormBase(u){
  let s = String(u || '').trim();
  if(!s) s = zzzHotRuntime.defaultBase || ZZZ_HOT_DEFAULT_BASE;
  return s.replace(/\/+$/, '');
}

const ZZZ_OFFICIAL_REGEX_IDS = new Set([
  'zzz-regex-trim-old-status-00',
  'zzz-regex-strip-interknot-wi-05',
  'zzz-regex-clean-dup-01',
  'zzz-regex-fix-status-tag-01b',
  'zzz-regex-render-ui-02',
  'zzz-regex-options-ui-03',
  'zzz-regex-options-trim-04',
  '531372a7-e617-4d17-8322-df50bb951a67'
]);

function zzzHotLoadCfg(){
  const def = {
    mode: 'auto', // 'auto' | 'manual' | 'offline'
    baseUrl: zzzHotNormBase(zzzHotRuntime.defaultBase),
    lastWbVersion: '',
    lastGreetingsVersion: '',
    lastRegexVersion: ''
  };
  try{
    const raw = (P.localStorage || localStorage).getItem(ZZZ_HOT_CFG_KEY);
    if(raw){
      const obj = JSON.parse(raw);
      if(obj && typeof obj === 'object'){
        if(obj.mode === 'auto' || obj.mode === 'manual' || obj.mode === 'offline') def.mode = obj.mode;
        if(typeof obj.baseUrl === 'string' && obj.baseUrl.trim()) def.baseUrl = zzzHotNormBase(obj.baseUrl);
        if(typeof obj.lastWbVersion === 'string') def.lastWbVersion = obj.lastWbVersion;
        if(typeof obj.lastGreetingsVersion === 'string') def.lastGreetingsVersion = obj.lastGreetingsVersion;
        if(typeof obj.lastRegexVersion === 'string') def.lastRegexVersion = obj.lastRegexVersion;
      }
    }
  }catch(e){}
  return def;
}

function zzzHotSaveCfg(cfg){
  try{
    (P.localStorage || localStorage).setItem(ZZZ_HOT_CFG_KEY, JSON.stringify(cfg));
  }catch(e){}
}

let zzzHotCfg = zzzHotLoadCfg();
const zzzHotState = {
  checking: false,
  downloading: false,
  syncingWb: false,
  syncingRegex: false,
  upgrading: false,
  upgradeStep: '',
  lastUpgradeSummary: '',
  advancedOpen: false,
  lastCheckAt: '',
  lastError: '',
  manifest: null,
  greetings: [],
  greetingsVersion: '',
  cachedAppVersion: zzzHotRuntime.cachedAppVersion || '',
  cachedAppSha: '',
  hasAppUpdate: false,
  hasWbUpdate: false,
  hasRegexUpdate: false,
  lastWbSyncSummary: '',
  lastRegexSyncSummary: '',
  regexListOpen: false,
  regexPendingReload: false,
  regexBusyId: '',
  cloudRegexItems: [],
  cloudRegexVersion: '',
  cloudRegexDeprecatedIds: []
};

function zzzHotHasAnyUpdate(){
  return !!(zzzHotState.hasAppUpdate || zzzHotState.hasWbUpdate || zzzHotState.hasRegexUpdate);
}

function zzzHotOpenIdb(){
  return new Promise((resolve, reject) => {
    try{
      const idb = P.indexedDB || window.indexedDB;
      if(!idb) return reject(new Error('IndexedDB 不可用'));
      const req = idb.open(ZZZ_HOT_IDB_NAME, 1);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if(!db.objectStoreNames.contains(ZZZ_HOT_IDB_STORE)){
          db.createObjectStore(ZZZ_HOT_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('打开热更缓存失败'));
    }catch(e){ reject(e); }
  });
}

async function zzzHotIdbGet(key){
  try{
    const db = await zzzHotOpenIdb();
    return await new Promise((resolve) => {
      const tx = db.transaction(ZZZ_HOT_IDB_STORE, 'readonly');
      const req = tx.objectStore(ZZZ_HOT_IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result === undefined ? null : req.result);
      req.onerror = () => resolve(null);
    });
  }catch(e){ return null; }
}

async function zzzHotIdbSet(key, val){
  try{
    const db = await zzzHotOpenIdb();
    return await new Promise((resolve) => {
      const tx = db.transaction(ZZZ_HOT_IDB_STORE, 'readwrite');
      tx.objectStore(ZZZ_HOT_IDB_STORE).put(val, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }catch(e){ return false; }
}

async function zzzHotIdbDel(key){
  try{
    const db = await zzzHotOpenIdb();
    return await new Promise((resolve) => {
      const tx = db.transaction(ZZZ_HOT_IDB_STORE, 'readwrite');
      tx.objectStore(ZZZ_HOT_IDB_STORE).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }catch(e){ return false; }
}

function zzzHotCompareSemver(a, b){
  const pa = String(a || '0').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
  const pb = String(b || '0').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);
  for(let i = 0; i < len; i++){
    const da = pa[i] || 0, db = pb[i] || 0;
    if(da !== db) return da > db ? 1 : -1;
  }
  return 0;
}

async function zzzHotSha256Hex(text){
  try{
    const cry = (P && P.crypto) || window.crypto;
    if(!cry || !cry.subtle || typeof TextEncoder === 'undefined') return null;
    const buf = new TextEncoder().encode(String(text || ''));
    const hash = await cry.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  }catch(e){ return null; }
}

async function zzzHotFetchText(url, timeoutMs){
  const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  const tid = ctrl ? setTimeout(() => { try{ ctrl.abort(); }catch(e){} }, timeoutMs || 5000) : null;
  try{
    const fetchFn = (P && typeof P.fetch === 'function') ? P.fetch.bind(P) : fetch;
    const sep = url.indexOf('?') >= 0 ? '&' : '?';
    const res = await fetchFn(url + sep + '_t=' + Date.now(), {
      method: 'GET',
      cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    return await res.text();
  }finally{
    if(tid) clearTimeout(tid);
  }
}

async function zzzHotFetchJson(url, timeoutMs){
  const txt = await zzzHotFetchText(url, timeoutMs || 5000);
  return JSON.parse(txt);
}

function zzzHotJoinUrl(base, rel){
  const r = String(rel || '').trim();
  if(/^https?:\/\//i.test(r)) return r;
  return zzzHotNormBase(base) + '/' + r.replace(/^\/+/, '');
}

async function zzzHotDownloadAndCacheApp(manifest, silent, opts){
  const o = opts || {};
  if(!manifest || !manifest.appUrl) return { ok: false, error: '清单缺少 appUrl' };
  if(zzzHotState.downloading) return { ok: false, error: '正在下载中' };
  zzzHotState.downloading = true;
  try{
    const url = zzzHotJoinUrl(zzzHotCfg.baseUrl, manifest.appUrl);
    const code = await zzzHotFetchText(url, 12000);
    if(!code || code.length < 5000 || code.indexOf('ZZZ_HOT_APP_VERSION') === -1){
      throw new Error('下载内容异常或未通过完整性特征校验');
    }
    if(manifest.appSha256){
      const actual = await zzzHotSha256Hex(code);
      if(actual && actual.toLowerCase() !== String(manifest.appSha256).toLowerCase()){
        throw new Error('SHA-256 校验不匹配（已自动拒绝执行）');
      }
    }
    // Syntax pre-check without executing
    try{ new Function(code); }catch(synErr){
      throw new Error('云端脚本语法预检未通过: ' + synErr.message);
    }
    const bundle = {
      version: String(manifest.appVersion || ZZZ_HOT_APP_VERSION),
      sha256: String(manifest.appSha256 || ''),
      manualForce: !!o.manualForce,
      baseUrl: zzzHotCfg.baseUrl,
      savedAt: new Date().toLocaleString(),
      code: code
    };
    const saved = await zzzHotIdbSet('cloud_app_bundle', bundle);
    if(!saved) throw new Error('写入本地 IndexedDB 缓存失败');
    zzzHotState.cachedAppVersion = bundle.version;
    zzzHotState.cachedAppSha = bundle.sha256;
    zzzHotState.hasAppUpdate = zzzHotCompareSemver(bundle.version, zzzHotRuntime.version) > 0;
    if(!silent){
      showToast(`✅ 云端前端 v${bundle.version} 已校验并缓存！刷新页面即可生效`);
    }
    return { ok: true, version: bundle.version, sha256: bundle.sha256 };
  }catch(e){
    zzzHotState.lastError = String(e && e.message ? e.message : e);
    if(!silent) showToast('前端热更下载失败：' + zzzHotState.lastError);
    return { ok: false, error: zzzHotState.lastError };
  }finally{
    zzzHotState.downloading = false;
    try{ renderBody(); }catch(e){}
  }
}

async function zzzHotRefreshGreetings(manifest, silent){
  if(!manifest || !manifest.greetingsUrl) return { ok: false };
  try{
    const url = zzzHotJoinUrl(zzzHotCfg.baseUrl, manifest.greetingsUrl);
    const data = await zzzHotFetchJson(url, 7000);
    const items = (data && Array.isArray(data.items)) ? data.items : [];
    const ver = String((data && data.version) || manifest.greetingsVersion || ZZZ_HOT_APP_VERSION);
    zzzHotState.greetings = items;
    zzzHotState.greetingsVersion = ver;
    zzzHotCfg.lastGreetingsVersion = ver;
    zzzHotSaveCfg(zzzHotCfg);
    await zzzHotIdbSet('cloud_greetings_cache', { version: ver, items: items, savedAt: Date.now() });
    try{ scheduleHudSync(30); }catch(e){}
    if(!silent && items.length) showToast(`☁️ 已同步 ${items.length} 篇云端开场白 (v${ver})`);
    return { ok: true, count: items.length, version: ver };
  }catch(e){
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
}

async function zzzHotCheckUpdates(manual){
  if(zzzHotCfg.mode === 'offline' && !manual){
    return { ok: false, offline: true };
  }
  if(zzzHotState.checking) return { ok: false, busy: true };
  zzzHotState.checking = true;
  zzzHotState.lastError = '';
  try{
    const base = zzzHotNormBase(zzzHotCfg.baseUrl);
    const manifest = await zzzHotFetchJson(base + '/version.json', manual ? 6500 : 4000);
    if(!manifest || typeof manifest !== 'object' || !manifest.appVersion){
      throw new Error('version.json 格式无效');
    }
    zzzHotState.manifest = manifest;
    zzzHotState.lastCheckAt = new Date().toLocaleTimeString();

    const remoteAppVer = String(manifest.appVersion || '0');
    const bestLocalVer = zzzHotCompareSemver(zzzHotState.cachedAppVersion || '0', zzzHotRuntime.version) > 0
      ? zzzHotState.cachedAppVersion : zzzHotRuntime.version;
    zzzHotState.hasAppUpdate = zzzHotCompareSemver(remoteAppVer, zzzHotRuntime.version) > 0;

    const remoteWbVer = String(manifest.worldbookVersion || '0');
    const localWbBase = zzzHotCfg.lastWbVersion || zzzHotRuntime.builtinVersion || '0';
    zzzHotState.hasWbUpdate = !!(remoteWbVer && zzzHotCompareSemver(remoteWbVer, localWbBase) > 0);

    const remoteRegexVer = String(manifest.regexVersion || '');
    const localRegexBase = zzzHotCfg.lastRegexVersion || zzzHotRuntime.builtinVersion || '0';
    zzzHotState.hasRegexUpdate = !!(remoteRegexVer && zzzHotCompareSemver(remoteRegexVer, localRegexBase) > 0);
    if(manifest.regexUrl && (manual || !zzzHotState.cloudRegexItems.length || remoteRegexVer !== zzzHotState.cloudRegexVersion)){
      try{ await zzzHotFetchCloudRegex(manifest, false); }catch(e){}
    }

    // Sync cloud greetings whenever version changed or cache empty
    const remoteGVer = String(manifest.greetingsVersion || '');
    if(manifest.greetingsUrl && (manual || !zzzHotState.greetings.length || remoteGVer !== zzzHotState.greetingsVersion)){
      await zzzHotRefreshGreetings(manifest, !manual);
    }

    // In auto mode, silently prefetch & verify newer app.js into IndexedDB for next load
    if(zzzHotCfg.mode === 'auto' && zzzHotCompareSemver(remoteAppVer, bestLocalVer) > 0){
      const dl = await zzzHotDownloadAndCacheApp(manifest, true);
      if(dl && dl.ok){
        showToast(`✨ 云端前端 v${dl.version} 已自动校验缓存，刷新页面即可升级`);
      }
    }else if(manual){
      const msg = zzzHotState.hasAppUpdate
        ? `发现前端新版 v${remoteAppVer}（当前 v${zzzHotRuntime.version}），可点击更新`
        : `已是最新前端 v${zzzHotRuntime.version} · 云端开场白 ${zzzHotState.greetings.length} 篇已就绪`;
      showToast(msg);
    }
    return { ok: true, manifest };
  }catch(e){
    zzzHotState.lastError = String(e && e.message ? e.message : e);
    if(manual) showToast('检查云端更新失败（已保持本地离线运行）：' + zzzHotState.lastError);
    return { ok: false, error: zzzHotState.lastError };
  }finally{
    zzzHotState.checking = false;
    try{ renderBody(); }catch(e){}
  }
}

async function zzzHotClearCloudAppCache(){
  await zzzHotIdbDel('cloud_app_bundle');
  zzzHotState.cachedAppVersion = '';
  zzzHotState.hasAppUpdate = !!(zzzHotState.manifest && zzzHotCompareSemver(zzzHotState.manifest.appVersion, zzzHotRuntime.builtinVersion) > 0);
  showToast('已清空云端前端缓存，刷新页面后将回退至卡内内置版 v' + zzzHotRuntime.builtinVersion);
  try{ renderBody(); }catch(e){}
}

function zzzHotGetPrimaryWorldbookNames(){
  const names = [];
  const push = (n) => { if(n && typeof n === 'string' && names.indexOf(n) === -1) names.push(n); };
  try{
    if(typeof TH.getCharWorldbookNames === 'function'){
      const cw = TH.getCharWorldbookNames('current');
      if(cw){
        push(cw.primary);
        if(Array.isArray(cw.additional)) cw.additional.forEach(push);
      }
    }
  }catch(e){}
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    const ch = ctx && ctx.characters && ctx.characterId !== undefined ? ctx.characters[ctx.characterId] : null;
    if(ch && ch.data && ch.data.extensions && ch.data.extensions.world) push(ch.data.extensions.world);
    if(ch && ch.data && ch.data.character_book && ch.data.character_book.name) push(ch.data.character_book.name);
  }catch(e){}
  return names;
}

function zzzNormKeysToStrings(arr){
  if(!Array.isArray(arr)) return [];
  return arr.map(k => (Object.prototype.toString.call(k) === '[object RegExp]' ? k.toString() : String(k == null ? '' : k)));
}

function zzzMatchCloudToLocalEntry(ce, byName, byUid){
  const cName = String(ce.comment || ce.name || '').trim();
  if(cName && byName.has(cName)) return byName.get(cName);
  const cUid = ce.id != null ? Number(ce.id) : (ce.uid != null ? Number(ce.uid) : NaN);
  if(Number.isFinite(cUid) && byUid.has(cUid)){
    const cand = byUid.get(cUid);
    const lName = String((cand && (cand.comment || cand.name)) || '').trim();
    // Safe fallback if user slightly edited entry title (e.g. removed "默认关闭·") while keeping same UID & prefix
    if(!cName || !lName || lName.slice(0, 5) === cName.slice(0, 5)){
      return cand;
    }
  }
  return null;
}

async function zzzHotSyncWorldbook(opts){
  const o = opts || {};
  if(zzzHotState.syncingWb) return { ok: false, busy: true };
  zzzHotState.syncingWb = true;
  try{
    // Always fetch fresh version.json unless caller already passed a freshly fetched manifest
    let manifest = o.manifest || null;
    if(!manifest){
      const chk = await zzzHotCheckUpdates(false);
      manifest = (chk && chk.ok && chk.manifest) ? chk.manifest : zzzHotState.manifest;
    }
    if(!manifest || !manifest.worldbookUrl) throw new Error('云端清单未提供 worldbookUrl');
    const wbNames = zzzHotGetPrimaryWorldbookNames();
    if(!wbNames.length) throw new Error('未找到当前角色卡绑定的世界书');

    const cloudWb = await zzzHotFetchJson(zzzHotJoinUrl(zzzHotCfg.baseUrl, manifest.worldbookUrl), 15000);
    const cloudEntries = (cloudWb && Array.isArray(cloudWb.entries)) ? cloudWb.entries : [];
    if(!cloudEntries.length) throw new Error('云端世界书数据为空');

    const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
    const nativeLoad = (ctx && typeof ctx.loadWorldInfo === 'function') ? ctx.loadWorldInfo.bind(ctx)
      : (typeof P.loadWorldInfo === 'function' ? P.loadWorldInfo.bind(P) : null);
    const nativeSave = (ctx && typeof ctx.saveWorldInfo === 'function') ? ctx.saveWorldInfo.bind(ctx)
      : (typeof P.saveWorldInfo === 'function' ? P.saveWorldInfo.bind(P) : null);

    let targetWb = null;
    let channelUsed = '';
    let updated = 0, added = 0, unchanged = 0;
    const sampleChecks = [];

    // Channel 1: Native SillyTavern loadWorldInfo + saveWorldInfo (writes raw ST JSON directly to disk & refreshes UI cache)
    if(nativeLoad && nativeSave){
      let rawBook = null;
      for(const nm of wbNames){
        try{
          const b = await nativeLoad(nm);
          if(b && b.entries && typeof b.entries === 'object'){
            targetWb = nm;
            rawBook = b;
            break;
          }
        }catch(e){}
      }
      if(targetWb && rawBook){
        const entriesMap = rawBook.entries;
        const byName = new Map();
        const byUid = new Map();
        let maxUid = 0;
        Object.keys(entriesMap).forEach(k => {
          const e = entriesMap[k];
          if(!e || typeof e !== 'object') return;
          const nm = String(e.comment || e.name || '').trim();
          if(nm && !byName.has(nm)) byName.set(nm, e);
          const u = Number(e.uid != null ? e.uid : k);
          if(Number.isFinite(u)){
            if(!byUid.has(u)) byUid.set(u, e);
            if(u > maxUid) maxUid = u;
          }
        });

        cloudEntries.forEach(ce => {
          const cName = String(ce.comment || ce.name || '').trim();
          if(!cName) return;
          const exist = zzzMatchCloudToLocalEntry(ce, byName, byUid);
          if(exist){
            let dirty = false;
            const ext = ce.extensions || {};
            if(typeof ce.content === 'string' && exist.content !== ce.content){
              exist.content = ce.content;
              dirty = true;
              if(sampleChecks.length < 3) sampleChecks.push({ uid: exist.uid, name: cName, expected: ce.content });
            }
            if(Array.isArray(ce.keys)){
              const curKeyArr = Array.isArray(exist.key) ? exist.key : (Array.isArray(exist.keys) ? exist.keys : null);
              if(curKeyArr && JSON.stringify(zzzNormKeysToStrings(curKeyArr)) !== JSON.stringify(zzzNormKeysToStrings(ce.keys))){
                if(Array.isArray(exist.key)) exist.key = ce.keys.slice();
                else exist.keys = ce.keys.slice();
                dirty = true;
              }
            }
            // Restore & enforce recursion guards and scan settings so green-light entries never cascade-trigger the entire lorebook
            if(ext.exclude_recursion === true && !exist.excludeRecursion){
              exist.excludeRecursion = true;
              dirty = true;
            }
            if(ext.prevent_recursion === true && !exist.preventRecursion){
              exist.preventRecursion = true;
              dirty = true;
            }
            if(typeof ext.delay_until_recursion === 'boolean' && exist.delayUntilRecursion !== ext.delay_until_recursion){
              exist.delayUntilRecursion = ext.delay_until_recursion;
              dirty = true;
            }
            if(ext.scan_depth != null && exist.scanDepth !== ext.scan_depth){
              exist.scanDepth = ext.scan_depth;
              dirty = true;
            }
            if(typeof ext.ignore_budget === 'boolean' && exist.ignoreBudget !== ext.ignore_budget){
              exist.ignoreBudget = ext.ignore_budget;
              dirty = true;
            }
            if(dirty) updated++; else unchanged++;
          }else{
            maxUid += 1;
            const ext = ce.extensions || {};
            const posNum = Number.isFinite(Number(ext.position)) ? Number(ext.position) : (ce.position === 'before_char' ? 0 : 1);
            entriesMap[String(maxUid)] = {
              uid: maxUid,
              key: Array.isArray(ce.keys) ? ce.keys.slice() : [],
              keysecondary: Array.isArray(ce.secondary_keys) ? ce.secondary_keys.slice() : [],
              comment: cName,
              content: ce.content || '',
              constant: !!ce.constant,
              vectorized: false,
              selective: ce.selective !== false,
              selectiveLogic: Number.isFinite(Number(ext.selectiveLogic)) ? Number(ext.selectiveLogic) : 0,
              addMemo: true,
              order: Number.isFinite(Number(ce.insertion_order)) ? Number(ce.insertion_order) : 100,
              position: posNum,
              disable: !ce.enabled,
              excludeRecursion: ext.exclude_recursion !== false,
              preventRecursion: ext.prevent_recursion !== false,
              delayUntilRecursion: !!ext.delay_until_recursion,
              ignoreBudget: !!ext.ignore_budget,
              probability: Number.isFinite(Number(ext.probability)) ? Number(ext.probability) : 100,
              useProbability: ext.useProbability !== false,
              depth: Number.isFinite(Number(ext.depth)) ? Number(ext.depth) : 4,
              group: String(ext.group || ''),
              groupOverride: !!ext.group_override,
              groupWeight: Number.isFinite(Number(ext.group_weight)) ? Number(ext.group_weight) : 100,
              scanDepth: ext.scan_depth != null ? ext.scan_depth : null,
              caseSensitive: ext.case_sensitive != null ? ext.case_sensitive : null,
              matchWholeWords: ext.match_whole_words != null ? ext.match_whole_words : null,
              useGroupScoring: ext.use_group_scoring != null ? ext.use_group_scoring : null,
              automationId: String(ext.automation_id || ''),
              role: Number.isFinite(Number(ext.role)) ? Number(ext.role) : 0,
              sticky: Number.isFinite(Number(ext.sticky)) ? Number(ext.sticky) : 0,
              cooldown: Number.isFinite(Number(ext.cooldown)) ? Number(ext.cooldown) : 0,
              delay: Number.isFinite(Number(ext.delay)) ? Number(ext.delay) : 0
            };
            if(sampleChecks.length < 3) sampleChecks.push({ uid: maxUid, name: cName, expected: ce.content || '' });
            added++;
          }
        });

        if(updated > 0 || added > 0){
          await nativeSave(targetWb, rawBook, true);
          // Post-write readback verification
          const verifyBook = await nativeLoad(targetWb);
          if(verifyBook && verifyBook.entries && sampleChecks.length){
            const okVerify = sampleChecks.every(sc => {
              const ve = verifyBook.entries[String(sc.uid)] || Object.values(verifyBook.entries).find(x => x && String(x.comment || x.name || '').trim() === sc.name);
              return !!(ve && ve.content === sc.expected);
            });
            if(!okVerify) throw new Error('ST原生保存后回读校验未通过');
          }
        }
        channelUsed = 'ST原生落盘';
      }
    }

    // Channel 2: TavernHelper replaceWorldbook / updateWorldbookWith fallback
    if(!channelUsed){
      if(typeof TH.getWorldbook !== 'function' || (typeof TH.replaceWorldbook !== 'function' && typeof TH.updateWorldbookWith !== 'function')){
        throw new Error('当前环境既无 ST 原生 saveWorldInfo 也无酒馆助手世界书写入接口');
      }
      let existingList = null;
      for(const nm of wbNames){
        try{
          const l = await TH.getWorldbook(nm);
          if(Array.isArray(l)){ targetWb = nm; existingList = l; break; }
        }catch(e){}
      }
      if(!targetWb || !Array.isArray(existingList)) throw new Error('读取绑定世界书失败：' + wbNames.join(', '));

      const applyPatch = (entries) => {
        const byName = new Map();
        const byUid = new Map();
        let maxUid = 0;
        const sample = entries[0] || null;
        const isNestedSchema = !!(sample && (sample.strategy || (sample.position && typeof sample.position === 'object')));
        entries.forEach(e => {
          const key = String(e.name || e.comment || '').trim();
          if(key && !byName.has(key)) byName.set(key, e);
          const u = Number(e.uid != null ? e.uid : (e.id != null ? e.id : NaN));
          if(Number.isFinite(u)){
            if(!byUid.has(u)) byUid.set(u, e);
            if(u > maxUid) maxUid = u;
          }
        });

        cloudEntries.forEach(ce => {
          const cName = String(ce.comment || ce.name || '').trim();
          if(!cName) return;
          const exist = zzzMatchCloudToLocalEntry(ce, byName, byUid);
          if(exist){
            let dirty = false;
            const ext = ce.extensions || {};
            if(typeof ce.content === 'string' && exist.content !== ce.content){
              exist.content = ce.content;
              dirty = true;
              if(sampleChecks.length < 3) sampleChecks.push({ uid: exist.uid, name: cName, expected: ce.content });
            }
            if(Array.isArray(ce.keys)){
              if(isNestedSchema && exist.strategy && Array.isArray(exist.strategy.keys)){
                if(JSON.stringify(zzzNormKeysToStrings(exist.strategy.keys)) !== JSON.stringify(zzzNormKeysToStrings(ce.keys))){
                  exist.strategy.keys = ce.keys.slice();
                  dirty = true;
                }
              }else if(Array.isArray(exist.keys)){
                if(JSON.stringify(zzzNormKeysToStrings(exist.keys)) !== JSON.stringify(zzzNormKeysToStrings(ce.keys))){
                  exist.keys = ce.keys.slice();
                  dirty = true;
                }
              }
            }
            // Enforce recursion protection on Channel 2 (both TH nested schema and flat schema)
            if(isNestedSchema){
              if(!exist.recursion || typeof exist.recursion !== 'object') exist.recursion = {};
              if(ext.exclude_recursion === true && !exist.recursion.prevent_incoming){
                exist.recursion.prevent_incoming = true;
                dirty = true;
              }
              if(ext.prevent_recursion === true && !exist.recursion.prevent_outgoing){
                exist.recursion.prevent_outgoing = true;
                dirty = true;
              }
              if(ext.scan_depth != null && exist.strategy && exist.strategy.scan_depth !== ext.scan_depth){
                exist.strategy.scan_depth = ext.scan_depth;
                dirty = true;
              }
            }else{
              if(!exist.extensions || typeof exist.extensions !== 'object') exist.extensions = {};
              if(ext.exclude_recursion === true && !exist.extensions.exclude_recursion){
                exist.extensions.exclude_recursion = true;
                dirty = true;
              }
              if(ext.prevent_recursion === true && !exist.extensions.prevent_recursion){
                exist.extensions.prevent_recursion = true;
                dirty = true;
              }
              if(ce.use_regex === true && !exist.use_regex){
                exist.use_regex = true;
                dirty = true;
              }
              if(ext.scan_depth != null && exist.extensions.scan_depth !== ext.scan_depth){
                exist.extensions.scan_depth = ext.scan_depth;
                dirty = true;
              }
            }
            if(dirty) updated++; else unchanged++;
          }else{
            maxUid += 1;
            const ext = ce.extensions || {};
            if(isNestedSchema){
              const posTypeMap = { 0:'before_character_definition', 1:'after_character_definition', 2:'before_author_note', 3:'after_author_note', 4:'at_depth' };
              const roleMap = { 0:'system', 1:'user', 2:'assistant' };
              const newObj = sample ? JSON.parse(JSON.stringify(sample)) : {};
              newObj.uid = maxUid;
              newObj.name = cName;
              newObj.enabled = !!ce.enabled;
              newObj.content = ce.content || '';
              newObj.strategy = Object.assign({}, newObj.strategy || {}, {
                type: ce.constant ? 'constant' : 'selective',
                keys: Array.isArray(ce.keys) ? ce.keys.slice() : [],
                keys_secondary: Object.assign({}, (newObj.strategy && newObj.strategy.keys_secondary) || {}, {
                  keys: Array.isArray(ce.secondary_keys) ? ce.secondary_keys.slice() : []
                }),
                scan_depth: ext.scan_depth != null ? ext.scan_depth : (newObj.strategy ? newObj.strategy.scan_depth : 'same_as_global')
              });
              newObj.recursion = Object.assign({}, newObj.recursion || {}, {
                prevent_incoming: ext.exclude_recursion !== false,
                prevent_outgoing: ext.prevent_recursion !== false,
                delay_until: ext.delay_until_recursion ? 1 : null
              });
              newObj.position = Object.assign({}, newObj.position || {}, {
                type: posTypeMap[ext.position] || 'at_depth',
                role: roleMap[ext.role] || 'system',
                depth: Number.isFinite(Number(ext.depth)) ? Number(ext.depth) : 4,
                order: Number.isFinite(Number(ce.insertion_order)) ? Number(ce.insertion_order) : 100
              });
              entries.push(newObj);
            }else{
              entries.push({
                uid: maxUid,
                id: maxUid,
                comment: cName,
                name: cName,
                keys: Array.isArray(ce.keys) ? ce.keys.slice() : [],
                secondary_keys: Array.isArray(ce.secondary_keys) ? ce.secondary_keys.slice() : [],
                content: ce.content || '',
                enabled: !!ce.enabled,
                constant: !!ce.constant,
                selective: ce.selective !== false,
                use_regex: ce.use_regex !== false,
                insertion_order: Number.isFinite(Number(ce.insertion_order)) ? Number(ce.insertion_order) : 100,
                position: ce.position || 'before_char',
                extensions: ext
              });
            }
            if(sampleChecks.length < 3) sampleChecks.push({ uid: maxUid, name: cName, expected: ce.content || '' });
            added++;
          }
        });
        return entries;
      };

      if(typeof TH.replaceWorldbook === 'function'){
        const nextList = applyPatch(existingList);
        if(updated > 0 || added > 0) await TH.replaceWorldbook(targetWb, nextList, { render: 'immediate' });
        channelUsed = 'TH替换落盘';
      }else{
        await TH.updateWorldbookWith(targetWb, applyPatch, { render: 'immediate' });
        channelUsed = 'TH增量落盘';
      }
      if((updated > 0 || added > 0) && sampleChecks.length){
        const after = await TH.getWorldbook(targetWb);
        if(Array.isArray(after)){
          const okVerify = sampleChecks.every(sc => {
            const ve = after.find(x => x && (Number(x.uid) === Number(sc.uid) || String(x.name || x.comment || '').trim() === sc.name));
            return !!(ve && ve.content === sc.expected);
          });
          if(!okVerify) throw new Error('酒馆助手写入后回读校验未通过，请尝试刷新页面或手动导入新版世界书');
        }
      }
    }

    const wbVer = String(cloudWb.version || manifest.worldbookVersion || ZZZ_HOT_APP_VERSION);
    zzzHotCfg.lastWbVersion = wbVer;
    zzzHotSaveCfg(zzzHotCfg);
    zzzHotState.hasWbUpdate = false;
    zzzHotState.lastWbSyncSummary = `已同步《${targetWb}》至 v${wbVer}（${channelUsed}·已核验）：新增 ${added} 条、更新 ${updated} 条、未变动 ${unchanged} 条（已完整保留个人开关与自建词条）`;
    if(!o.silent) showToast(zzzHotState.lastWbSyncSummary);
    return { ok: true, targetWb, channelUsed, added, updated, unchanged, version: wbVer };
  }catch(e){
    const err = String(e && e.message ? e.message : e);
    zzzHotState.lastError = err;
    if(!o.silent) showToast('世界书同步失败：' + err);
    return { ok: false, error: err };
  }finally{
    zzzHotState.syncingWb = false;
    try{ renderBody(); }catch(e){}
  }
}

// ======================== [v1.4.0 CHARACTER-SCOPED REGEX HOT-SYNC & QUICK MANAGER] ========================
function zzzThSourceToPlacement(src){
  if(!src || typeof src !== 'object') return [2];
  const out = [];
  if(src.user_input) out.push(1);
  if(src.ai_output) out.push(2);
  if(src.slash_command) out.push(3);
  if(src.world_info) out.push(5);
  if(src.reasoning) out.push(6);
  return out.length ? out : [2];
}

function zzzNormRegexItem(raw){
  const r = raw && typeof raw === 'object' ? raw : {};
  const minRaw = r.minDepth !== undefined ? r.minDepth : r.min_depth;
  const maxRaw = r.maxDepth !== undefined ? r.maxDepth : r.max_depth;
  const minNum = (minRaw === null || minRaw === undefined || minRaw === '') ? null : (Number.isFinite(Number(minRaw)) ? Number(minRaw) : null);
  const maxNum = (maxRaw === null || maxRaw === undefined || maxRaw === '') ? null : (Number.isFinite(Number(maxRaw)) ? Number(maxRaw) : null);
  const subRaw = r.substituteRegex !== undefined ? r.substituteRegex : r.substitute_regex;
  return {
    id: String(r.id || '').trim(),
    scriptName: String(r.scriptName != null ? r.scriptName : (r.script_name != null ? r.script_name : '')).trim(),
    findRegex: String(r.findRegex != null ? r.findRegex : (r.find_regex != null ? r.find_regex : '')),
    replaceString: String(r.replaceString != null ? r.replaceString : (r.replace_string != null ? r.replace_string : '')),
    trimStrings: Array.isArray(r.trimStrings) ? r.trimStrings.map(String) : (Array.isArray(r.trim_strings) ? r.trim_strings.map(String) : []),
    placement: Array.isArray(r.placement) ? r.placement.map(Number).filter(Number.isFinite) : zzzThSourceToPlacement(r.source),
    disabled: r.disabled !== undefined ? !!r.disabled : (r.enabled !== undefined ? !r.enabled : false),
    markdownOnly: r.markdownOnly !== undefined ? !!r.markdownOnly : !!(r.destination && r.destination.display),
    promptOnly: r.promptOnly !== undefined ? !!r.promptOnly : !!(r.destination && r.destination.prompt),
    runOnEdit: r.runOnEdit !== undefined ? !!r.runOnEdit : !!r.run_on_edit,
    substituteRegex: Number.isFinite(Number(subRaw)) ? Number(subRaw) : 0,
    minDepth: minNum,
    maxDepth: maxNum
  };
}

function zzzRegexBodyEquals(localRaw, cloudRaw){
  const a = zzzNormRegexItem(localRaw);
  const b = zzzNormRegexItem(cloudRaw);
  return a.scriptName === b.scriptName
    && a.findRegex === b.findRegex
    && a.replaceString === b.replaceString
    && JSON.stringify(a.trimStrings) === JSON.stringify(b.trimStrings)
    && JSON.stringify(a.placement) === JSON.stringify(b.placement)
    && a.markdownOnly === b.markdownOnly
    && a.promptOnly === b.promptOnly
    && a.runOnEdit === b.runOnEdit
    && a.substituteRegex === b.substituteRegex
    && a.minDepth === b.minDepth
    && a.maxDepth === b.maxDepth;
}

function zzzApplyCloudBodyKeepSwitch(localObj, cloudRaw, resetSwitch){
  const c = zzzNormRegexItem(cloudRaw);
  const next = Object.assign({}, localObj || {});
  next.id = c.id || next.id;
  next.scriptName = c.scriptName;
  next.findRegex = c.findRegex;
  next.replaceString = c.replaceString;
  next.trimStrings = c.trimStrings.slice();
  next.placement = c.placement.slice();
  next.markdownOnly = c.markdownOnly;
  next.promptOnly = c.promptOnly;
  next.runOnEdit = c.runOnEdit;
  next.substituteRegex = c.substituteRegex;
  next.minDepth = c.minDepth;
  next.maxDepth = c.maxDepth;
  if(resetSwitch){
    next.disabled = !!c.disabled;
  }else{
    next.disabled = localObj && localObj.disabled !== undefined ? !!localObj.disabled : !!c.disabled;
  }
  return next;
}

function zzzNativeToThRegex(nativeRaw, prevThObj){
  const n = zzzNormRegexItem(nativeRaw);
  const pl = Array.isArray(n.placement) ? n.placement : [2];
  const base = (prevThObj && typeof prevThObj === 'object') ? Object.assign({}, prevThObj) : {};
  base.id = n.id;
  base.script_name = n.scriptName;
  base.enabled = !n.disabled;
  base.find_regex = n.findRegex;
  base.replace_string = n.replaceString;
  base.trim_strings = n.trimStrings.slice();
  base.source = {
    user_input: pl.indexOf(1) !== -1,
    ai_output: pl.indexOf(2) !== -1,
    slash_command: pl.indexOf(3) !== -1,
    world_info: pl.indexOf(5) !== -1,
    reasoning: pl.indexOf(6) !== -1
  };
  base.destination = {
    display: !!n.markdownOnly,
    prompt: !!n.promptOnly
  };
  base.run_on_edit = !!n.runOnEdit;
  base.min_depth = n.minDepth;
  base.max_depth = n.maxDepth;
  if(base.substitute_regex !== undefined || n.substituteRegex){
    base.substitute_regex = n.substituteRegex;
  }
  return base;
}

function zzzIsOfficialRegex(item){
  if(!item || typeof item !== 'object') return false;
  const id = String(item.id || '').trim();
  const nm = String(item.scriptName || item.script_name || '').trim();
  if(id && ZZZ_OFFICIAL_REGEX_IDS.has(id)) return true;
  if(id && zzzHotState.cloudRegexItems.some(c => c && String(c.id || '').trim() === id)) return true;
  if(id && id.indexOf('zzz-regex-') === 0) return true;
  if(nm && /^绝区零(?:UI)?_/.test(nm)) return true;
  return false;
}

function zzzHotGetNativeCharCtx(){
  try{
    const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
    if(!ctx || ctx.characterId === undefined || ctx.characterId === null) return null;
    const ch = Array.isArray(ctx.characters) ? ctx.characters[ctx.characterId] : null;
    if(!ch) return null;
    return { ctx, charId: ctx.characterId, ch };
  }catch(e){ return null; }
}

function zzzHotProbeThRegex(){
  if(!TH || typeof TH.getTavernRegexes !== 'function') return null;
  const opts = [{ type: 'character', name: 'current' }, { scope: 'character' }];
  for(const opt of opts){
    try{
      const arr = TH.getTavernRegexes(opt);
      if(Array.isArray(arr)) return { opt, rawList: arr };
    }catch(e){}
  }
  return null;
}

function zzzHotReadCharRegexes(){
  const nCtx = zzzHotGetNativeCharCtx();
  if(nCtx){
    const raw = (nCtx.ch.data && nCtx.ch.data.extensions && Array.isArray(nCtx.ch.data.extensions.regex_scripts))
      ? nCtx.ch.data.extensions.regex_scripts
      : [];
    const list = raw.map(x => JSON.parse(JSON.stringify(x)));
    return { ok: true, channel: 'native', nativeCtx: nCtx, list, rawList: raw };
  }
  const thProbe = zzzHotProbeThRegex();
  if(thProbe){
    const list = thProbe.rawList.map(zzzNormRegexItem);
    return { ok: true, channel: 'th', thOpt: thProbe.opt, list, rawList: thProbe.rawList };
  }
  return { ok: false, error: '未检测到当前角色卡上下文（请确认已进入单人角色卡对话）', list: [] };
}

async function zzzHotWriteCharRegexes(readInfo, nextNativeList, sampleChecks){
  const checks = Array.isArray(sampleChecks) ? sampleChecks : [];
  // Channel 1: Native SillyTavern writeExtensionField (exact ST character card schema)
  const nCtx = (readInfo && readInfo.nativeCtx) || zzzHotGetNativeCharCtx();
  if(nCtx && typeof nCtx.ctx.writeExtensionField === 'function'){
    const cleanList = nextNativeList.map(x => JSON.parse(JSON.stringify(x)));
    await nCtx.ctx.writeExtensionField(nCtx.charId, 'regex_scripts', cleanList);
    const verifyCh = nCtx.ctx.characters && nCtx.ctx.characters[nCtx.charId];
    const after = (verifyCh && verifyCh.data && verifyCh.data.extensions && Array.isArray(verifyCh.data.extensions.regex_scripts))
      ? verifyCh.data.extensions.regex_scripts : null;
    if(!Array.isArray(after)) throw new Error('ST原生写入角色正则后未能回读到 regex_scripts');
    if(checks.length){
      const okVerify = checks.every(sc => {
        const ve = after.find(x => x && ((sc.id && String(x.id || '') === sc.id) || (sc.scriptName && String(x.scriptName || '') === sc.scriptName)));
        if(!ve) return false;
        if(sc.findRegex !== undefined && String(ve.findRegex || '') !== sc.findRegex) return false;
        if(sc.replaceString !== undefined && String(ve.replaceString || '') !== sc.replaceString) return false;
        if(sc.checkDisabled && !!ve.disabled !== !!sc.disabled) return false;
        return true;
      });
      if(!okVerify) throw new Error('ST原生保存角色正则后回读校验未通过');
    }
    return { ok: true, channelUsed: 'ST原生落盘' };
  }

  // Channel 2: TavernHelper fallback (character scope only)
  const thProbe = (readInfo && readInfo.thOpt) ? { opt: readInfo.thOpt, rawList: readInfo.rawList || [] } : zzzHotProbeThRegex();
  if(thProbe && (typeof TH.replaceTavernRegexes === 'function' || typeof TH.updateTavernRegexesWith === 'function')){
    const prevById = new Map();
    (thProbe.rawList || []).forEach(r => { if(r && r.id) prevById.set(String(r.id), r); });
    const mapped = nextNativeList.map(nr => zzzNativeToThRegex(nr, prevById.get(String(nr.id || ''))));
    if(typeof TH.replaceTavernRegexes === 'function'){
      await TH.replaceTavernRegexes(mapped, thProbe.opt);
    }else{
      await TH.updateTavernRegexesWith(() => mapped, thProbe.opt);
    }
    const afterRaw = TH.getTavernRegexes(thProbe.opt);
    if(Array.isArray(afterRaw) && checks.length){
      const afterNorm = afterRaw.map(zzzNormRegexItem);
      const okVerify = checks.every(sc => {
        const ve = afterNorm.find(x => x && ((sc.id && x.id === sc.id) || (sc.scriptName && x.scriptName === sc.scriptName)));
        if(!ve) return false;
        if(sc.findRegex !== undefined && ve.findRegex !== sc.findRegex) return false;
        if(sc.replaceString !== undefined && ve.replaceString !== sc.replaceString) return false;
        if(sc.checkDisabled && !!ve.disabled !== !!sc.disabled) return false;
        return true;
      });
      if(!okVerify) throw new Error('酒馆助手保存角色正则后回读校验未通过');
    }
    return { ok: true, channelUsed: 'TH角色作用域落盘' };
  }

  throw new Error('当前环境既无 ST 原生 writeExtensionField 也无酒馆助手角色正则写入接口');
}

async function zzzHotReloadChatForRegex(silent){
  try{
    const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
    if(ctx && typeof ctx.reloadCurrentChat === 'function'){
      await ctx.reloadCurrentChat();
      zzzHotState.regexPendingReload = false;
      try{ scheduleHudSync(120); }catch(e){}
      if(!silent) showToast('✅ 已重载当前聊天，最新角色正则已即时生效');
      try{ renderBody(); }catch(e){}
      return true;
    }
  }catch(e){
    console.warn('[ZZZ Regex] reloadCurrentChat error:', e);
  }
  if(!silent) showToast('角色正则已保存落盘，请手动刷新页面或切一下对话使其重绘');
  return false;
}

async function zzzHotFetchCloudRegex(manifest, forceError){
  if(!manifest || !manifest.regexUrl){
    if(forceError) throw new Error('云端清单未提供 regexUrl');
    return null;
  }
  const url = zzzHotJoinUrl(zzzHotCfg.baseUrl, manifest.regexUrl);
  const data = await zzzHotFetchJson(url, 10000);
  const items = (data && Array.isArray(data.items)) ? data.items.map(zzzNormRegexItem) : [];
  if(!items.length){
    if(forceError) throw new Error('云端角色正则数据为空');
    return null;
  }
  const ver = String((data && data.version) || manifest.regexVersion || ZZZ_HOT_APP_VERSION);
  const depIds = (data && Array.isArray(data.deprecatedIds)) ? data.deprecatedIds.map(String) : [];
  zzzHotState.cloudRegexItems = items;
  zzzHotState.cloudRegexVersion = ver;
  zzzHotState.cloudRegexDeprecatedIds = depIds;
  await zzzHotIdbSet('cloud_regex_cache', { version: ver, items, deprecatedIds: depIds, savedAt: Date.now() });
  return { version: ver, items, deprecatedIds: depIds };
}

async function zzzHotSyncRegex(opts){
  const o = opts || {};
  if(zzzHotState.syncingRegex) return { ok: false, busy: true };
  zzzHotState.syncingRegex = true;
  try{
    let manifest = o.manifest || null;
    if(!manifest){
      const chk = await zzzHotCheckUpdates(false);
      manifest = (chk && chk.ok && chk.manifest) ? chk.manifest : zzzHotState.manifest;
    }
    if(!manifest || !manifest.regexUrl) throw new Error('云端清单暂未提供 regexUrl');

    const cloudReg = await zzzHotFetchCloudRegex(manifest, true);
    const cloudItems = cloudReg.items;
    const depSet = new Set(cloudReg.deprecatedIds || []);

    const readInfo = zzzHotReadCharRegexes();
    if(!readInfo.ok) throw new Error(readInfo.error || '读取当前角色正则失败');

    const nextList = readInfo.list.map(x => Object.assign({}, x));
    let updated = 0, added = 0, unchanged = 0, removed = 0;
    const sampleChecks = [];

    // Safe removal ONLY for explicitly deprecated official IDs
    if(depSet.size){
      for(let i = nextList.length - 1; i >= 0; i--){
        const id = String((nextList[i] && nextList[i].id) || '').trim();
        if(id && depSet.has(id)){
          nextList.splice(i, 1);
          removed++;
        }
      }
    }

    cloudItems.forEach(ci => {
      const cId = String(ci.id || '').trim();
      const cName = String(ci.scriptName || '').trim();
      if(!cId && !cName) return;
      let idx = -1;
      if(cId) idx = nextList.findIndex(x => x && String(x.id || '').trim() === cId);
      if(idx === -1 && cName) idx = nextList.findIndex(x => x && String(x.scriptName || x.script_name || '').trim() === cName);

      if(idx >= 0){
        const exist = nextList[idx];
        if(!zzzRegexBodyEquals(exist, ci)){
          nextList[idx] = zzzApplyCloudBodyKeepSwitch(exist, ci, false);
          updated++;
          if(sampleChecks.length < 4){
            sampleChecks.push({ id: nextList[idx].id, scriptName: nextList[idx].scriptName, findRegex: nextList[idx].findRegex, replaceString: nextList[idx].replaceString });
          }
        }else{
          unchanged++;
        }
      }else{
        const created = zzzApplyCloudBodyKeepSwitch(null, ci, true);
        nextList.push(created);
        added++;
        if(sampleChecks.length < 4){
          sampleChecks.push({ id: created.id, scriptName: created.scriptName, findRegex: created.findRegex, replaceString: created.replaceString });
        }
      }
    });

    let channelUsed = readInfo.channel === 'native' ? 'ST原生核验' : 'TH核验';
    if(updated > 0 || added > 0 || removed > 0){
      const wRes = await zzzHotWriteCharRegexes(readInfo, nextList, sampleChecks);
      channelUsed = wRes.channelUsed;
    }

    const regVer = cloudReg.version;
    zzzHotCfg.lastRegexVersion = regVer;
    zzzHotSaveCfg(zzzHotCfg);
    zzzHotState.hasRegexUpdate = false;
    zzzHotState.lastRegexSyncSummary = `已同步卡内角色正则至 v${regVer}（${channelUsed}·已核验）：新增 ${added} 条、更新 ${updated} 条${removed ? ('、清理废弃 ' + removed + ' 条') : ''}、未变动 ${unchanged} 条（已保留个人启停开关与自建正则）`;
    if(!o.silent) showToast(zzzHotState.lastRegexSyncSummary);

    if(!o.skipReload && (updated > 0 || added > 0 || removed > 0)){
      const reloaded = await zzzHotReloadChatForRegex(true);
      if(!reloaded) zzzHotState.regexPendingReload = true;
    }
    return { ok: true, channelUsed, added, updated, unchanged, removed, version: regVer };
  }catch(e){
    const err = String(e && e.message ? e.message : e);
    zzzHotState.lastError = err;
    if(!o.silent) showToast('角色正则同步失败：' + err);
    return { ok: false, error: err };
  }finally{
    zzzHotState.syncingRegex = false;
    try{ renderBody(); }catch(e){}
  }
}

async function zzzHotToggleCharRegex(targetId){
  if(!targetId || zzzHotState.regexBusyId) return;
  zzzHotState.regexBusyId = targetId;
  try{
    const readInfo = zzzHotReadCharRegexes();
    if(!readInfo.ok) throw new Error(readInfo.error || '无法读取当前角色正则');
    const nextList = readInfo.list.map(x => Object.assign({}, x));
    const idx = nextList.findIndex(x => x && String(x.id || '').trim() === targetId);
    if(idx === -1) throw new Error('当前角色卡未找到该条正则');
    const curDisabled = !!nextList[idx].disabled;
    nextList[idx].disabled = !curDisabled;
    const nm = String(nextList[idx].scriptName || targetId);
    await zzzHotWriteCharRegexes(readInfo, nextList, [{
      id: targetId,
      scriptName: nm,
      checkDisabled: true,
      disabled: nextList[idx].disabled
    }]);
    zzzHotState.regexPendingReload = true;
    showToast(`${nextList[idx].disabled ? '⏸ 已禁用' : '✅ 已启用'}【${nm}】（已落盘，点「🔄 应用到当前聊天」即时重绘）`);
  }catch(e){
    showToast('切换角色正则失败：' + String(e && e.message ? e.message : e));
  }finally{
    zzzHotState.regexBusyId = '';
    try{ renderBody(); }catch(e){}
  }
}

async function zzzHotResetOneRegex(targetId){
  if(!targetId || zzzHotState.regexBusyId) return;
  zzzHotState.regexBusyId = targetId;
  try{
    let cloudItem = zzzHotState.cloudRegexItems.find(c => c && String(c.id || '').trim() === targetId);
    if(!cloudItem){
      if(zzzHotCfg.mode === 'offline'){
        throw new Error('纯离线模式且本地无云端正则缓存，请先切回联网模式或同步一次');
      }
      const chk = await zzzHotCheckUpdates(false);
      const manifest = (chk && chk.ok && chk.manifest) ? chk.manifest : zzzHotState.manifest;
      await zzzHotFetchCloudRegex(manifest, true);
      cloudItem = zzzHotState.cloudRegexItems.find(c => c && String(c.id || '').trim() === targetId);
    }
    if(!cloudItem) throw new Error('云端官方正则清单中未找到该条目');

    const readInfo = zzzHotReadCharRegexes();
    if(!readInfo.ok) throw new Error(readInfo.error || '无法读取当前角色正则');
    const nextList = readInfo.list.map(x => Object.assign({}, x));
    const idx = nextList.findIndex(x => x && String(x.id || '').trim() === targetId);
    const restored = zzzApplyCloudBodyKeepSwitch(idx >= 0 ? nextList[idx] : null, cloudItem, true);
    let actionTxt = '已恢复云端默认';
    if(idx >= 0){
      nextList[idx] = restored;
    }else{
      nextList.push(restored);
      actionTxt = '已从云端补齐安装';
    }
    await zzzHotWriteCharRegexes(readInfo, nextList, [{
      id: restored.id,
      scriptName: restored.scriptName,
      findRegex: restored.findRegex,
      replaceString: restored.replaceString,
      checkDisabled: true,
      disabled: restored.disabled
    }]);
    zzzHotState.regexPendingReload = true;
    showToast(`↺ 【${restored.scriptName}】${actionTxt}（已落盘，点「🔄 应用到当前聊天」即时生效）`);
  }catch(e){
    showToast('恢复/补齐角色正则失败：' + String(e && e.message ? e.message : e));
  }finally{
    zzzHotState.regexBusyId = '';
    try{ renderBody(); }catch(e){}
  }
}

function zzzBuildRegexManagerHtml(){
  const readInfo = zzzHotReadCharRegexes();
  if(!readInfo.ok){
    return `<div style="margin-top:8px;font-size:11px;color:#94a3b8;padding:7px 10px;background:rgba(10,11,16,0.55);border:1px dashed rgba(255,255,255,0.12);border-radius:10px;">🧩 卡内角色正则管理：${esc(readInfo.error || '当前未挂载单人角色卡')}</div>`;
  }
  const localNorm = readInfo.list.map(zzzNormRegexItem);
  const localOfficial = [];
  let customCount = 0;
  localNorm.forEach(item => {
    if(zzzIsOfficialRegex(item)) localOfficial.push(item);
    else customCount++;
  });
  const localById = new Map();
  localOfficial.forEach(x => { if(x.id) localById.set(x.id, x); });
  const missingOfficial = zzzHotState.cloudRegexItems.filter(c => c && c.id && !localById.has(c.id));
  const enabledCount = localOfficial.filter(x => !x.disabled).length;
  const totalOfficial = localOfficial.length + missingOfficial.length;

  const formatBadges = (r) => {
    const tags = [];
    if(r.markdownOnly && !r.promptOnly) tags.push('<span style="background:rgba(0,229,255,0.15);color:#67e8f9;padding:1px 5px;border-radius:4px;font-size:9.5px;">仅界面</span>');
    else if(r.promptOnly && !r.markdownOnly) tags.push('<span style="background:rgba(216,250,0,0.16);color:#d8fa00;padding:1px 5px;border-radius:4px;font-size:9.5px;">仅发AI省Token</span>');
    else if(r.markdownOnly && r.promptOnly) tags.push('<span style="background:rgba(168,85,247,0.2);color:#d8b4fe;padding:1px 5px;border-radius:4px;font-size:9.5px;">界面+AI</span>');
    if(r.minDepth != null || r.maxDepth != null){
      const dTxt = (r.minDepth != null && r.maxDepth != null) ? ('深度 ' + r.minDepth + '~' + r.maxDepth)
        : (r.minDepth != null ? ('深度 ≥' + r.minDepth) : ('深度 ≤' + r.maxDepth));
      tags.push('<span style="background:rgba(255,255,255,0.08);color:#cbd5e1;padding:1px 5px;border-radius:4px;font-size:9.5px;">' + dTxt + '</span>');
    }
    return tags.join(' ');
  };

  let inner = '';
  if(zzzHotState.regexListOpen){
    const rows = localOfficial.map(r => {
      const busy = zzzHotState.regexBusyId === r.id;
      const on = !r.disabled;
      const cloudMatch = zzzHotState.cloudRegexItems.find(c => c && c.id === r.id);
      const hasDiff = !!(cloudMatch && !zzzRegexBodyEquals(r, cloudMatch));
      return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;background:rgba(255,255,255,0.03);border:1px solid ${hasDiff ? 'rgba(250,204,21,0.45)' : 'rgba(255,255,255,0.07)'};border-radius:8px;">
        <div style="min-width:0;flex:1;">
          <div style="font-size:11.5px;font-weight:800;color:${on ? '#f4f4f6' : '#8e8e9a'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(r.scriptName)}">${esc(r.scriptName || r.id)}</div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px;">${formatBadges(r)}${hasDiff ? '<span style="background:rgba(250,204,21,0.18);color:#fde047;padding:1px 5px;border-radius:4px;font-size:9.5px;font-weight:800;">与云端有差异</span>' : ''}</div>
        </div>
        <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
          <button type="button" class="zfbtn" data-reg-tog="${esc(r.id)}" ${busy ? 'disabled' : ''} style="padding:3px 8px;font-size:10.5px;font-weight:900;background:${on ? 'rgba(74,222,128,0.2)' : 'rgba(148,163,184,0.14)'};color:${on ? '#4ade80' : '#94a3b8'};border:1px solid ${on ? 'rgba(74,222,128,0.45)' : 'rgba(148,163,184,0.28)'};">${busy ? '⏳' : (on ? '✅ 已启用' : '⏸ 已禁用')}</button>
          <button type="button" class="zfbtn" data-reg-rst="${esc(r.id)}" ${busy ? 'disabled' : ''} title="将此条正则恢复为云端官方默认规则" style="padding:3px 7px;font-size:10.5px;color:#e2e8f0;">↺ 默认</button>
        </div>
      </div>`;
    }).concat(missingOfficial.map(c => {
      const busy = zzzHotState.regexBusyId === c.id;
      return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;background:rgba(168,85,247,0.08);border:1px dashed rgba(168,85,247,0.45);border-radius:8px;">
        <div style="min-width:0;flex:1;">
          <div style="font-size:11.5px;font-weight:800;color:#e9d5ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.scriptName || c.id)}</div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px;"><span style="background:rgba(168,85,247,0.25);color:#f3e8ff;padding:1px 5px;border-radius:4px;font-size:9.5px;font-weight:800;">卡内缺失</span>${formatBadges(c)}</div>
        </div>
        <button type="button" class="zfbtn" data-reg-rst="${esc(c.id)}" ${busy ? 'disabled' : ''} style="padding:3px 9px;font-size:10.5px;font-weight:900;background:#a855f7;color:#fff;flex-shrink:0;">${busy ? '⏳' : '➕ 补齐'}</button>
      </div>`;
    })).join('');

    inner = `<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;padding:8px;background:rgba(10,11,16,0.72);border:1px solid rgba(168,85,247,0.28);border-radius:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:2px;">
        <span style="font-size:10.5px;color:#cbd5e1;">仅管理本角色卡内官方正则（不动全局/预设正则）；开关即时落盘</span>
        <button type="button" class="zfbtn" id="zzz-hot-regex-reload" style="padding:3px 9px;font-size:10.5px;font-weight:900;${zzzHotState.regexPendingReload ? 'background:#d8fa00;color:#000;' : 'color:#00e5ff;'}">🔄 应用到当前聊天${zzzHotState.regexPendingReload ? ' *' : ''}</button>
      </div>
      ${rows || '<div style="font-size:11px;color:#94a3b8;padding:4px 2px;">当前角色卡内暂无官方正则，点击上方「🧩 安全增量同步角色正则」即可补齐。</div>'}
      ${customCount > 0 ? `<div style="font-size:10.5px;color:#94a3b8;margin-top:2px;">🔒 已自动跳过 ${customCount} 条你自建的角色正则（受保护，热更与快捷开关均不会改动）</div>` : ''}
    </div>`;
  }

  return `<div style="margin-top:8px;">
    <button type="button" class="zfbtn" id="zzz-hot-regex-toggle-panel" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:rgba(168,85,247,0.12);border:1px solid rgba(168,85,247,0.35);border-radius:10px;color:#e9d5ff;font-size:11.5px;font-weight:800;">
      <span>🧩 卡内角色正则快捷管理（官方 ${enabledCount}/${totalOfficial} 已启用${customCount ? (' · 自建 ' + customCount + ' 条受保护') : ''}${zzzHotState.regexPendingReload ? ' · 待重载生效' : ''}）</span>
      <span>${zzzHotState.regexListOpen ? '收起 ▴' : '展开 ▾'}</span>
    </button>
    ${inner}
  </div>`;
}
// ======================== [/v1.4.0 CHARACTER-SCOPED REGEX HOT-SYNC & QUICK MANAGER] ========================

async function zzzSwitchToCloudGreeting(cloudItem){
  if(!cloudItem || typeof cloudItem.content !== 'string' || !cloudItem.content.trim()) return false;
  const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
  const chatArr = (ctx && Array.isArray(ctx.chat)) ? ctx.chat : (Array.isArray(P.chat) ? P.chat : null);
  if(chatArr && chatArr.length > 1){
    showToast('当前对话已开始，请先新建聊天再切换云端开场白');
    return false;
  }
  const msg0 = chatArr && chatArr[0] ? chatArr[0] : null;
  const canon = zzzGetCanonicalGreetings();
  if(!msg0){
    showToast('未检测到开局楼层 #0');
    return false;
  }
  // Always keep canonical greetings intact at indices 0..canon.length-1 so P01 directory stays safe!
  if(canon && canon.length > 0){
    if(!Array.isArray(msg0.swipes) || msg0.swipes.length < canon.length || !zzzIsDirectoryGreeting(msg0.swipes[0])){
      msg0.swipes = canon.slice();
    }
  }else if(!Array.isArray(msg0.swipes)){
    msg0.swipes = [msg0.mes || ''];
  }

  let targetIdx = msg0.swipes.indexOf(cloudItem.content);
  if(targetIdx < 0){
    targetIdx = msg0.swipes.length;
    msg0.swipes.push(cloudItem.content);
    if(Array.isArray(msg0.swipe_info)){
      while(msg0.swipe_info.length <= targetIdx) msg0.swipe_info.push({});
    }
  }
  msg0.swipe_id = targetIdx;
  msg0.mes = cloudItem.content;

  let ok = false;
  try{
    if(ctx && typeof ctx.updateMessageBlock === 'function'){
      ctx.updateMessageBlock(0, msg0);
      ok = true;
    }else if(typeof P.updateMessageBlock === 'function'){
      P.updateMessageBlock(0, msg0);
      ok = true;
    }
  }catch(e){ console.warn('[ZZZ CloudGreeting updateMessageBlock]', e); }
  if(!ok && typeof TH.setChatMessages === 'function'){
    try{
      await TH.setChatMessages([{ message_id: 0, swipe_id: targetIdx, message: cloudItem.content }], { refresh: 'affected' });
      ok = true;
    }catch(e){ console.warn('[ZZZ CloudGreeting setChatMessages]', e); }
  }
  try{
    const cntEl = D.querySelector('#chat .mes[mesid="0"] .swipes-counter');
    if(cntEl) cntEl.textContent = (targetIdx + 1) + '/' + msg0.swipes.length;
    if(ctx && typeof ctx.saveChat === 'function') await ctx.saveChat();
    else if(typeof P.saveChat === 'function') await P.saveChat();
    if(ctx && ctx.eventSource && ctx.eventTypes && ctx.eventTypes.MESSAGE_SWIPED){
      ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SWIPED, 0);
    }
  }catch(e){}

  showToast(`☁️ 已加载云端开场白 · ${cloudItem.title}`);
  if(state){ state.agents = {}; state.openingSig = ''; }
  try{ parseAllMessages(); }catch(e){}
  setTimeout(() => {
    try{ parseAllMessages(); }catch(e){}
    try{ scheduleHudSync(50); }catch(e){}
  }, 90);
  return true;
}

async function zzzHotUpgradeAll(userTriggered){
  if(zzzHotState.upgrading) return { ok: false, busy: true };
  zzzHotState.upgrading = true;
  zzzHotState.lastError = '';
  const setStep = (txt) => {
    zzzHotState.upgradeStep = txt;
    try{ renderBody(); }catch(e){}
  };
  try{
    setStep('1/4 正在获取云端最新版本清单...');
    const base = zzzHotNormBase(zzzHotCfg.baseUrl);
    const manifest = await zzzHotFetchJson(base + '/version.json', 8000);
    if(!manifest || typeof manifest !== 'object' || !manifest.appVersion){
      throw new Error('云端 version.json 格式无效');
    }
    zzzHotState.manifest = manifest;
    zzzHotState.lastCheckAt = new Date().toLocaleTimeString();

    const remoteAppVer = String(manifest.appVersion || zzzHotRuntime.version);
    const parts = [];

    // Step 2: Sync cloud greetings
    setStep('2/4 正在同步云端开场白与世界书...');
    if(manifest.greetingsUrl){
      const gRes = await zzzHotRefreshGreetings(manifest, true);
      if(gRes && gRes.ok) parts.push(`开场白 ${gRes.count} 篇(v${gRes.version})`);
    }

    // Step 3: Sync worldbook (preserve user switches & custom entries)
    let wbRes = null;
    if(manifest.worldbookUrl){
      wbRes = await zzzHotSyncWorldbook({ silent: true, manifest });
      if(wbRes && wbRes.ok){
        const chg = (wbRes.added || 0) + (wbRes.updated || 0);
        parts.push(chg > 0 ? `世界书更新 ${chg} 条(v${wbRes.version})` : `世界书已最新(v${wbRes.version})`);
      }else if(wbRes && wbRes.error){
        parts.push('世界书跳过(' + wbRes.error + ')');
      }
    }

    // Step 4: Sync character-scoped regex (skip intermediate reload)
    setStep('3/4 正在同步卡内角色正则...');
    let regRes = null;
    if(manifest.regexUrl){
      regRes = await zzzHotSyncRegex({ silent: true, skipReload: true, manifest });
      if(regRes && regRes.ok){
        const rChg = (regRes.added || 0) + (regRes.updated || 0) + (regRes.removed || 0);
        parts.push(rChg > 0 ? `正则更新 ${rChg} 条(v${regRes.version})` : `正则已最新(v${regRes.version})`);
      }else if(regRes && regRes.error){
        parts.push('正则跳过(' + regRes.error + ')');
      }
    }

    // Step 5: Upgrade frontend app bundle if newer version (or forced same-version SHA update)
    const appCmp = zzzHotCompareSemver(remoteAppVer, zzzHotRuntime.version);
    const builtinCmp = zzzHotCompareSemver(remoteAppVer, zzzHotRuntime.builtinVersion);
    const needAppUpgrade = (appCmp > 0) || (
      !!userTriggered && appCmp === 0 && builtinCmp >= 0 && manifest.appSha256
      && zzzHotState.cachedAppSha && zzzHotState.cachedAppSha.toLowerCase() !== String(manifest.appSha256).toLowerCase()
    );

    let willReload = false;
    if(needAppUpgrade && manifest.appUrl){
      setStep(`4/4 正在下载并校验前端 v${remoteAppVer}...`);
      const dlRes = await zzzHotDownloadAndCacheApp(manifest, true, { manualForce: true });
      if(!dlRes || !dlRes.ok){
        throw new Error('前端下载校验失败：' + ((dlRes && dlRes.error) || '未知错误'));
      }
      parts.unshift(`前端已升级至 v${dlRes.version}`);
      // Save one-shot relay flag so the newly booted frontend runs a final silent worldbook/regex verification after reload
      try{
        const ss = P.sessionStorage || window.sessionStorage;
        if(ss){
          ss.setItem(ZZZ_HOT_POST_RELOAD_KEY, JSON.stringify({
            targetAppVer: dlRes.version,
            ts: Date.now(),
            summary: parts.join(' · ')
          }));
        }
      }catch(e){}

      const isBusy = (typeof vnIsTavernBusy === 'function') ? vnIsTavernBusy() : false;
      zzzHotState.lastUpgradeSummary = `✨ 已就绪：${parts.join(' · ')}` + (isBusy ? '（当前正在生成回复，完成后刷新页面生效）' : '（即将自动刷新页面生效）');
      if(isBusy){
        showToast(`✨ 已升级至 v${dlRes.version}，待本轮生成结束后刷新页面即可生效`);
      }else{
        willReload = true;
        showToast(`🚀 已升级至 v${dlRes.version}，即将自动刷新页面生效...`);
        setTimeout(() => {
          try{ (P.location || window.location).reload(); }catch(e){}
        }, 900);
      }
      return { ok: true, reloaded: willReload, version: dlRes.version, parts };
    }

    // Frontend already up to date: apply regex reload if regex changed
    zzzHotState.hasAppUpdate = false;
    const regChanged = !!(regRes && regRes.ok && ((regRes.added || 0) + (regRes.updated || 0) + (regRes.removed || 0) > 0));
    if(regChanged){
      setStep('4/4 正在重载当前聊天以应用正则...');
      const reloaded = await zzzHotReloadChatForRegex(true);
      if(!reloaded) zzzHotState.regexPendingReload = true;
    }
    const summary = `🎉 已同步至最新版本 v${zzzHotRuntime.version}：${parts.join(' · ')}`;
    zzzHotState.lastUpgradeSummary = summary;
    showToast(summary);
    return { ok: true, reloaded: false, version: zzzHotRuntime.version, parts };
  }catch(e){
    const err = String(e && e.message ? e.message : e);
    zzzHotState.lastError = err;
    showToast('一键升级失败：' + err);
    return { ok: false, error: err };
  }finally{
    zzzHotState.upgrading = false;
    zzzHotState.upgradeStep = '';
    try{ renderBody(); }catch(e){}
  }
}

async function zzzHotRunPostReloadRelay(){
  let relay = null;
  try{
    const ss = P.sessionStorage || window.sessionStorage;
    if(!ss) return false;
    const raw = ss.getItem(ZZZ_HOT_POST_RELOAD_KEY);
    if(!raw) return false;
    ss.removeItem(ZZZ_HOT_POST_RELOAD_KEY); // consume-once: never loop!
    relay = JSON.parse(raw);
    if(!relay || !relay.ts || (Date.now() - relay.ts > 180000)) return false;
  }catch(e){ return false; }

  try{
    const base = zzzHotNormBase(zzzHotCfg.baseUrl);
    const manifest = await zzzHotFetchJson(base + '/version.json', 7000);
    if(manifest && typeof manifest === 'object'){
      zzzHotState.manifest = manifest;
      const finParts = [`前端 v${zzzHotRuntime.version}`];
      if(manifest.worldbookUrl){
        const wbRes = await zzzHotSyncWorldbook({ silent: true, manifest });
        if(wbRes && wbRes.ok){
          const chg = (wbRes.added || 0) + (wbRes.updated || 0);
          finParts.push(chg > 0 ? `世界书补齐 ${chg} 条(v${wbRes.version})` : `世界书 v${wbRes.version}`);
        }
      }
      if(manifest.regexUrl){
        const regRes = await zzzHotSyncRegex({ silent: true, skipReload: false, manifest });
        if(regRes && regRes.ok){
          const rChg = (regRes.added || 0) + (regRes.updated || 0) + (regRes.removed || 0);
          finParts.push(rChg > 0 ? `正则补齐 ${rChg} 条(v${regRes.version})` : `正则 v${regRes.version}`);
        }
      }
      zzzHotState.lastUpgradeSummary = `🎉 一键升级完成：${finParts.join(' · ')}（已全部生效）`;
      showToast(zzzHotState.lastUpgradeSummary);
      try{ renderBody(); }catch(e){}
      return true;
    }
  }catch(e){}
  return false;
}

async function zzzHotBootInit(){
  try{
    const cachedBundle = await zzzHotIdbGet('cloud_app_bundle');
    if(cachedBundle && cachedBundle.version){
      zzzHotState.cachedAppVersion = String(cachedBundle.version);
      zzzHotState.cachedAppSha = String(cachedBundle.sha256 || '');
    }
    const cachedG = await zzzHotIdbGet('cloud_greetings_cache');
    if(cachedG && Array.isArray(cachedG.items) && cachedG.items.length){
      zzzHotState.greetings = cachedG.items;
      zzzHotState.greetingsVersion = String(cachedG.version || '');
      try{ scheduleHudSync(80); }catch(e){}
    }else if(P.__ZZZ_BUILTIN_GREETINGS__ && Array.isArray(P.__ZZZ_BUILTIN_GREETINGS__.items) && P.__ZZZ_BUILTIN_GREETINGS__.items.length){
      zzzHotState.greetings = P.__ZZZ_BUILTIN_GREETINGS__.items;
      zzzHotState.greetingsVersion = String(P.__ZZZ_BUILTIN_GREETINGS__.version || '');
      try{ scheduleHudSync(80); }catch(e){}
    }
    const cachedReg = await zzzHotIdbGet('cloud_regex_cache');
    if(cachedReg && Array.isArray(cachedReg.items) && cachedReg.items.length){
      zzzHotState.cloudRegexItems = cachedReg.items.map(zzzNormRegexItem);
      zzzHotState.cloudRegexVersion = String(cachedReg.version || '');
      zzzHotState.cloudRegexDeprecatedIds = Array.isArray(cachedReg.deprecatedIds) ? cachedReg.deprecatedIds.map(String) : [];
    }
  }catch(e){}
  // If we just auto-reloaded after a one-click upgrade, run the one-shot post-reload relay with the new frontend engine
  setTimeout(async () => {
    try{
      const didRelay = await zzzHotRunPostReloadRelay();
      if(!didRelay && zzzHotCfg.mode === 'auto'){
        zzzHotCheckUpdates(false);
      }
    }catch(e){}
  }, 1000);
}
// ======================== [/v1.4 CLOUD HOT-UPDATE ENGINE] ========================

function zzzGetCanonicalGreetings(){
  try{
    const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
    if(ctx && Array.isArray(ctx.characters) && ctx.characterId != null){
      const ch = ctx.characters[ctx.characterId];
      if(ch){
        const fm = (ch.data && typeof ch.data.first_mes === 'string' && ch.data.first_mes) ? ch.data.first_mes : (typeof ch.first_mes === 'string' ? ch.first_mes : '');
        const alts = (ch.data && Array.isArray(ch.data.alternate_greetings)) ? ch.data.alternate_greetings : (Array.isArray(ch.alternate_greetings) ? ch.alternate_greetings : []);
        if(fm) return [fm].concat(alts);
      }
    }
  }catch(e){}
  return null;
}

async function zzzSwitchToGreetingPage(pageNum, titleLabel){
  const targetIdx = Number(pageNum) - 1;
  if(!Number.isFinite(targetIdx) || targetIdx < 0) return false;

  const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
  const chatArr = (ctx && Array.isArray(ctx.chat)) ? ctx.chat : (Array.isArray(P.chat) ? P.chat : null);
  if(chatArr && chatArr.length > 1){
    showToast('当前对话已开始，请先新建聊天再切换开场白');
    return false;
  }

  const msg0 = chatArr && chatArr[0] ? chatArr[0] : null;
  const canon = zzzGetCanonicalGreetings();

  // Always repair msg0.swipes from canonical character card if missing or swipes[0] got overwritten
  if(msg0 && canon && canon.length > 1){
    if(!Array.isArray(msg0.swipes) || msg0.swipes.length < canon.length || !zzzIsDirectoryGreeting(msg0.swipes[0])){
      msg0.swipes = canon.slice();
    }
  }

  const swipes = (msg0 && Array.isArray(msg0.swipes) && msg0.swipes.length) ? msg0.swipes : canon;
  if(swipes && targetIdx >= swipes.length){
    showToast(`未找到第 ${pageNum} 页（当前卡共 ${swipes.length} 页）`);
    return false;
  }
  const targetText = (swipes && typeof swipes[targetIdx] === 'string') ? swipes[targetIdx] : null;

  let switched = false;

  // Layer 1: TavernHelper setChatMessages with ONLY swipe_id (NEVER pass `message` which overwrites current swipe slot!)
  try{
    if(typeof TH.setChatMessages === 'function'){
      await TH.setChatMessages([{ message_id: 0, swipe_id: targetIdx }], { refresh: 'affected' });
      if(msg0 && Number(msg0.swipe_id) === targetIdx && (!targetText || msg0.mes === targetText)){
        switched = true;
      }
    }
  }catch(e){ console.warn('[ZZZ Launcher L1 setChatMessages]', e); }

  // Layer 2: SillyTavern native Context direct swipe_id + mes + updateMessageBlock + saveChat
  if(!switched && msg0 && targetText != null){
    try{
      if(!Array.isArray(msg0.swipes) || msg0.swipes.length < (swipes ? swipes.length : 0)){
        msg0.swipes = swipes.slice();
      }
      msg0.swipe_id = targetIdx;
      msg0.mes = targetText;
      if(msg0.swipe_info && msg0.swipe_info[targetIdx] && msg0.swipe_info[targetIdx].extra){
        msg0.extra = Object.assign({}, msg0.extra || {}, msg0.swipe_info[targetIdx].extra);
      }
      if(ctx && typeof ctx.updateMessageBlock === 'function'){
        ctx.updateMessageBlock(0, msg0);
      }else if(typeof P.updateMessageBlock === 'function'){
        P.updateMessageBlock(0, msg0);
      }else if(typeof TH.setChatMessages === 'function'){
        // Only if updateMessageBlock is completely absent, force refresh via TH after restoring swipes
        await TH.setChatMessages([{ message_id: 0, swipe_id: targetIdx }], { refresh: 'affected' });
      }
      const cntEl = D.querySelector('#chat .mes[mesid="0"] .swipes-counter');
      if(cntEl && swipes) cntEl.textContent = (targetIdx + 1) + '/' + swipes.length;
      if(ctx && typeof ctx.saveChat === 'function') await ctx.saveChat();
      else if(typeof P.saveChat === 'function') await P.saveChat();
      try{
        if(ctx && ctx.eventSource && ctx.eventTypes && ctx.eventTypes.MESSAGE_SWIPED){
          ctx.eventSource.emit(ctx.eventTypes.MESSAGE_SWIPED, 0);
        }
      }catch(e2){}
      switched = true;
    }catch(e){ console.warn('[ZZZ Launcher L2 ctx]', e); }
  }

  // Layer 3: Slash command fallback
  if(!switched){
    try{
      const slashFn = (typeof TH.triggerSlash === 'function') ? TH.triggerSlash : (typeof P.triggerSlash === 'function' ? P.triggerSlash : null);
      if(slashFn){
        await slashFn('/swipes-go ' + (targetIdx + 1));
        switched = true;
      }
    }catch(e){ console.warn('[ZZZ Launcher L3 slash]', e); }
  }

  if(switched){
    showToast(`已传送至第 ${pageNum} 页` + (titleLabel ? ` · ${titleLabel}` : ''));
    if(state){ state.agents = {}; state.openingSig = ''; }
    try{ parseAllMessages(); }catch(e){}
    setTimeout(() => {
      try{ parseAllMessages(); }catch(e){}
      scheduleHudSync(60);
    }, 90);
    return true;
  }
  showToast('自动切换未生效，请使用右下角 > 箭头翻至第 ' + pageNum + ' 页');
  return false;
}

function zzzMountGreetingLauncher(textEl, rawMes){
  if(!textEl || !rawMes) return;
  const sections = zzzParseGreetingCatalog(rawMes);
  if(!sections.length) return;

  let host = textEl.querySelector('.zzz-launcher-host');
  const cloudGList = (zzzHotState && Array.isArray(zzzHotState.greetings)) ? zzzHotState.greetings : [];
  const lSig = rawMes + '||' + cgCfg.source + '|' + (cgCfg.staticBase||'') + '|' + Object.keys(cgState.greetings||{}).length + '|cg:' + cloudGList.length + ':' + (zzzHotState.greetingsVersion || '');
  if(host && host.__zzzLauncherSig === lSig && host.shadowRoot && host.shadowRoot.childNodes.length > 0){
    return;
  }

  // Wrap/hide original markdown directory nodes cleanly (toggleable via button)
  let rawWrap = textEl.querySelector('.zzz-launcher-raw-wrap');
  if(!rawWrap){
    rawWrap = D.createElement('div');
    rawWrap.className = 'zzz-launcher-raw-wrap zzz-auto-mount';
    rawWrap.style.display = 'none';
    const existing = Array.from(textEl.childNodes);
    existing.forEach(n => {
      if(n !== host && n !== rawWrap) rawWrap.appendChild(n);
    });
    textEl.appendChild(rawWrap);
  }else{
    rawWrap.style.display = 'none';
  }

  if(!host){
    host = D.createElement('div');
    host.className = 'zzz-launcher-host zzz-auto-mount';
    textEl.insertBefore ? textEl.insertBefore(host, rawWrap) : textEl.appendChild(host);
  }
  host.__zzzLauncherSig = lSig;
  const sr = host.shadowRoot || host.attachShadow({ mode: 'open' });

  if(cloudGList.length){
    const cloudSec = {
      key: 'cloud_hot',
      label: '☁️ 云端高张力',
      title: '☁️ 云端热更 · 高张力 1v1 刺激专场（无需重导卡 · 档位②）',
      cls: 'ntl',
      items: cloudGList.map((cg, idx) => ({
        isCloud: true,
        cloudId: cg.id || ('cloud_' + idx),
        cloudObj: cg,
        page: cg.badge || ('C' + String(idx + 1).padStart(2, '0')),
        title: cg.title || cg.character || '云端开场白',
        desc: cg.summary || '',
        faction: (cg.faction || '') + (cg.daze ? (' · Daze ' + cg.daze) : ''),
        modeTag: cg.modeTag || '☁️ 云端热更',
        tone: cg.tone || 'ntl',
        searchBlob: ((cg.title||'') + ' ' + (cg.character||'') + ' ' + (cg.faction||'') + ' ' + (cg.summary||'') + ' 云端 高张力 ' + (cg.badge||'')).toLowerCase()
      }))
    };
    sections.unshift(cloudSec);
  }
  const allItems = [];
  sections.forEach(s => s.items.forEach(it => allItems.push(it)));

  let activeCat = 'all';
  let query = '';
  let rawShown = false;

  const catDefs = [{ key: 'all', label: `全部 (${allItems.length})`, cls: '' }];
  sections.forEach(s => {
    catDefs.push({ key: s.key, label: `${s.label} (${s.items.length})`, cls: s.cls });
  });

  sr.innerHTML =
    '<style>' + ZZZ_LAUNCHER_CSS + '</style>' +
    '<div class="zgl-wrap">' +
      '<div class="zgl-hd">' +
        '<div class="zgl-brand">' +
          '<span class="zgl-badge">v1.4 // CLOUD LAUNCHER</span>' +
          '<div>' +
            '<div class="zgl-title">绝区零 · 35 页开场白快速传送台</div>' +
            '<div class="zgl-sub">点击任意卡片 1 秒直达对应开场白，自动联动三轨模式与哲/铃世界书</div>' +
          '</div>' +
        '</div>' +
        '<div class="zgl-hd-acts">' +
          '<button type="button" class="zgl-hbtn volt" data-act="random">🎲 随机开局</button>' +
          '<button type="button" class="zgl-hbtn" data-act="open-hub">🌐 绳网大厅</button>' +
        '</div>' +
      '</div>' +
      '<div class="zgl-ctrl">' +
        '<div class="zgl-tabs" data-role="tabs"></div>' +
        '<div class="zgl-search-row">' +
          '<input type="text" class="zgl-search" data-role="search" placeholder="🔍 搜角色、阵营或玩法（如：星见雅 / 仪玄 / 扶她 / 艾莲 / 妄想天使）..." />' +
          '<span class="zgl-stat" data-role="stat"></span>' +
        '</div>' +
      '</div>' +
      '<div class="zgl-body" data-role="list"></div>' +
      '<div class="zgl-ft">' +
        '<span>💡 提示：仅在开局第 0 楼支持秒切；进入正式聊天后将锁定保护存档</span>' +
        '<button type="button" class="zgl-ft-btn" data-act="toggle-raw">📄 显示原始文字目录</button>' +
      '</div>' +
    '</div>';

  const tabsEl = sr.querySelector('[data-role="tabs"]');
  const listEl = sr.querySelector('[data-role="list"]');
  const statEl = sr.querySelector('[data-role="stat"]');
  const searchEl = sr.querySelector('[data-role="search"]');
  const rawBtn = sr.querySelector('[data-act="toggle-raw"]');

  function escL(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  function renderTabs(){
    tabsEl.innerHTML = catDefs.map(c =>
      `<button type="button" class="zgl-tab ${c.cls} ${activeCat===c.key?'active':''}" data-cat="${c.key}">${escL(c.label)}</button>`
    ).join('');
    tabsEl.querySelectorAll('.zgl-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-cat') || 'all';
        renderTabs();
        renderList();
      });
    });
  }

  function renderList(){
    const q = query.trim().toLowerCase();
    let shown = 0;
    const htmlParts = [];
    sections.forEach(sec => {
      if(activeCat !== 'all' && sec.key !== activeCat) return;
      const matched = sec.items.filter(it => !q || it.searchBlob.indexOf(q) !== -1);
      if(!matched.length) return;
      shown += matched.length;
      const cardsHtml = matched.map(it => {
        const toneCls = it.tone === 'futa' ? 'tone-futa' : (it.tone === 'ntl' ? 'tone-ntl' : (it.tone === 'sandbox' ? 'tone-sandbox' : ''));
        const modeTagCls = it.tone === 'futa' ? 'futa' : (it.tone === 'ntl' ? 'ntl' : 'mode');
        const thumbKey = it.isCloud ? String(it.page || '').toUpperCase() : it.page;
        const hasThumb = cgCfg.enabled && ((cgState.greetings && cgState.greetings[thumbKey]) || (!it.isCloud && cgCfg.source === 'static' && ZZZ_GREETING_IMG_PAGES.has(it.page)));
        const thumbAlt = it.isCloud ? escL(thumbKey) : ('P' + String(it.page).padStart(2,'0'));
        const thumbHtml = hasThumb ? `<div class="zgl-thumb-wrap" data-thumb-wrap="${escL(thumbKey)}"><img class="zgl-thumb" data-thumb-page="${escL(thumbKey)}" loading="lazy" alt="${thumbAlt}" /></div>` : '';
        const pgBadge = it.isCloud ? ('☁️ ' + escL(it.page)) : ('P' + String(it.page).padStart(2,'0'));
        const dataAttrs = it.isCloud ? `data-cloud-id="${escL(it.cloudId)}" data-title="${escL(it.title)}"` : `data-page="${it.page}" data-title="${escL(it.title)}"`;
        return `<button type="button" class="zgl-card ${toneCls}" ${dataAttrs}>` +
          thumbHtml +
          `<div class="zgl-card-top">` +
            `<div class="zgl-card-head"><span class="zgl-pg">${pgBadge}</span><span class="zgl-name">${escL(it.title)}</span></div>` +
            `<span class="zgl-go">传送 ▸</span>` +
          `</div>` +
          (it.desc ? `<div class="zgl-desc">${escL(it.desc)}</div>` : '') +
          `<div class="zgl-tags">` +
            (it.faction ? `<span class="zgl-tag">${escL(it.faction)}</span>` : '') +
            (it.modeTag ? `<span class="zgl-tag ${modeTagCls}">${escL(it.modeTag)}</span>` : '') +
          `</div>` +
        `</button>`;
      }).join('');
      htmlParts.push(
        `<div class="zgl-sec">` +
          `<div class="zgl-sec-hd"><span class="zgl-sec-title ${sec.cls}">▸ ${escL(sec.title)}</span></div>` +
          `<div class="zgl-grid">${cardsHtml}</div>` +
        `</div>`
      );
    });
    listEl.innerHTML = htmlParts.length ? htmlParts.join('') : '<div class="zgl-empty">没有匹配到对应开场白，换个角色名或关键词试试吧~</div>';
    if(statEl) statEl.textContent = `显示 ${shown} / ${allItems.length} 页`;

    listEl.querySelectorAll('img[data-thumb-page]').forEach(img => {
      const rawKey = String(img.getAttribute('data-thumb-page') || '').trim();
      const key = /^C\d{2}$/i.test(rawKey) ? rawKey.toUpperCase() : parseInt(rawKey, 10);
      img.addEventListener('error', () => {
        const w = img.parentNode;
        if(w && w.style) w.style.display = 'none';
      });
      zzzResolveGreetingImage(key).then(url => {
        if(url) img.src = url;
        else if(img.parentNode && img.parentNode.style) img.parentNode.style.display = 'none';
      });
    });
    listEl.querySelectorAll('.zgl-card').forEach(cardBtn => {
      cardBtn.addEventListener('click', () => {
        const cid = cardBtn.getAttribute('data-cloud-id');
        if(cid){
          const found = allItems.find(x => x.isCloud && x.cloudId === cid);
          if(found && found.cloudObj){
            cardBtn.classList.add('busy');
            Promise.resolve(zzzSwitchToCloudGreeting(found.cloudObj)).finally(() => {
              cardBtn.classList.remove('busy');
            });
          }
          return;
        }
        const pg = parseInt(cardBtn.getAttribute('data-page'), 10);
        const tl = cardBtn.getAttribute('data-title') || '';
        cardBtn.classList.add('busy');
        Promise.resolve(zzzSwitchToGreetingPage(pg, tl)).finally(() => {
          cardBtn.classList.remove('busy');
        });
      });
    });
  }

  if(searchEl){
    searchEl.addEventListener('input', () => {
      query = searchEl.value || '';
      renderList();
    });
  }
  const rndBtn = sr.querySelector('[data-act="random"]');
  if(rndBtn){
    rndBtn.addEventListener('click', () => {
      const pool = allItems.filter(it => it.page >= 2 && it.page <= 31);
      if(!pool.length) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      zzzSwitchToGreetingPage(pick.page, pick.title);
    });
  }
  const hubBtn = sr.querySelector('[data-act="open-hub"]');
  if(hubBtn){
    hubBtn.addEventListener('click', () => {
      if(P && typeof P.__zzzOpenInterKnotHub === 'function') P.__zzzOpenInterKnotHub();
    });
  }
  if(rawBtn){
    rawBtn.addEventListener('click', () => {
      rawShown = !rawShown;
      rawWrap.style.display = rawShown ? 'block' : 'none';
      rawBtn.textContent = rawShown ? '📄 隐藏原始文字目录' : '📄 显示原始文字目录';
    });
  }

  renderTabs();
  renderList();
}


const ZZZ_BACKBAR_CSS = ":host{\n  display:block!important;width:100%!important;margin:0 0 10px!important;padding:0!important;\n  font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif!important;\n  box-sizing:border-box!important;\n}\n*{box-sizing:border-box;}\n.zgb-bar{\n  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;\n  padding:7px 12px;border-radius:11px;\n  background:linear-gradient(90deg,#16181f 0%,#121319 100%);\n  border:1.5px solid rgba(216,250,0,0.38);\n  box-shadow:0 4px 16px rgba(0,0,0,0.38);\n}\n.zgb-info{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:#e2e8f0;}\n.zgb-pill{\n  background:rgba(216,250,0,0.16);color:#d8fa00;border:1px solid rgba(216,250,0,0.45);\n  border-radius:999px;padding:1px 8px;font-size:11px;font-weight:900;\n}\n.zgb-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}\n.zgb-btn{\n  cursor:pointer;border:1px solid #353846;border-radius:999px;padding:4px 11px;\n  font-size:11.5px;font-weight:800;background:#1f222c;color:#f1f5f9;font-family:inherit;\n  transition:all 0.14s ease;display:inline-flex;align-items:center;gap:4px;\n}\n.zgb-btn:hover{border-color:#d8fa00;color:#d8fa00;transform:translateY(-1px);}\n.zgb-btn.volt{background:#d8fa00;color:#0e1014;border-color:#000;}\n.zgb-btn.volt:hover{filter:brightness(1.06);color:#0e1014;}";

function zzzDetectCloudGreetingBadge(rawMes){
  if(!rawMes || typeof rawMes !== 'string') return '';
  // Fast deterministic VHS-101..VHS-199 marker match (survives {{user}} substitution!)
  const vhsM = rawMes.match(/《VHS-(1\d{2})[：:]/);
  if(vhsM){
    const num = parseInt(vhsM[1], 10) - 100;
    if(num >= 1 && num <= 99) return 'C' + String(num).padStart(2, '0');
  }
  // Fallback match against loaded cloud greetings list by exact content or [Location|...] header
  const list = (zzzHotState && Array.isArray(zzzHotState.greetings)) ? zzzHotState.greetings : [];
  if(list.length){
    const locM = rawMes.match(/\[Location\|([^\]]+)\]/);
    const loc = locM ? locM[1].trim() : '';
    const head24 = rawMes.trim().slice(0, 24);
    for(let i = 0; i < list.length; i++){
      const it = list[i];
      if(!it || !it.content) continue;
      if(it.content === rawMes || (loc && it.content.indexOf('[Location|' + loc + ']') !== -1) || (head24.length >= 12 && it.content.trim().startsWith(head24))){
        return String(it.badge || ('C' + String(i + 1).padStart(2, '0'))).toUpperCase();
      }
    }
  }
  return '';
}

function zzzGetGreetingSwipeMeta(rawMes){
  const ctx = (P.SillyTavern && typeof P.SillyTavern.getContext === 'function') ? P.SillyTavern.getContext() : null;
  const chatArr = (ctx && Array.isArray(ctx.chat)) ? ctx.chat : (Array.isArray(P.chat) ? P.chat : null);
  const chatLen = chatArr ? chatArr.length : 0;
  const msg0 = (chatArr && chatArr[0]) ? chatArr[0] : null;
  const canon = zzzGetCanonicalGreetings();
  const swipes = (canon && canon.length) ? canon : ((msg0 && Array.isArray(msg0.swipes) && msg0.swipes.length) ? msg0.swipes : null);
  const total = swipes ? swipes.length : 35;
  let curIdx = (msg0 && Number.isFinite(Number(msg0.swipe_id))) ? Number(msg0.swipe_id) : 0;
  // Cross-check actual page index from canonical greetings in case swipe_id got out of sync
  if(swipes && rawMes){
    const exactIdx = swipes.indexOf(rawMes);
    if(exactIdx >= 0) curIdx = exactIdx;
  }
  const cloudBadge = zzzDetectCloudGreetingBadge(rawMes);
  const imgKey = cloudBadge ? cloudBadge : (curIdx + 1);
  const displayCode = cloudBadge ? cloudBadge : ('P' + String(curIdx + 1).padStart(2, '0'));
  return { chatLen, curPage: curIdx + 1, total, cloudBadge, imgKey, displayCode };
}

function zzzMountGreetingBackBar(textEl, rawMes){
  if(!textEl) return;
  const meta = zzzGetGreetingSwipeMeta(rawMes);
  // Show on any non-directory greeting at floor 0 before chat starts (even if swipe_id desynced to 0!)
  if(meta.chatLen > 1 || zzzIsDirectoryGreeting(rawMes)){
    const oldB = textEl.querySelector('.zzz-backbar-host');
    if(oldB) oldB.remove();
    return;
  }
  let host = textEl.querySelector('.zzz-backbar-host');
  const sig = (meta.cloudBadge || meta.curPage) + '/' + meta.total;
  if(host && host.__zzzBackSig === sig && host.shadowRoot && host.shadowRoot.childNodes.length > 0){
    return;
  }
  if(!host){
    host = D.createElement('div');
    host.className = 'zzz-backbar-host zzz-auto-mount';
    if(textEl.firstChild && textEl.insertBefore) textEl.insertBefore(host, textEl.firstChild);
    else textEl.appendChild(host);
  }
  host.__zzzBackSig = sig;
  const sr = host.shadowRoot || host.attachShadow({ mode: 'open' });
  sr.innerHTML =
    '<style>' + ZZZ_BACKBAR_CSS + '</style>' +
    '<div class="zgb-bar">' +
      '<div class="zgb-info">' +
        '<span class="zgb-pill">' + (meta.cloudBadge ? ('☁️ 云端开场白 ' + meta.cloudBadge) : ('开场白 P' + String(meta.curPage).padStart(2, '0') + ' / ' + meta.total)) + '</span>' +
        '<span>开聊前可随时切回目录重选</span>' +
      '</div>' +
      '<div class="zgb-acts">' +
        '<button type="button" class="zgb-btn volt" data-act="back-dir">📑 返回目录重选</button>' +
        '<button type="button" class="zgb-btn" data-act="prev">◀ 上一页</button>' +
        '<button type="button" class="zgb-btn" data-act="next">下一页 ▶</button>' +
        '<button type="button" class="zgb-btn" data-act="rand">🎲 换个随机</button>' +
      '</div>' +
    '</div>';

  const bDir = sr.querySelector('[data-act="back-dir"]');
  const bPrev = sr.querySelector('[data-act="prev"]');
  const bNext = sr.querySelector('[data-act="next"]');
  const bRand = sr.querySelector('[data-act="rand"]');
  if(bDir) bDir.addEventListener('click', () => zzzSwitchToGreetingPage(1, '35 页开场白目录'));
  if(bPrev) bPrev.addEventListener('click', () => {
    const prevPg = meta.curPage > 2 ? meta.curPage - 1 : meta.total;
    zzzSwitchToGreetingPage(prevPg, '');
  });
  if(bNext) bNext.addEventListener('click', () => {
    const nextPg = meta.curPage < meta.total ? meta.curPage + 1 : 2;
    zzzSwitchToGreetingPage(nextPg, '');
  });
  if(bRand) bRand.addEventListener('click', () => {
    const maxP = Math.max(2, Math.min(meta.total - 1, 31));
    let pick = 2 + Math.floor(Math.random() * (maxP - 1));
    if(pick === meta.curPage && maxP > 2) pick = (pick < maxP) ? pick + 1 : 2;
    zzzSwitchToGreetingPage(pick, '');
  });
}


const ZZZ_GREETING_IMG_PAGES = new Set([2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,26,27,33,34,35]);
const ZZZ_GREETING_BANNER_CSS = ":host{\n  display:block!important;width:100%!important;margin:12px 0 8px!important;padding:0!important;\n  font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif!important;\n  box-sizing:border-box!important;\n}\n*{box-sizing:border-box;}\n.zgb-card{\n  background:linear-gradient(180deg,#15161c 0%,#101116 100%);\n  border:1.5px solid rgba(216,250,0,0.34);border-radius:14px;overflow:hidden;\n  box-shadow:0 10px 28px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.06);\n}\n.zgb-hd{\n  display:flex;align-items:center;justify-content:space-between;gap:8px;\n  padding:7px 12px;\n  background:linear-gradient(90deg,rgba(216,250,0,0.12) 0%,rgba(0,229,255,0.06) 60%,rgba(236,72,153,0.08) 100%);\n  border-bottom:1px solid rgba(255,255,255,0.08);\n}\n.zgb-left{display:flex;align-items:center;gap:8px;min-width:0;}\n.zgb-tag{\n  background:#d8fa00;color:#0e1014;font-size:10px;font-weight:900;letter-spacing:0.06em;\n  padding:2px 7px;border-radius:999px;flex-shrink:0;\n}\n.zgb-lbl{font-size:12px;font-weight:800;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.zgb-acts{display:flex;align-items:center;gap:6px;flex-shrink:0;}\n.zgb-btn{\n  cursor:pointer;border:1px solid #353846;border-radius:999px;padding:3px 9px;\n  font-size:11px;font-weight:800;background:#1d2029;color:#eef2f7;font-family:inherit;\n  transition:all 0.14s ease;\n}\n.zgb-btn:hover{border-color:#d8fa00;color:#d8fa00;}\n.zgb-stage{\n  position:relative;width:100%;aspect-ratio:3/2;background:#0b0c10;overflow:hidden;cursor:zoom-in;\n}\n.zgb-stage.collapsed{display:none;}\n.zgb-img{\n  display:block;width:100%;height:100%;object-fit:cover;\n  transition:transform 0.28s ease;user-select:none;-webkit-user-drag:none;\n}\n.zgb-stage:hover .zgb-img{transform:scale(1.015);}\n.zgb-zoom-tip{\n  position:absolute;right:10px;bottom:10px;\n  background:rgba(10,11,16,0.78);color:#d8fa00;border:1px solid rgba(216,250,0,0.45);\n  border-radius:999px;padding:3px 10px;font-size:10.5px;font-weight:800;\n  backdrop-filter:blur(4px);pointer-events:none;\n}";

function zzzResolveGreetingImage(pageOrKey){
  if(!cgCfg.enabled || pageOrKey == null) return Promise.resolve(null);
  const rawStr = String(pageOrKey).trim();
  if(/^C\d{2}$/i.test(rawStr)){
    const ck = rawStr.toUpperCase();
    const localEntry = cgState.greetings && cgState.greetings[ck];
    if(localEntry){
      return Promise.resolve(resolveCgEntry(localEntry, false)).then(res => (res && res.src) ? res.src : null).catch(() => null);
    }
    return Promise.resolve(null);
  }
  const pg = Number(rawStr.replace(/^P/i, ''));
  if(!Number.isFinite(pg) || pg < 2) return Promise.resolve(null);
  const localEntry = cgState.greetings && cgState.greetings[pg];
  if(localEntry){
    return Promise.resolve(resolveCgEntry(localEntry, false)).then(res => (res && res.src) ? res.src : null).catch(() => null);
  }
  if(cgCfg.source === 'static' && ZZZ_GREETING_IMG_PAGES.has(pg)){
    const rel = 'greetings/P' + String(pg).padStart(2, '0') + '.webp';
    return Promise.resolve(encodeUrlPath(cgCfg.staticBase || CG_DEFAULT_STATIC_BASE, rel));
  }
  return Promise.resolve(null);
}

function zzzMountGreetingBanner(textEl, rawMes, hudHost){
  if(!textEl || !rawMes || zzzIsDirectoryGreeting(rawMes)){
    const oldBn = textEl ? textEl.querySelector('.zzz-gbanner-host') : null;
    if(oldBn) oldBn.remove();
    return;
  }
  const meta = zzzGetGreetingSwipeMeta(rawMes);
  const imgKey = meta.imgKey;
  const isCloud = !!meta.cloudBadge;
  const hasEntry = !!(cgState.greetings && cgState.greetings[imgKey]);
  const canStatic = (!isCloud && cgCfg.source === 'static' && ZZZ_GREETING_IMG_PAGES.has(imgKey));
  if(!cgCfg.enabled || (!hasEntry && !canStatic)){
    const oldBn = textEl.querySelector('.zzz-gbanner-host');
    if(oldBn) oldBn.remove();
    return;
  }

  let host = textEl.querySelector('.zzz-gbanner-host');
  const sig = String(imgKey) + '|' + cgCfg.source + '|' + (cgCfg.staticBase || '') + '|' + (hasEntry ? 'L' : 'S');
  if(!host){
    host = D.createElement('div');
    host.className = 'zzz-gbanner-host zzz-auto-mount';
  }
  // Always keep banner strictly between story body and status HUD (.zzz-hud-anchor)!
  if(hudHost && hudHost.parentNode === textEl){
    if(host.nextSibling !== hudHost && textEl.insertBefore){
      textEl.insertBefore(host, hudHost);
    }
  }else if(host.parentNode !== textEl){
    textEl.appendChild(host);
  }

  if(host.__zzzBannerSig === sig && host.shadowRoot && host.shadowRoot.childNodes.length > 0){
    return;
  }
  host.__zzzBannerSig = sig;
  const sr = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const pgCode = meta.displayCode || (isCloud ? String(imgKey) : ('P' + String(imgKey).padStart(2, '0')));
  sr.innerHTML =
    '<style>' + ZZZ_GREETING_BANNER_CSS + '</style>' +
    '<div class="zgb-card">' +
      '<div class="zgb-hd">' +
        '<div class="zgb-left"><span class="zgb-tag">OPENING CG · ' + pgCode + '</span><span class="zgb-lbl">开场剧情专属宽屏插图（16:10 / 3:2）</span></div>' +
        '<div class="zgb-acts">' +
          '<button type="button" class="zgb-btn" data-act="zoom">🔍 全屏原图</button>' +
          '<button type="button" class="zgb-btn" data-act="fold">▴ 收起</button>' +
        '</div>' +
      '</div>' +
      '<div class="zgb-stage" data-role="stage">' +
        '<img class="zgb-img" data-role="img" alt="' + pgCode + ' 开场插图" />' +
        '<span class="zgb-zoom-tip">🔍 点击查看高清全图</span>' +
      '</div>' +
    '</div>';

  const imgEl = sr.querySelector('[data-role="img"]');
  const stageEl = sr.querySelector('[data-role="stage"]');
  const foldBtn = sr.querySelector('[data-act="fold"]');
  const zoomBtn = sr.querySelector('[data-act="zoom"]');
  let resolvedUrl = '';

  if(imgEl){
    imgEl.addEventListener('error', () => { host.style.display = 'none'; });
    imgEl.addEventListener('load', () => { host.style.display = 'block'; });
  }
  const openFull = () => {
    if(resolvedUrl) openCgLightbox(resolvedUrl, `开场白 ${pgCode} · 剧情插图`, `${pgCode}.webp`);
  };
  if(stageEl) stageEl.addEventListener('click', openFull);
  if(zoomBtn) zoomBtn.addEventListener('click', (e) => { e.stopPropagation(); openFull(); });
  if(foldBtn && stageEl){
    foldBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const c = stageEl.classList.toggle('collapsed');
      foldBtn.textContent = c ? '▾ 展开' : '▴ 收起';
    });
  }

  zzzResolveGreetingImage(imgKey).then(url => {
    if(!url || !imgEl){ host.style.display = 'none'; return; }
    resolvedUrl = url;
    imgEl.src = url;
    host.style.display = 'block';
  });
}

function syncAllNativeHuds(){
  try{
    // 1. GC detached hosts
    zzzActiveHudHosts.forEach(h => {
      if(!D.contains(h)){
        zzzRunHostCleanup(h);
        zzzActiveHudHosts.delete(h);
      }
    });

    const chatEl = D.getElementById('chat');
    if(!chatEl) return;
    const msgs = getAllChatTexts();
    if(!Array.isArray(msgs) || !msgs.length) return;
    const msgMap = new Map();
    let maxMsgId = -1;
    msgs.forEach((m, idx) => {
      const id = (m && m.id != null) ? Number(m.id) : idx;
      if(Number.isFinite(id)){
        msgMap.set(id, String(m.text || ''));
        if(id > maxMsgId) maxMsgId = id;
      }
    });

    const mObj = (P && P.__zzzMode) || {};
    const modeSig = [mObj.mode||'', mObj.fairy||'', mObj.ntl?1:0, mObj.zeroBond?1:0, mObj.zeroBondOpening?1:0].join('|');

    const mesNodes = chatEl.querySelectorAll('.mes[mesid]');
    mesNodes.forEach(mesEl => {
      if(mesEl.getAttribute('is_user') === 'true') return;
      const mesId = parseInt(mesEl.getAttribute('mesid'), 10);
      if(!Number.isFinite(mesId)) return;
      const rawMes = msgMap.get(mesId);
      if(!rawMes) return;
      const textEl = mesEl.querySelector('.mes_text');
      if(!textEl) return;

      // --- 0. P01 Directory Quick Launcher & Return Bar (v1.3) ---
      if(mesId === 0 && zzzIsDirectoryGreeting(rawMes)){
        const oldB = textEl.querySelector('.zzz-backbar-host');
        if(oldB) oldB.remove();
        const oldBn = textEl.querySelector('.zzz-gbanner-host');
        if(oldBn) oldBn.remove();
        zzzMountGreetingLauncher(textEl, rawMes);
      }else{
        const oldL = textEl.querySelector('.zzz-launcher-host');
        if(oldL) oldL.remove();
        const oldW = textEl.querySelector('.zzz-launcher-raw-wrap');
        if(oldW) oldW.style.display = '';
        if(mesId === 0){
          zzzMountGreetingBackBar(textEl, rawMes);
        }
      }

      // --- A. Status Bar ---
      const rawStatus = zzzExtractLatestStatusFromRaw(rawMes);
      const hudAnchors = Array.from(textEl.querySelectorAll('.zzz-hud-anchor'));
      if(rawStatus){
        let host = null;
        if(hudAnchors.length){
          // Deduplicate if multiple anchors exist; keep the last one
          for(let i = 0; i < hudAnchors.length - 1; i++){
            zzzRunHostCleanup(hudAnchors[i]);
            hudAnchors[i].remove();
          }
          host = hudAnchors[hudAnchors.length - 1];
        }else{
          // Auto-mount fallback if an aggressive preset stripped the anchor div
          host = D.createElement('div');
          host.className = 'zzz-hud-anchor zzz-auto-mount';
          textEl.appendChild(host);
        }
        zzzMountHudOnHost(host, rawStatus, modeSig);
        if(mesId === 0) zzzMountGreetingBanner(textEl, rawMes, host);
      }else{
        if(hudAnchors.length) hudAnchors.forEach(a => { zzzRunHostCleanup(a); a.remove(); });
        if(mesId === 0) zzzMountGreetingBanner(textEl, rawMes, null);
      }

      // --- B. Action Options (latest 2 messages only, matching maxDepth=1) ---
      const rawOptions = zzzExtractLatestOptionsFromRaw(rawMes);
      const optAnchors = Array.from(textEl.querySelectorAll('.zzz-opt-anchor'));
      const allowOpt = !!(rawOptions && mesId >= maxMsgId - 1);
      if(allowOpt){
        let oHost = null;
        if(optAnchors.length){
          for(let i = 0; i < optAnchors.length - 1; i++) optAnchors[i].remove();
          oHost = optAnchors[optAnchors.length - 1];
        }else{
          oHost = D.createElement('div');
          oHost.className = 'zzz-opt-anchor zzz-auto-mount';
          textEl.appendChild(oHost);
        }
        zzzMountOptionsOnHost(oHost, rawOptions);
      }else if(optAnchors.length){
        optAnchors.forEach(a => a.remove());
      }
    });
  }catch(e){
    console.warn('[ZZZ syncAllNativeHuds]', e);
  }
  try{ zzzSyncAllDialogueBubbles(); }catch(e){}
}

function scheduleHudSync(delay){
  clearTimeout(zzzHudSyncTimer);
  zzzHudSyncTimer = setTimeout(syncAllNativeHuds, typeof delay === 'number' ? delay : 70);
}

function startNativeHudObserver(){
  try{
    if(zzzChatObserver){ try{ zzzChatObserver.disconnect(); }catch(e){} zzzChatObserver = null; }
    const target = D.getElementById('chat') || D.body;
    if(!target || typeof P.MutationObserver !== 'function') return;
    zzzChatObserver = new P.MutationObserver((mutations) => {
      for(let i = 0; i < mutations.length; i++){
        const mut = mutations[i];
        if(mut.type === 'childList' && (mut.addedNodes.length || mut.removedNodes.length)){
          // Ignore self auto-mount nodes to prevent redundant churn
          let onlySelf = true;
          for(let j = 0; j < mut.addedNodes.length; j++){
            const n = mut.addedNodes[j];
            if(!(n && n.nodeType === 1 && n.classList && (n.classList.contains('zzz-auto-mount') || n.classList.contains('zzz-dlg-bubble')))){
              onlySelf = false; break;
            }
          }
          if(!onlySelf){
            scheduleHudSync(70);
            return;
          }
        }
      }
    });
    zzzChatObserver.observe(target, { childList: true, subtree: true });
  }catch(e){
    console.warn('[ZZZ Native HUD Observer]', e);
  }
}

function stopNativeHudEngine(){
  clearTimeout(zzzHudSyncTimer);
  if(zzzChatObserver){ try{ zzzChatObserver.disconnect(); }catch(e){} zzzChatObserver = null; }
  zzzActiveHudHosts.forEach(h => zzzRunHostCleanup(h));
  zzzActiveHudHosts.clear();
}

function scheduleSync(){
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { parseAllMessages(); scheduleHudSync(40); }, 260);
}

try{ loadSavedChatState(); syncDirectorPrompt(); }catch(e){}

// ============================================================================
// ZZZ GALGAME / VN THEATER ENGINE (v1.3 正式版 · 绝区零全屏视觉小说剧场模式)
// 零正则侵入 · 原生 <dialog>.showModal() 顶层全屏 · 默认纯SFW立绘 · 手动开关NSFW差分
// ============================================================================
const ZZZ_VN_PREFS_KEY = 'zzz_vn_theater_prefs_v1';
const ZZZ_VN_CSS = `
:host{
  display:block!important;width:100%!important;height:100%!important;margin:0!important;padding:0!important;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif!important;
  color:#f5f6fa;box-sizing:border-box!important;user-select:none;
}
*{box-sizing:border-box;}

/* 绝区零主舞台：深炭黑工业斜纹 + 半调网点 + 电影上下黑边 + 极微CRT扫描线 */
.vn-root{
  position:relative;width:100%;height:100%;overflow:hidden;
  background:#0a0b0e;display:flex;flex-direction:column;justify-content:space-between;
}
.vn-root.eyecare{filter:sepia(0.14) brightness(0.9);}
.vn-bg-grid{
  position:absolute;inset:0;pointer-events:none;z-index:0;
  background:
    radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px),
    repeating-linear-gradient(-45deg, #101116 0 14px, #14161d 14px 28px);
  background-size:18px 18px, auto;
}
.vn-bg-img{
  position:absolute;inset:0;z-index:1;background-size:cover;background-position:center;
  opacity:0;transition:opacity 0.45s ease;filter:blur(3px) brightness(0.38) contrast(1.08);transform:scale(1.03);
  pointer-events:none;
}
.vn-bg-img.show{opacity:1;}
/* CRT 极细扫描线 + 上下电影暗角 */
.vn-bg-vignette{
  position:absolute;inset:0;z-index:2;pointer-events:none;
  background:
    repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, rgba(6,7,9,0.88) 0%, rgba(8,9,12,0.16) 24%, rgba(8,9,12,0.22) 66%, rgba(6,7,9,0.96) 100%);
}
/* 绝区零标志性角落警示斜纹装饰 */
.vn-hazard-top{
  position:absolute;top:0;left:0;right:0;height:4px;z-index:35;pointer-events:none;
  background:repeating-linear-gradient(-45deg, #d8fa00 0 12px, #0a0b0e 12px 24px);
}

/* 顶部双侧布局（还原《绝区零》实机对话左上地点铭牌 + 右上黑底白边胶囊操作栏） */
.vn-topbar-wrap{
  position:relative;z-index:30;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;
  padding:max(14px, calc(env(safe-area-inset-top) + 8px)) 18px 4px;pointer-events:none;
  transition:opacity 0.22s ease;
}
.vn-root.ui-hidden .vn-topbar-wrap{opacity:0.12;}
.vn-root.ui-hidden .vn-topbar-wrap:hover{opacity:1;}

.vn-top-left{
  pointer-events:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;max-width:52%;
}
/* 左上角绝区零工业斜切地点铭牌 */
.vn-loc-plate{
  display:inline-flex;align-items:center;gap:8px;min-width:0;max-width:100%;
  background:#0c0d11;border:2.5px solid #2b2e3a;border-left:5px solid #d8fa00;
  border-radius:4px 14px 4px 14px;padding:5px 12px 5px 10px;
  box-shadow:0 4px 0 #000, 0 8px 18px rgba(0,0,0,0.55);
}
.vn-loc-rec{
  display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:900;font-style:italic;
  color:#0a0b0e;background:#d8fa00;padding:1px 6px;border-radius:3px;flex-shrink:0;letter-spacing:0.06em;
}
.vn-loc-txt{
  font-size:12px;font-weight:800;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
.vn-floor-sel{
  background:#0c0d11;color:#d8fa00;border:2px solid #303443;border-radius:999px;
  padding:4px 10px;font-size:11.5px;font-weight:900;font-style:italic;outline:none;cursor:pointer;
  box-shadow:0 3px 0 #000;flex-shrink:0;
}
.vn-floor-sel:hover{border-color:#d8fa00;}

/* 右上角：纯粹绝区零风格——黑底+粗灰白边胶囊，激活/悬停反色荧光绿 #d8fa00！ */
.vn-topbar{
  pointer-events:auto;display:flex;align-items:center;gap:6px;flex-wrap:nowrap;overflow-x:auto;max-width:100%;
  background:rgba(10,11,15,0.88);border:2.5px solid #2a2d38;border-radius:999px;padding:4px 7px;
  box-shadow:0 5px 0 #000, 0 10px 24px rgba(0,0,0,0.65);scrollbar-width:none;
}
.vn-topbar::-webkit-scrollbar{display:none;}
.vn-tbtn{
  cursor:pointer;border:2px solid #2f3340;border-radius:999px;padding:4px 11px;min-height:30px;
  font-size:11.5px;font-weight:900;letter-spacing:0.02em;display:inline-flex;align-items:center;gap:4px;
  white-space:nowrap;flex-shrink:0;background:#161820;color:#eef2f7;
  transition:transform 0.12s, background 0.14s, color 0.14s, border-color 0.14s;
}
.vn-tbtn:hover{background:#d8fa00;color:#0a0b0e;border-color:#000;transform:translateY(-1px);}
.vn-tbtn:active{transform:translateY(0);}
.vn-tbtn.volt,.vn-tbtn.on{background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-tbtn.cyan{background:#161820;color:#d8fa00;border-color:#d8fa00;}
.vn-tbtn.cyan:hover{background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-tbtn.safe{background:#161820;color:#e5e7eb;border-color:#3a3f4e;}
.vn-tbtn.pink{background:#ff2e7e;color:#fff;border-color:#000;}
.vn-tbtn.pink:hover{background:#ff4f93;color:#fff;}
.vn-tbtn.amber{background:#161820;color:#f8fafc;border-color:#3a3f4e;}
.vn-tbtn.danger{background:#1f1317;color:#ff6b6b;border-color:#5a262c;}
.vn-tbtn.danger:hover{background:#ff4d00;color:#fff;border-color:#000;}
.vn-tbtn.dim{background:#161820;color:#cbd5e1;border-color:#2f3340;}

/* 中央舞台：绝区零实机「漫画分镜平行四边形大镜头框」 + 右侧层叠对话选项 */
.vn-stage{
  position:relative;z-index:10;flex:1 1 0;min-height:0;width:100%;
  display:flex;align-items:center;justify-content:center;
  padding:8px 24px 12px;overflow:hidden;
}
.vn-loc-empty{
  font-size:18px;font-weight:900;font-style:italic;color:rgba(255,255,255,0.32);letter-spacing:0.1em;
  text-align:center;padding:18px 34px;border:3px solid #262934;border-radius:4px 18px 4px 18px;
  background:repeating-linear-gradient(-45deg, rgba(16,18,24,0.72) 0 10px, rgba(22,24,32,0.72) 10px 20px);
  box-shadow:6px 6px 0 #000;
}

.vn-sprites{
  display:flex;align-items:center;justify-content:center;gap:24px;width:100%;height:100%;
  max-width:1180px;padding:6px 0;
}
/* 绝区零漫画分镜框：微斜几何切角 + 双层黑白硬描边 + 实心硬投影 + 说话弹出特效 */
.vn-card{
  position:relative;height:min(100%, 540px);aspect-ratio:2 / 3;max-width:31vw;
  border-radius:4px 22px 4px 22px;overflow:hidden;background:#0e1015;
  border:4px solid #000;
  outline:2.5px solid #353948;outline-offset:-6px;
  box-shadow:8px 8px 0 #000, 0 18px 36px rgba(0,0,0,0.72);
  transform:skewX(-2.5deg);
  transition:transform 0.24s cubic-bezier(.18,.89,.32,1.2), filter 0.22s ease, outline-color 0.22s ease, box-shadow 0.22s ease;
  display:flex;flex-direction:column;cursor:pointer;flex-shrink:1;
}
.vn-card.speaking{
  transform:skewX(-2.5deg) translateY(-10px) scale(1.045);z-index:6;
  border-color:#000;
  outline:3.5px solid var(--accent, #d8fa00);outline-offset:-6px;
  box-shadow:10px 10px 0 #000, 0 0 0 3px var(--accent, #d8fa00), 0 22px 46px rgba(0,0,0,0.88);
}
.vn-card.dimmed{
  filter:brightness(0.46) contrast(1.05) saturate(0.6);
  transform:skewX(-2.5deg) scale(0.94);z-index:2;
}
.vn-card-img{
  width:106%;height:102%;margin-left:-3%;object-fit:cover;object-position:center top;display:block;
  transform:skewX(2.5deg);
}
.vn-card-ph{
  width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
  padding:16px;text-align:center;background:repeating-linear-gradient(-45deg,#14161e 0 10px,#1a1d27 10px 20px);color:#9ca3af;
  transform:skewX(2.5deg);
}
.vn-card-ph-name{font-size:22px;font-weight:900;font-style:italic;color:#fff;}
.vn-card-ph-sub{font-size:11.5px;color:#94a3b8;}
.vn-card-tag{
  position:absolute;top:7px;left:7px;z-index:6;
  background:rgba(10,11,14,0.86);color:#f8fafc;border:1.5px solid #000;border-left:3.5px solid var(--accent, #d8fa00);
  padding:1px 7px;border-radius:3px;font-size:10px;font-weight:900;font-style:italic;letter-spacing:0.03em;
  box-shadow:2px 2px 0 #000;white-space:nowrap;
}
.vn-card-tier{
  position:absolute;top:7px;right:7px;z-index:6;
  background:#d8fa00;color:#0a0b0e;border:1.5px solid #000;
  padding:1px 6px;border-radius:3px;font-size:9.5px;font-weight:900;font-style:italic;
  box-shadow:2px 2px 0 #000;white-space:nowrap;
}
.vn-card-tier.nsfw{background:#ff2e7e;color:#fff;}
.vn-card-bar{
  position:absolute;left:0;right:0;bottom:0;z-index:7;
  background:linear-gradient(180deg, rgba(10,11,15,0) 0%, rgba(10,11,15,0.95) 42%);
  padding:24px 12px 10px;display:flex;flex-direction:column;gap:5px;
  transform:skewX(2.5deg);
}
.vn-card-nm-row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:nowrap;min-width:0;}
.vn-card-nm{font-size:14.5px;font-weight:900;font-style:italic;color:#fff;text-shadow:2px 2px 0 #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;}
.vn-card-stat{
  font-size:10px;font-weight:900;color:#0a0b0e;background:#d8fa00;border:1.5px solid #000;
  padding:1px 6px;border-radius:3px;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;
}
.vn-card-stat.is-max100{
  background:linear-gradient(90deg,#9333ea,#ff2e93);color:#fff;border-color:#2a0826;
  box-shadow:0 0 8px rgba(255,46,147,0.35);
}
.vn-pose-row{display:flex;flex-wrap:wrap;gap:4px;}
.vn-pose-btn{
  cursor:pointer;border:1.5px solid #000;background:#161820;color:#e2e8f0;
  border-radius:4px;padding:2px 7px;font-size:10px;font-weight:900;transition:all 0.12s;
}
.vn-pose-btn:hover{background:#ff2e7e;color:#fff;}
.vn-pose-btn.active{background:#ff2e7e;color:#fff;box-shadow:2px 2px 0 #000;}
.vn-pose-btn.sfw.active{background:#d8fa00;color:#0a0b0e;box-shadow:2px 2px 0 #000;}

/* 绝区零实机右侧斜切层叠对话选项栏（支持9项滚动、收起、三色分类、一键发送或编辑填入） */
.vn-choice-stack{
  position:absolute;right:20px;bottom:10px;top:auto;z-index:26;
  display:none;flex-direction:column;gap:7px;width:min(430px, 88vw);max-height:calc(100% - 16px);
  animation:vnChoiceIn 0.2s cubic-bezier(.18,.89,.32,1.15);
}
.vn-choice-stack.show{display:flex;}
@keyframes vnChoiceIn{from{opacity:0;transform:translateX(20px);}to{opacity:1;transform:translateX(0);}}
.vn-choice-hd-row{
  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-shrink:0;
}
.vn-choice-hd{
  background:#0a0b0e;color:#d8fa00;border:2px solid #d8fa00;
  padding:2px 10px;border-radius:4px 10px 4px 4px;font-size:10.5px;font-weight:900;font-style:italic;letter-spacing:0.05em;
  box-shadow:3px 3px 0 #000;
}
.vn-choice-close{
  cursor:pointer;background:#161821;color:#e5e7eb;border:2px solid #353948;border-radius:999px;
  padding:2px 10px;font-size:10.5px;font-weight:900;box-shadow:2px 2px 0 #000;transition:all 0.12s;
}
.vn-choice-close:hover{background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-choice-scroll{
  display:flex;flex-direction:column;gap:7px;overflow-y:auto;padding:2px 6px 6px 10px;
  scrollbar-width:thin;scrollbar-color:#d8fa00 transparent;
}
.vn-choice-scroll::-webkit-scrollbar{width:5px;}
.vn-choice-scroll::-webkit-scrollbar-thumb{background:#d8fa00;border-radius:999px;}
.vn-choice-row{
  display:flex;align-items:stretch;gap:6px;transform:skewX(-5deg);transition:transform 0.14s ease;
}
.vn-choice-row:hover{transform:skewX(-5deg) translateX(-5px);}
.vn-choice-btn{
  cursor:pointer;text-align:left;flex:1 1 0;min-width:0;display:flex;align-items:flex-start;gap:9px;
  background:rgba(12,14,20,0.95);color:#f8fafc;border:2.5px solid #e5e7eb;border-radius:4px 14px 4px 14px;
  padding:8px 12px;font-size:12.5px;font-weight:800;line-height:1.42;
  box-shadow:4px 4px 0 #000;transition:background 0.13s, color 0.13s, border-color 0.13s;
}
.vn-choice-btn > *{transform:skewX(5deg);}
.vn-choice-idx{
  display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;flex-shrink:0;margin-top:1px;
  background:#d8fa00;color:#0a0b0e;border:2px solid #000;border-radius:4px;font-size:11px;font-weight:900;font-style:italic;
}
.vn-choice-body{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:3px;}
.vn-choice-main{word-break:break-word;}
.vn-choice-meta{display:flex;align-items:center;flex-wrap:wrap;gap:5px;font-size:10.5px;font-weight:700;opacity:0.86;}
.vn-choice-cat{
  background:#222634;color:#d8fa00;border:1px solid rgba(216,250,0,0.4);padding:0 6px;border-radius:4px;font-weight:900;
}
.vn-choice-hint{color:#9ca3af;}
.vn-choice-btn.tone-nsfw{border-color:#ff4f93;}
.vn-choice-btn.tone-nsfw .vn-choice-idx{background:#ff2e7e;color:#fff;}
.vn-choice-btn.tone-nsfw .vn-choice-cat{color:#ff7bb0;border-color:rgba(255,79,147,0.45);}
.vn-choice-btn.tone-nav{border-color:#38bdf8;}
.vn-choice-btn.tone-nav .vn-choice-idx{background:#00e5ff;color:#0a0b0e;}
.vn-choice-btn.tone-nav .vn-choice-cat{color:#38bdf8;border-color:rgba(56,189,248,0.45);}
.vn-choice-btn:hover{background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-choice-btn:hover .vn-choice-idx{background:#0a0b0e;color:#d8fa00;}
.vn-choice-btn:hover .vn-choice-cat{background:#0a0b0e;color:#d8fa00;border-color:#000;}
.vn-choice-btn:hover .vn-choice-hint{color:#1f2937;}
.vn-choice-btn.tone-nsfw:hover{background:#ff2e7e;color:#fff;border-color:#000;}
.vn-choice-btn.tone-nsfw:hover .vn-choice-idx{background:#0a0b0e;color:#ff4f93;}
.vn-choice-btn.tone-nsfw:hover .vn-choice-cat{background:#0a0b0e;color:#ff7bb0;}
.vn-choice-btn.tone-nsfw:hover .vn-choice-hint{color:#ffe4ef;}
.vn-choice-btn.tone-nav:hover{background:#00e5ff;color:#0a0b0e;border-color:#000;}
.vn-choice-btn.tone-nav:hover .vn-choice-idx{background:#0a0b0e;color:#00e5ff;}
.vn-choice-btn.tone-nav:hover .vn-choice-cat{background:#0a0b0e;color:#00e5ff;}
.vn-choice-btn.tone-nav:hover .vn-choice-hint{color:#082f49;}
.vn-opt-mode-btn{
  cursor:pointer;border:2px solid #000;border-radius:999px;padding:2px 10px;
  font-size:10.5px;font-weight:900;white-space:nowrap;box-shadow:2px 2px 0 #000;transition:all 0.12s;
  background:#00e5ff;color:#05141a;
}
.vn-opt-mode-btn.replace{background:#2d3140;color:#f1f5f9;border-color:#4b5166;}
.vn-opt-mode-btn.direct{background:#ff2e7e;color:#fff;border-color:#000;}
.vn-opt-mode-btn:hover{filter:brightness(1.08);transform:translateY(-1px);}
.vn-choice-draft{
  flex-shrink:0;background:rgba(10,11,15,0.96);border:2px solid #d8fa00;border-radius:4px 14px 4px 14px;
  padding:7px 10px;display:flex;flex-direction:column;gap:6px;box-shadow:4px 4px 0 #000;
}
.vn-choice-draft-txt{
  font-size:11.5px;line-height:1.45;color:#e5e7eb;max-height:66px;overflow-y:auto;
  white-space:pre-wrap;word-break:break-word;
}
.vn-choice-draft-acts{display:flex;align-items:center;justify-content:space-between;gap:6px;}
.vn-choice-draft-cnt{font-size:10.5px;font-weight:900;color:#00e5ff;}
.vn-choice-draft-btns{display:flex;align-items:center;gap:5px;}
.vn-dbtn{
  cursor:pointer;border:1.5px solid #353948;border-radius:999px;padding:3px 9px;
  font-size:10.5px;font-weight:900;background:#1a1c26;color:#e5e7eb;transition:all 0.12s;
}
.vn-dbtn:hover{border-color:#d8fa00;color:#d8fa00;}
.vn-dbtn.send{background:#d8fa00;color:#0a0b0e;border-color:#000;box-shadow:2px 2px 0 #000;}
.vn-dbtn.send:hover{background:#eeff55;color:#0a0b0e;}

/* 底部《绝区零》实机高对比厚黑框体 + 贴纸式高反差角色名牌 + 底部简洁磁带机风控件 */
.vn-dock{
  position:relative;z-index:22;width:100%;padding:0 20px max(14px, env(safe-area-inset-bottom));
  transition:opacity 0.22s ease, transform 0.22s ease;
}
.vn-root.ui-hidden .vn-dock{opacity:0;pointer-events:none;transform:translateY(24px);}
.vn-box-shell{position:relative;max-width:1080px;margin:0 auto;}

.vn-speaker-row{
  display:flex;align-items:flex-end;justify-content:space-between;gap:10px;
  margin-bottom:-13px;padding:0 18px 0 22px;position:relative;z-index:8;
}
/* 绝区零标志性贴纸风双色名字块 */
.vn-nameplate{
  display:inline-flex;align-items:center;
  background:#0a0b0e;color:#0a0b0e;
  border:3px solid #000;border-radius:6px 14px 4px 4px;
  padding:0;overflow:hidden;transform:skewX(-10deg);
  box-shadow:5px 5px 0 #000, 0 0 0 2px #f5f6fa;
}
.vn-nameplate > span{
  display:inline-flex;align-items:center;gap:0;
}
.vn-sp-name{
  display:inline-block;padding:5px 18px 5px 16px;
  background:var(--sp-bg, #d8fa00);color:#0a0b0e;
  font-size:17px;font-weight:900;font-style:italic;letter-spacing:0.04em;
}
.vn-sp-name-inner{display:inline-block;transform:skewX(10deg);}
.vn-sp-fac{
  display:inline-block;padding:5px 11px;background:#14161e;color:#f5f6fa;
  font-size:11px;font-weight:900;letter-spacing:0.04em;border-left:2.5px solid #000;
}
.vn-sp-mood{
  display:inline-block;padding:5px 11px;background:#222531;color:#d8fa00;
  font-size:11px;font-weight:800;border-left:2px solid #000;
  max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:top;
}
.vn-nameplate.narration{
  box-shadow:4px 4px 0 #000, 0 0 0 2px #44495a;
}
.vn-nameplate.narration .vn-sp-name{
  background:#232632;color:#d1d5db;font-size:13.5px;padding:4px 14px;
}

.vn-progress-chip{
  background:#0a0b0e;border:2px solid #353948;border-radius:4px 10px 4px 4px;
  padding:3px 11px;font-size:11px;font-weight:900;font-style:italic;color:#d8fa00;
  letter-spacing:0.06em;box-shadow:3px 3px 0 #000;margin-bottom:4px;
}

/* 主黑盒子：经典绝区零不对称圆角 + 粗黑双边 + 顶部工业斜杠条 */
.vn-dialog{
  position:relative;overflow:hidden;
  background:
    repeating-linear-gradient(-45deg, rgba(255,255,255,0.015) 0 10px, transparent 10px 20px),
    linear-gradient(180deg, rgba(13,14,19,0.97) 0%, rgba(8,9,12,0.99) 100%);
  border:3.5px solid #000;
  box-shadow:0 0 0 2px #3c4050, 8px 8px 0 #000, 0 18px 42px rgba(0,0,0,0.88);
  border-radius:4px 28px 28px 28px;
  padding:24px 26px 12px;cursor:pointer;
}
.vn-dialog::before{
  content:"";position:absolute;top:0;right:0;width:130px;height:6px;pointer-events:none;
  background:repeating-linear-gradient(-45deg, #d8fa00 0 8px, #0a0b0e 8px 16px);
}
.vn-text{
  min-height:84px;max-height:152px;overflow-y:auto;
  font-size:17px;line-height:1.74;font-weight:600;color:#ffffff;letter-spacing:0.02em;
  white-space:pre-wrap;word-break:break-word;user-select:text;padding-right:6px;
}
.vn-text::-webkit-scrollbar{width:5px;}
.vn-text::-webkit-scrollbar-thumb{background:#d8fa00;border-radius:999px;}
.vn-text.is-quote{color:#ffffff;}
.vn-text.is-narration{color:#cfd5e2;font-weight:500;}
.vn-sub-trans{
  margin-top:8px;padding:6px 10px;border-radius:8px;
  background:rgba(216,250,0,0.06);border-left:3px solid #d8fa00;
  font-size:14.5px;line-height:1.62;font-weight:500;color:#e5e7eb;
  display:flex;align-items:flex-start;gap:7px;
}
.vn-sub-badge{
  flex-shrink:0;margin-top:2px;padding:1px 6px;border-radius:4px;
  background:#d8fa00;color:#0a0b0e;font-size:10px;font-weight:900;letter-spacing:0.04em;
}
@media (max-width:640px){
  .vn-sub-trans{margin-top:6px;padding:5px 8px;font-size:13px;line-height:1.54;}
}
.vn-cursor{
  display:inline-block;width:10px;height:16px;background:#d8fa00;margin-left:4px;vertical-align:middle;
  transform:skewX(-10deg);animation:vnBlink 0.78s infinite;
}
@keyframes vnBlink{0%,49%{opacity:1;}50%,100%{opacity:0;}}

/* 底部控制行：高对比复古录像机按键 */
.vn-ctrl-row{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;
  margin-top:12px;padding-top:10px;border-top:2px solid #222530;cursor:default;
}
.vn-ctrl-l,.vn-ctrl-r{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.vn-cbtn{
  cursor:pointer;border:2px solid #2f3342;border-radius:999px;padding:4px 12px;min-height:30px;
  font-size:11.5px;font-weight:900;background:#15171f;color:#e5e7eb;
  display:inline-flex;align-items:center;gap:5px;transition:all 0.13s;
}
.vn-cbtn:hover:not(:disabled){background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-cbtn:disabled{opacity:0.32;cursor:not-allowed;}
.vn-cbtn.on{background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-cbtn.chat-btn{
  background:#d8fa00;color:#0a0b0e;border:2px solid #000;border-radius:999px;padding:4px 14px;font-weight:900;font-style:italic;
  box-shadow:3px 3px 0 #000;
}
.vn-cbtn.chat-btn:hover{background:#ecff4d;color:#0a0b0e;}
.vn-cbtn.opt-btn{
  background:#ff2e7e;color:#fff;border-color:#000;font-weight:900;box-shadow:2px 2px 0 #000;
}
.vn-cbtn.opt-btn:hover{background:#ff5498;color:#fff;}

/* 绝区零标志性右下角跳动继续箭头 */
.vn-next-arrow{
  cursor:pointer;border:2.5px solid #000;border-radius:6px 14px 6px 14px;width:54px;height:32px;
  background:#d8fa00;color:#0a0b0e;font-size:15px;font-weight:900;font-style:italic;letter-spacing:-0.05em;
  display:inline-flex;align-items:center;justify-content:center;
  box-shadow:3px 3px 0 #000;transition:transform 0.12s;
}
.vn-next-arrow:hover{transform:translateX(3px);background:#eeff55;}
.vn-next-arrow.pulse{animation:vnNextBob 1s ease-in-out infinite;}
@keyframes vnNextBob{0%,100%{transform:translateX(0);}50%{transform:translateX(4px);}}

/* 弹层：同样采用绝区零黑底粗白/荧光绿硬框 */
.vn-modal{
  position:absolute;inset:0;z-index:50;background:rgba(5,6,8,0.82);backdrop-filter:blur(4px);
  display:none;align-items:center;justify-content:center;padding:16px;
}
.vn-modal.open{display:flex;}
.vn-sheet{
  width:min(94vw, 760px);max-height:min(82vh, 680px);display:flex;flex-direction:column;
  background:#0e1015;border:3px solid #000;box-shadow:0 0 0 2px #d8fa00, 10px 10px 0 #000;
  border-radius:6px 22px 6px 22px;overflow:hidden;
}
.vn-sheet-hd{
  display:flex;align-items:center;justify-content:space-between;padding:11px 16px;
  background:repeating-linear-gradient(-45deg,#151720 0 10px,#1a1c26 10px 20px);
  border-bottom:2.5px solid #d8fa00;
}
.vn-sheet-title{font-size:14.5px;font-weight:900;font-style:italic;color:#d8fa00;letter-spacing:0.03em;}
.vn-sheet-close{
  cursor:pointer;border:2px solid #000;background:#d8fa00;color:#0a0b0e;border-radius:999px;
  padding:3px 12px;font-size:11.5px;font-weight:900;box-shadow:2px 2px 0 #000;
}
.vn-sheet-body{padding:14px 16px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;}
.vn-hist-item{
  padding:9px 12px;border-radius:4px 12px 4px 12px;background:#161821;border:2px solid #282c3a;cursor:pointer;
  transition:border-color 0.14s, background 0.14s;
}
.vn-hist-item:hover{border-color:#d8fa00;background:#1d202c;}
.vn-hist-item.cur{border-color:#d8fa00;background:rgba(216,250,0,0.08);}
.vn-hist-sp{font-size:12px;font-weight:900;font-style:italic;margin-bottom:3px;color:#d8fa00;}
.vn-hist-txt{font-size:13px;line-height:1.6;color:#e5e7eb;}
.vn-st-card{background:#151720;border:2px solid #282c3a;border-left:4px solid #d8fa00;border-radius:4px 12px 4px 12px;padding:10px 12px;}
.vn-st-k{font-size:11px;font-weight:900;font-style:italic;color:#d8fa00;letter-spacing:0.05em;margin-bottom:4px;}
.vn-st-v{font-size:12.5px;line-height:1.6;color:#f1f5f9;white-space:pre-wrap;word-break:break-word;}
.vn-ta{
  width:100%;min-height:94px;background:#090a0d;color:#f8fafc;border:2px solid #35394a;
  border-radius:4px 14px 4px 14px;padding:10px 12px;font-size:13.5px;line-height:1.55;resize:vertical;outline:none;font-family:inherit;
}
.vn-ta:focus{border-color:#d8fa00;}
.vn-opt-list{display:flex;flex-direction:column;gap:7px;}
.vn-opt-item{
  cursor:pointer;text-align:left;width:100%;padding:9px 12px;border-radius:4px 12px 4px 12px;
  background:#161821;border:2px solid #313548;color:#f1f5f9;font-size:13px;line-height:1.45;font-weight:800;
  transition:all 0.13s;
}
.vn-opt-item:hover{border-color:#000;background:#d8fa00;color:#0a0b0e;transform:translateX(4px);}
.vn-opt-item.nsfw{border-color:#ff2e7e;}
.vn-opt-item.nsfw:hover{background:#ff2e7e;color:#fff;border-color:#000;}
.vn-gen-banner{
  position:absolute;top:58px;left:50%;transform:translateX(-50%);z-index:45;
  background:#d8fa00;color:#000;border:2.5px solid #000;border-radius:4px 12px 4px 12px;
  padding:5px 16px;font-size:12px;font-weight:900;font-style:italic;display:none;align-items:center;gap:8px;
  box-shadow:5px 5px 0 #000;
}
.vn-gen-banner.show{display:inline-flex;}
.vn-spin{
  width:12px;height:12px;border:2.5px solid #000;border-top-color:transparent;border-radius:50%;
  animation:vnSpin 0.7s linear infinite;
}
@keyframes vnSpin{to{transform:rotate(360deg);}}
.vn-set-group{background:#151720;border:2px solid #2a2e3c;border-radius:4px 14px 4px 14px;padding:11px 13px;display:flex;flex-direction:column;gap:8px;}
.vn-set-lbl{font-size:12.5px;font-weight:900;font-style:italic;color:#d8fa00;display:flex;align-items:center;justify-content:space-between;gap:8px;}
.vn-set-hint{font-size:11.5px;color:#9ca3af;line-height:1.5;}
.vn-inp{width:100%;background:#090a0d;color:#f8fafc;border:2px solid #35394a;border-radius:4px 10px 4px 10px;padding:8px 11px;font-size:13px;font-family:ui-monospace,Consolas,monospace;outline:none;}
.vn-inp:focus{border-color:#d8fa00;}
.vn-chip-row{display:flex;flex-wrap:wrap;gap:6px;}
.vn-chip{cursor:pointer;border:1.5px solid #3c4154;background:#1e212c;color:#e2e8f0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;transition:all 0.12s;}
.vn-chip:hover{background:#d8fa00;color:#0a0b0e;border-color:#000;}
.vn-chk-row{display:flex;align-items:center;gap:8px;font-size:12px;color:#e5e7eb;cursor:pointer;}
.vn-chk-row input{accent-color:#d8fa00;width:15px;height:15px;cursor:pointer;}
.vn-preview-box{background:#090a0d;border:1.5px dashed #3a3f52;border-radius:8px;padding:9px 11px;font-size:12px;line-height:1.55;color:#cbd5e1;max-height:130px;overflow-y:auto;white-space:pre-wrap;word-break:break-word;}
.vn-preview-tag{display:inline-block;font-size:10.5px;font-weight:900;padding:1px 7px;border-radius:4px;background:#d8fa00;color:#0a0b0e;margin-left:6px;}
.vn-toast{
  position:absolute;bottom:195px;left:50%;transform:translateX(-50%);z-index:60;
  background:#0a0b0e;color:#d8fa00;border:2px solid #d8fa00;border-radius:4px 12px 4px 12px;
  padding:6px 16px;font-size:12px;font-weight:900;font-style:italic;display:none;pointer-events:none;
  box-shadow:4px 4px 0 #000;
}
@media (max-width: 720px){
  .vn-topbar-wrap{flex-direction:column;align-items:stretch;gap:5px;padding:max(8px, calc(env(safe-area-inset-top) + 4px)) 10px 2px;}
  .vn-top-left{max-width:100%;gap:5px;flex-wrap:nowrap;}
  .vn-loc-plate{padding:3px 9px 3px 7px;flex:1 1 auto;}
  .vn-loc-rec{font-size:9px;padding:1px 5px;}
  .vn-loc-txt{font-size:11px;}
  .vn-floor-sel{padding:3px 7px;font-size:11px;}
  .vn-topbar{padding:3px 5px;gap:4px;}
  .vn-tbtn{padding:3px 8px;font-size:10.5px;min-height:25px;}
  .vn-stage{padding:4px 8px 6px;}
  .vn-sprites{gap:8px;padding:2px 0;}
  .vn-card{
    border-width:3px;outline-width:2px;outline-offset:-5px;
    box-shadow:5px 5px 0 #000, 0 12px 24px rgba(0,0,0,0.7);
    transform:skewX(-1.2deg);border-radius:4px 16px 4px 16px;
  }
  .vn-card.speaking{transform:skewX(-1.2deg) translateY(-5px) scale(1.02);}
  .vn-card.dimmed{transform:skewX(-1.2deg) scale(0.95);}
  .vn-card-img{width:103%;margin-left:-1.5%;transform:skewX(1.2deg);}
  .vn-card-bar{padding:18px 8px 7px;transform:skewX(1.2deg);}
  .vn-card-nm{font-size:13px;}
  .vn-card-stat{font-size:9.5px;padding:1px 5px;}
  .vn-card-tag{top:5px;left:5px;font-size:9px;padding:1px 5px;}
  .vn-card-tier{top:5px;right:5px;font-size:9px;padding:1px 5px;}
  .vn-sprites.cnt-1 .vn-card{height:min(100%, 460px);width:auto;max-width:78vw;}
  .vn-sprites.cnt-2 .vn-card{height:min(100%, 360px);width:auto;max-width:47vw;}
  .vn-sprites.cnt-3 .vn-card{height:min(100%, 285px);width:auto;max-width:31vw;}
  .vn-sprites.cnt-3 .vn-card-stat{display:none;}
  .vn-choice-stack{right:10px;bottom:8px;width:calc(100% - 20px);}
  .vn-dock{padding:0 9px max(8px, env(safe-area-inset-bottom));}
  .vn-speaker-row{padding:0 8px;margin-bottom:-10px;}
  .vn-sp-name{font-size:14px;padding:3px 12px;}
  .vn-sp-fac,.vn-sp-mood{font-size:10px;padding:3px 7px;}
  .vn-progress-chip{font-size:10px;padding:2px 8px;}
  .vn-dialog{padding:17px 13px 8px;border-radius:4px 18px 18px 18px;box-shadow:0 0 0 2px #3c4050, 5px 5px 0 #000;}
  .vn-text{font-size:14.5px;line-height:1.62;min-height:66px;max-height:112px;}
  .vn-ctrl-row{margin-top:8px;padding-top:7px;gap:5px;}
  .vn-ctrl-l,.vn-ctrl-r{gap:4px;}
  .vn-cbtn{padding:3px 7px;font-size:10.5px;min-height:26px;}
  .vn-cbtn.chat-btn{padding:3px 10px;}
  .vn-next-arrow{width:46px;height:27px;font-size:13px;}
}

/* ============================================================================
   v1.4.3.3 Galgame 剧场全面升级样式：柔焦氛围底 / 时段光晕 / 全屏 Event CG /
   地点转场横幅 / 专属CG解锁条 / 情绪微动效 / 回看圆徽 / 句尾选项浮现
   ============================================================================ */
.vn-bg-img{
  transition:opacity 0.55s ease, filter 0.45s ease, transform 0.65s ease;
}
.vn-bg-img.ambient{
  filter:blur(26px) saturate(1.26) brightness(0.42) contrast(1.06);
  transform:scale(1.14);
}
.vn-root.event-cg-mode .vn-bg-img.ambient{
  filter:blur(30px) saturate(1.22) brightness(0.34);
  transform:scale(1.16);
}
/* 时段色温氛围光晕 */
.vn-bg-mood{
  position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;
  transition:opacity 0.6s ease, background 0.6s ease;
}
.vn-bg-mood.active{opacity:1;}
.vn-bg-mood[data-mood="morning"]{
  background:radial-gradient(ellipse at 72% 18%, rgba(125,211,252,0.18), transparent 55%),
             linear-gradient(180deg, rgba(254,240,138,0.10) 0%, rgba(15,23,42,0.22) 100%);
}
.vn-bg-mood[data-mood="day"]{
  background:radial-gradient(ellipse at 50% 10%, rgba(216,250,0,0.09), transparent 58%);
}
.vn-bg-mood[data-mood="dusk"]{
  background:radial-gradient(ellipse at 25% 22%, rgba(251,146,60,0.24), transparent 56%),
             linear-gradient(180deg, rgba(244,63,94,0.12) 0%, rgba(15,10,24,0.34) 100%);
}
.vn-bg-mood[data-mood="night"]{
  background:radial-gradient(ellipse at 80% 15%, rgba(56,189,248,0.16), transparent 50%),
             radial-gradient(ellipse at 18% 75%, rgba(168,85,247,0.16), transparent 52%),
             linear-gradient(180deg, rgba(7,10,25,0.28) 0%, rgba(5,6,14,0.45) 100%);
}
.vn-bg-mood[data-mood="intimate"]{
  background:radial-gradient(ellipse at 50% 42%, rgba(255,46,126,0.20), transparent 60%),
             radial-gradient(ellipse at 20% 80%, rgba(192,38,211,0.18), transparent 55%);
}

/* 害羞 / 动情 / 高失衡心跳粉红暗角 */
.vn-vignette-hot{
  position:absolute;inset:0;z-index:12;pointer-events:none;opacity:0;
  transition:opacity 0.5s ease;
  box-shadow:inset 0 0 95px rgba(255,46,126,0.46), inset 0 0 180px rgba(255,46,126,0.20);
}
.vn-vignette-hot.on{
  opacity:1;
  animation:vnHotPulse 2.2s ease-in-out infinite;
}
@keyframes vnHotPulse{
  0%,100%{opacity:0.52;}
  50%{opacity:0.96;}
}

/* 高潮 / 爆发柔白高光闪 */
.vn-fx-flash{
  position:absolute;inset:0;z-index:45;pointer-events:none;opacity:0;
  background:radial-gradient(circle at 50% 46%, rgba(255,255,255,0.88) 0%, rgba(255,214,235,0.52) 55%, rgba(255,255,255,0.15) 100%);
}
.vn-fx-flash.fire{animation:vnFlashBurst 0.56s cubic-bezier(.16,.84,.44,1) forwards;}
@keyframes vnFlashBurst{
  0%{opacity:0;}
  16%{opacity:0.78;}
  100%{opacity:0;}
}

/* 镜头轻微震屏 */
.vn-root.fx-shake .vn-stage,
.vn-root.fx-shake .vn-cg-stage{
  animation:vnStageShake 0.34s cubic-bezier(.36,.07,.19,.97) both;
}
@keyframes vnStageShake{
  0%,100%{transform:translate3d(0,0,0);}
  20%{transform:translate3d(-5px,2px,0);}
  40%{transform:translate3d(5px,-3px,0);}
  60%{transform:translate3d(-4px,-1px,0);}
  80%{transform:translate3d(3px,2px,0);}
}

/* 角色发言切换轻弹动画 */
.vn-card.vn-anim-hop{
  animation:vnCardHop 0.32s cubic-bezier(.22,1,.36,1);
}
@keyframes vnCardHop{
  0%{transform:skewX(-2.5deg) translateY(-2px) scale(1.01);}
  45%{transform:skewX(-2.5deg) translateY(-16px) scale(1.06);}
  100%{transform:skewX(-2.5deg) translateY(-10px) scale(1.045);}
}

/* 图片切镜平滑淡入 */
.vn-card-img.fade-in{
  animation:vnImgFade 0.32s ease-out;
}
@keyframes vnImgFade{
  from{opacity:0.25;transform:skewX(2.5deg) scale(1.025);}
  to{opacity:1;transform:skewX(2.5deg) scale(1);}
}
.vn-cg-img.fade-in{
  animation:vnCgImgFade 0.38s ease-out;
}
@keyframes vnCgImgFade{
  from{opacity:0.18;transform:scale(1.03);}
  to{opacity:1;transform:scale(1);}
}

/* 地点 / 时间 ZZZ 斜切转场横幅 (Eyecatch) */
.vn-eyecatch{
  position:absolute;left:18px;top:106px;z-index:34;pointer-events:none;
  display:flex;align-items:center;gap:10px;max-width:min(520px, 86vw);
  padding:8px 16px 8px 12px;
  background:linear-gradient(120deg, rgba(10,11,16,0.94) 0%, rgba(20,23,33,0.92) 100%);
  border:2.5px solid #000;border-left:6px solid #d8fa00;
  border-radius:4px 16px 4px 16px;
  box-shadow:6px 6px 0 #000, 0 12px 28px rgba(0,0,0,0.65);
  transform:translateX(-120%) skewX(-4deg);opacity:0;
  transition:transform 0.36s cubic-bezier(.18,.89,.32,1.15), opacity 0.32s ease;
}
.vn-eyecatch.show{transform:translateX(0) skewX(-4deg);opacity:1;}
.vn-eyecatch-inner{transform:skewX(4deg);display:flex;align-items:center;gap:9px;min-width:0;}
.vn-eyecatch-tag{
  font-size:10px;font-weight:900;font-style:italic;letter-spacing:0.08em;
  background:#d8fa00;color:#0a0b0e;padding:2px 7px;border-radius:3px;flex-shrink:0;
}
.vn-eyecatch-loc{
  font-size:13.5px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
.vn-eyecatch-time{
  font-size:11px;font-weight:800;color:#94a3b8;padding-left:8px;border-left:1.5px solid rgba(255,255,255,0.18);
  white-space:nowrap;flex-shrink:0;
}

/* 专属 Event CG 解锁闪条 */
.vn-cg-unlock{
  position:absolute;right:18px;top:66px;z-index:34;pointer-events:none;
  display:flex;align-items:center;gap:8px;max-width:min(360px, 82vw);
  padding:7px 14px;
  background:linear-gradient(120deg, rgba(255,46,126,0.95) 0%, rgba(168,28,110,0.94) 100%);
  border:2.5px solid #000;border-radius:14px 4px 14px 4px;
  box-shadow:5px 5px 0 #000, 0 0 22px rgba(255,46,126,0.55);
  transform:translateX(120%);opacity:0;
  transition:transform 0.36s cubic-bezier(.18,.89,.32,1.15), opacity 0.3s ease;
}
.vn-cg-unlock.show{transform:translateX(0);opacity:1;}
.vn-cg-unlock-badge{
  font-size:10px;font-weight:900;font-style:italic;background:#0a0b0e;color:#d8fa00;
  padding:2px 6px;border-radius:3px;letter-spacing:0.06em;flex-shrink:0;
}
.vn-cg-unlock-txt{
  font-size:12.5px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  text-shadow:1px 1px 0 #000;
}

/* 全屏 Event CG 铺满舞台 */
.vn-cg-stage{
  position:absolute;inset:0;z-index:9;display:none;align-items:center;justify-content:center;
  overflow:hidden;cursor:pointer;
}
.vn-root.event-cg-mode .vn-cg-stage{display:flex;}
.vn-root.event-cg-mode .vn-stage{pointer-events:none;}
.vn-root.event-cg-mode .vn-choice-stack{pointer-events:auto;}
.vn-root.event-cg-mode .vn-sprites{opacity:0;pointer-events:none;transform:scale(0.96);transition:opacity 0.25s ease, transform 0.25s ease;}
.vn-root.event-cg-mode .vn-dock{
  background:linear-gradient(180deg, rgba(8,9,13,0) 0%, rgba(8,9,13,0.48) 100%);
}
.vn-root.event-cg-mode .vn-dialog{
  background:rgba(12,13,18,0.80);backdrop-filter:blur(8px);
}
.vn-cg-img{
  width:100%;height:100%;object-fit:contain;object-position:center center;display:block;
  filter:drop-shadow(0 0 36px rgba(0,0,0,0.85));
  transition:transform 0.45s ease;
}
.vn-root.event-cg-mode.ui-hidden .vn-cg-bar{opacity:0;pointer-events:none;}
.vn-cg-bar{
  position:absolute;left:18px;top:62px;z-index:16;
  display:flex;align-items:center;gap:6px;flex-wrap:wrap;max-width:min(680px, calc(100vw - 36px));
  background:rgba(10,11,15,0.84);backdrop-filter:blur(8px);
  border:2px solid #2b2f3c;border-left:4px solid #ff2e7e;border-radius:10px;
  padding:5px 9px;box-shadow:4px 4px 0 #000;
  transition:opacity 0.2s ease;
}
.vn-cg-bar-nm{
  font-size:12px;font-weight:900;font-style:italic;color:#fff;padding-right:6px;
  border-right:1.5px solid rgba(255,255,255,0.16);white-space:nowrap;
}
.vn-cg-bar-btn{
  cursor:pointer;border:1.5px solid #000;background:#191c26;color:#e2e8f0;
  border-radius:5px;padding:2px 8px;font-size:10.5px;font-weight:900;transition:all 0.12s;
}
.vn-cg-bar-btn:hover{background:#ff2e7e;color:#fff;}
.vn-cg-bar-btn.active{background:#ff2e7e;color:#fff;box-shadow:2px 2px 0 #000;}
.vn-cg-bar-btn.sfw.active{background:#d8fa00;color:#0a0b0e;}
.vn-cg-bar-btn.util{background:#0f172a;color:#38bdf8;border-color:#1e293b;}
.vn-cg-bar-btn.util:hover{background:#0284c7;color:#fff;}
.vn-cg-bar-btn.lock-tag{background:rgba(216,250,0,0.16);color:#d8fa00;border-color:rgba(216,250,0,0.45);}

/* 句尾选项浮现聚光动效 */
.vn-choice-stack.at-end{
  animation:vnChoiceFinale 0.34s cubic-bezier(.18,.89,.32,1.15);
}
@keyframes vnChoiceFinale{
  from{opacity:0;transform:translateY(18px) scale(0.97);}
  to{opacity:1;transform:translateY(0) scale(1);}
}

/* 回看弹窗角色圆徽与神态标签 */
.vn-hist-head{display:flex;align-items:center;gap:8px;margin-bottom:5px;}
.vn-hist-av{
  width:24px;height:24px;border-radius:50%;overflow:hidden;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:900;color:#0a0b0e;border:1.5px solid #000;
}
.vn-hist-av img{width:100%;height:100%;object-fit:cover;display:block;}
.vn-hist-mood{
  font-size:10px;font-weight:800;color:#d8fa00;background:rgba(216,250,0,0.12);
  border:1px solid rgba(216,250,0,0.32);border-radius:999px;padding:1px 7px;
}

/* 快进按钮激活态 */
.vn-cbtn.skip-on{
  background:#ff2e7e!important;color:#fff!important;border-color:#000!important;
  box-shadow:0 0 12px rgba(255,46,126,0.5)!important;
}

@media (max-width: 720px){
  .vn-eyecatch{left:10px;top:98px;padding:6px 11px 6px 9px;}
  .vn-eyecatch-loc{font-size:12px;}
  .vn-cg-unlock{right:10px;top:98px;padding:5px 10px;}
  .vn-cg-bar{left:8px;top:96px;bottom:auto;max-width:calc(100vw - 16px);padding:4px 7px;gap:4px;}
  .vn-cg-bar-btn{font-size:10px;padding:2px 6px;}
}


/* ============================================================================
   v1.4.3 修复样式：全屏CG顶栏分级（角色行/姿势行/翻页器） + 卡片多图翻页条
   ============================================================================ */
.vn-cg-bar{
  position:absolute;left:18px;top:62px;z-index:16;
  display:flex;flex-direction:column;gap:6px;max-width:min(760px, calc(100vw - 36px));
  background:rgba(10,11,16,0.88);backdrop-filter:blur(10px);
  border:2px solid #2b2f3c;border-left:4px solid #d8fa00;border-radius:12px;
  padding:7px 10px;box-shadow:5px 5px 0 #000, 0 10px 26px rgba(0,0,0,0.65);
  transition:opacity 0.2s ease;
}
.vn-cg-row{
  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
}
.vn-cg-row-pose{
  padding-top:6px;border-top:1px dashed rgba(255,255,255,0.13);
}
.vn-cg-group{
  display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0;
}
.vn-cg-sec-lbl{
  font-size:10px;font-weight:900;letter-spacing:0.06em;padding:2px 6px;border-radius:4px;
  flex-shrink:0;text-transform:uppercase;
}
.vn-cg-sec-lbl.ag{background:rgba(216,250,0,0.16);color:#d8fa00;border:1px solid rgba(216,250,0,0.42);}
.vn-cg-sec-lbl.ps{background:rgba(255,46,126,0.16);color:#ff6ba4;border:1px solid rgba(255,46,126,0.42);}
.vn-cg-agent-btn{
  cursor:pointer;display:inline-flex;align-items:center;gap:5px;
  border:1.5px solid #353a4a;background:#141722;color:#e2e8f0;
  border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:900;font-style:italic;
  transition:all 0.14s;
}
.vn-cg-agent-btn:hover{border-color:#d8fa00;color:#fff;}
.vn-cg-agent-btn.active{
  background:#d8fa00;color:#0a0b0e;border-color:#000;
  box-shadow:2px 2px 0 #000;
}
.vn-cg-agent-dot{
  width:7px;height:7px;border-radius:50%;flex-shrink:0;border:1px solid rgba(0,0,0,0.55);
}
.vn-cg-tools{
  display:flex;align-items:center;gap:5px;flex-shrink:0;margin-left:auto;
}
.vn-cg-bar-btn.special{
  border-color:rgba(255,46,126,0.55);color:#ffd1e6;background:rgba(255,46,126,0.12);
}
.vn-cg-bar-btn.special.active{
  background:linear-gradient(120deg,#ff2e7e,#d946ef);color:#fff;border-color:#000;
}
.vn-pose-cnt{
  display:inline-block;margin-left:3px;padding:0 4px;border-radius:999px;
  font-size:9px;font-weight:900;background:rgba(0,0,0,0.42);color:#d8fa00;line-height:1.35;
}
.vn-cg-bar-btn.active .vn-pose-cnt,
.vn-pose-btn.active .vn-pose-cnt{
  background:rgba(0,0,0,0.35);color:#fff;
}
.vn-cg-bar-btn.sfw.active .vn-pose-cnt,
.vn-pose-btn.sfw.active .vn-pose-cnt{
  background:rgba(0,0,0,0.22);color:#0a0b0e;
}
.vn-cg-pager{
  display:inline-flex;align-items:center;gap:4px;margin-left:auto;
  background:rgba(0,229,255,0.10);border:1.5px solid rgba(0,229,255,0.42);
  border-radius:999px;padding:2px 5px;flex-shrink:0;
}
.vn-cg-pg-btn{
  cursor:pointer;width:22px;height:20px;border-radius:999px;border:1px solid #000;
  background:#0f172a;color:#00e5ff;font-size:12px;font-weight:900;line-height:1;
  display:inline-flex;align-items:center;justify-content:center;padding:0;transition:all 0.12s;
}
.vn-cg-pg-btn:hover{background:#00e5ff;color:#0a0b0e;}
.vn-cg-pg-txt{
  font-size:10.5px;font-weight:900;color:#e0f2fe;padding:0 4px;white-space:nowrap;
  font-variant-numeric:tabular-nums;
}

/* 卡片模式多图翻页条 */
.vn-card-pager{
  display:flex;align-items:center;justify-content:space-between;gap:6px;
  background:rgba(10,12,18,0.88);border:1.5px solid rgba(0,229,255,0.42);
  border-radius:6px;padding:2px 5px;
}
.vn-card-pg-btn{
  cursor:pointer;border:1px solid #000;background:#162033;color:#00e5ff;
  border-radius:4px;padding:1px 7px;font-size:10.5px;font-weight:900;transition:all 0.12s;
}
.vn-card-pg-btn:hover{background:#00e5ff;color:#0a0b0e;}
.vn-card-pg-info{
  font-size:10px;font-weight:900;color:#e2e8f0;white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis;font-variant-numeric:tabular-nums;
}
.vn-pose-btn.special{
  border-color:rgba(255,46,126,0.55);color:#ffd1e6;background:rgba(255,46,126,0.14);
}
.vn-pose-btn.special.active{
  background:linear-gradient(120deg,#ff2e7e,#d946ef);color:#fff;
}

/* 桌面端默认隐藏手机专属触发件，.vn-mob-tray 用 display:contents 零侵入保留桌面原排布 */
.vn-cg-mob-head{display:none;}
.vn-cbtn.mob-more-btn{display:none;}
.vn-mob-tray{display:contents;}

@media (max-width: 720px){
  /* 1. 手机端单行极简顶栏 + 退出键常驻右侧 */
  .vn-topbar-wrap{
    flex-direction:row;align-items:center;flex-wrap:nowrap;gap:5px;
    padding:max(6px, calc(env(safe-area-inset-top) + 2px)) 8px 2px;
  }
  .vn-loc-plate{display:none!important;}
  .vn-top-left{flex:0 0 auto;max-width:none;gap:4px;flex-wrap:nowrap;}
  .vn-floor-sel{padding:3px 6px;font-size:11px;max-width:74px;}
  .vn-topbar{
    flex:1 1 auto;min-width:0;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;
    -webkit-overflow-scrolling:touch;scrollbar-width:none;padding:2px 4px;gap:4px;
  }
  .vn-topbar::-webkit-scrollbar{display:none;}
  .vn-tbtn{padding:3px 7px;font-size:10.5px;min-height:26px;flex-shrink:0;}
  #vn-btn-exit{
    position:sticky;right:0;z-index:2;
    box-shadow:-6px 0 10px rgba(10,11,15,0.92);
  }

  /* 2. 手机端全屏 CG 保头构图 + 默认折叠为左上角单行 30px 迷你药丸（彻底不挡脸） */
  .vn-cg-img{
    width:100%;height:100%;object-fit:cover;object-position:center 14%;
  }
  .vn-cg-bar{
    left:8px;top:max(46px, calc(env(safe-area-inset-top) + 42px));bottom:auto;
    max-width:calc(100vw - 16px);padding:4px 6px;gap:5px;
    background:rgba(12,13,19,0.78);backdrop-filter:blur(8px);
  }
  .vn-cg-mob-head{
    display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:nowrap;
  }
  .vn-cg-mob-pill{
    cursor:pointer;display:inline-flex;align-items:center;gap:5px;min-width:0;
    border:1.5px solid #d8fa00;background:rgba(216,250,0,0.14);color:#f8fafc;
    border-radius:999px;padding:3px 9px;font-size:11px;font-weight:900;white-space:nowrap;
    max-width:54vw;overflow:hidden;text-overflow:ellipsis;
  }
  .vn-cg-mob-pill-txt{overflow:hidden;text-overflow:ellipsis;}
  .vn-cg-mob-caret{color:#d8fa00;font-size:10px;flex-shrink:0;}
  .vn-cg-mob-quick{display:inline-flex;align-items:center;gap:4px;flex-shrink:0;}
  .vn-cg-mob-qbtn{
    cursor:pointer;border:1.5px solid #353a4a;background:#141722;color:#e2e8f0;
    border-radius:999px;padding:2px 7px;font-size:10.5px;font-weight:900;min-height:24px;
    display:inline-flex;align-items:center;justify-content:center;
  }
  .vn-cg-mob-qbtn.lock{border-color:#fbbf24;color:#fde047;background:rgba(251,191,36,0.15);}
  .vn-cg-bar:not(.mob-open) .vn-cg-row{display:none!important;}
  .vn-cg-bar.mob-open{
    width:calc(100vw - 16px);padding:6px 8px;background:rgba(12,13,19,0.94);
  }
  .vn-cg-bar.mob-open .vn-cg-row-top{
    padding-top:5px;border-top:1px dashed rgba(255,255,255,0.14);
  }
  .vn-cg-agent-btn{font-size:10.5px;padding:2px 8px;}

  /* 3. 手机端对话框压薄微透 + 单行高频底栏 + 向上弹出的轻量更多浮层 */
  .vn-dock{padding:0 8px max(6px, env(safe-area-inset-bottom));}
  .vn-speaker-row{padding:0 6px;margin-bottom:-8px;}
  .vn-sp-name{font-size:13px;padding:2px 10px;}
  .vn-sp-fac,.vn-sp-mood{font-size:9.5px;padding:2px 6px;}
  .vn-sp-mood{max-width:140px;}
  .vn-progress-chip{font-size:9.5px;padding:2px 7px;}
  .vn-dialog{
    position:relative;padding:13px 11px 7px;
    background:rgba(14,15,22,0.84);backdrop-filter:blur(8px);
    border-radius:4px 16px 16px 16px;
    box-shadow:0 0 0 2px #3c4050, 4px 4px 0 #000;
  }
  .vn-text{font-size:14px;line-height:1.56;min-height:44px;max-height:22vh;}
  .vn-ctrl-row{
    position:relative;flex-wrap:nowrap;align-items:center;justify-content:space-between;
    margin-top:6px;padding-top:6px;gap:4px;
  }
  .vn-ctrl-l{flex:1 1 auto;min-width:0;flex-wrap:nowrap;gap:4px;overflow-x:auto;scrollbar-width:none;}
  .vn-ctrl-l::-webkit-scrollbar{display:none;}
  .vn-ctrl-r{flex:0 0 auto;flex-wrap:nowrap;gap:4px;}
  .vn-cbtn{padding:3px 7px;font-size:10.5px;min-height:26px;white-space:nowrap;flex-shrink:0;}
  .vn-cbtn.chat-btn{padding:3px 9px;}
  .vn-cbtn.mob-more-btn{display:inline-flex!important;padding:3px 8px;}
  .vn-cbtn.mob-more-btn.on{background:#d8fa00;color:#0a0b0e;border-color:#000;}
  .vn-mob-tray{
    display:none;position:absolute;left:0;right:0;bottom:calc(100% + 6px);z-index:12;
    background:rgba(14,16,24,0.95);border:2px solid #3c4050;border-radius:12px;
    padding:6px 8px;gap:5px;flex-wrap:wrap;align-items:center;justify-content:center;
    box-shadow:0 6px 18px rgba(0,0,0,0.65);backdrop-filter:blur(8px);
  }
  .vn-dialog.mob-more-open .vn-mob-tray{display:flex;}
  .vn-next-arrow{width:44px;height:27px;font-size:13px;flex-shrink:0;}
}

`;

const vnState = {
  open: false,
  mesId: -1,
  cues: [],
  cueIdx: 0,
  typing: false,
  typedLen: 0,
  typeTimer: null,
  autoPlay: false,
  autoTimer: null,
  speedIdx: 1,
  nsfwEnabled: false, // 默认纯 SFW 立绘
  eyecare: false,
  uiHidden: false,
  contentTags: '',        // 手动指定的正文提取标签，如 "<content>" 或 "<content>, <story>"
  stripTags: '',          // 额外要屏蔽剔除的标签，如 "<cot>, <summary>"
  fallbackIfNoTag: true,  // 当该楼层（如开场白）不含指定标签时，自动回退常规正文识别
  bubbleEnabled: true,    // 普通RP模式自动将 ◆ 角色名：「对白」美化为绝区零气泡+SFW小头像
  optionTags: '',         // 自定义行动选项标签（留空=默认识别世界书 <zzz_options>，如 <options>, <choices>）
  choiceStackOpen: false, // 手动展开/收起舞台上的行动选项栏
  choiceDismissedFloor: -999,
  optionMode: 'append',   // 'append'追加叠加(默认防误触) | 'replace'覆盖填入 | 'direct'一键直发
  draftText: '',
  selectedPoses: {},
  selectedPoseIdx: {},
  manualPoseLock: {},
  resolvedUrls: {},
  hasFloorBackdrop: false,
  ambientBlur: true,
  autoFullCg: true,
  autoPose: true,
  fxEnabled: true,
  sfxEnabled: true,
  fullCgMode: false,
  fullCgManual: null,
  fullCgFocusAgent: '',
  cgBarExpanded: false,
  lastEyecatchKey: '',
  lastSpecialCgBanner: '',
  lastSpeaker: '',
  skipMode: false,
  skipTimer: null,
  ctrlSkipHeld: false,
  wheelLockAt: 0,
  activeAgents: [],
  statusFields: null,
  optionsList: [],
  isGenerating: false,
  genStartAt: 0,
  genPollTimer: null,
  genSnapAiId: -1,
  genSnapAiLen: 0,
  lastFloorCount: 0,
  cgUnsub: null,
  returnAfterHub: false,
  savedHubFloor: -1,
  savedHubCueIdx: 0,
  dialogEl: null,
  sr: null
};

const VN_SPEEDS = [
  { label: '慢速', ms: 46, autoWait: 2600 },
  { label: '普通', ms: 24, autoWait: 1900 },
  { label: '快速', ms: 10, autoWait: 1300 },
  { label: '秒出', ms: 0,  autoWait: 1500 }
];

function vnLoadPrefs(){
  try{
    const st = (P && P.localStorage) || window.localStorage;
    const raw = st ? st.getItem(ZZZ_VN_PREFS_KEY) : '';
    if(!raw) return;
    const obj = JSON.parse(raw);
    if(typeof obj.speedIdx === 'number' && obj.speedIdx >= 0 && obj.speedIdx < VN_SPEEDS.length) vnState.speedIdx = obj.speedIdx;
    if(typeof obj.eyecare === 'boolean') vnState.eyecare = obj.eyecare;
    if(typeof obj.contentTags === 'string') vnState.contentTags = obj.contentTags;
    if(typeof obj.stripTags === 'string') vnState.stripTags = obj.stripTags;
    if(typeof obj.fallbackIfNoTag === 'boolean') vnState.fallbackIfNoTag = obj.fallbackIfNoTag;
    if(typeof obj.bubbleEnabled === 'boolean') vnState.bubbleEnabled = obj.bubbleEnabled;
    if(typeof obj.optionTags === 'string') vnState.optionTags = obj.optionTags;
    if(obj.optionMode === 'append' || obj.optionMode === 'replace' || obj.optionMode === 'direct') vnState.optionMode = obj.optionMode;
    if(typeof obj.ambientBlur === 'boolean') vnState.ambientBlur = obj.ambientBlur;
    if(typeof obj.autoFullCg === 'boolean') vnState.autoFullCg = obj.autoFullCg;
    if(typeof obj.autoPose === 'boolean') vnState.autoPose = obj.autoPose;
    if(typeof obj.fxEnabled === 'boolean') vnState.fxEnabled = obj.fxEnabled;
    if(typeof obj.sfxEnabled === 'boolean') vnState.sfxEnabled = obj.sfxEnabled;
  }catch(e){}
}
function vnSavePrefs(){
  try{
    const st = (P && P.localStorage) || window.localStorage;
    if(st) st.setItem(ZZZ_VN_PREFS_KEY, JSON.stringify({
      speedIdx: vnState.speedIdx,
      eyecare: vnState.eyecare,
      contentTags: vnState.contentTags,
      stripTags: vnState.stripTags,
      fallbackIfNoTag: vnState.fallbackIfNoTag,
      bubbleEnabled: vnState.bubbleEnabled,
      optionTags: vnState.optionTags,
      optionMode: vnState.optionMode,
      ambientBlur: vnState.ambientBlur,
      autoFullCg: vnState.autoFullCg,
      autoPose: vnState.autoPose,
      fxEnabled: vnState.fxEnabled,
      sfxEnabled: vnState.sfxEnabled
    }));
  }catch(e){}
}

function vnGetAllFloors(){
  const floorMap = new Map();

  // Source A: ctx.chat (respect live swipes[swipe_id] for floor 0 / swiped messages!)
  try{
    const ctx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(ctx && Array.isArray(ctx.chat) && ctx.chat.length){
      ctx.chat.forEach((m, idx) => {
        if(!m) return;
        let txt = typeof m.mes === 'string' ? m.mes : '';
        if(Array.isArray(m.swipes) && typeof m.swipe_id === 'number' && typeof m.swipes[m.swipe_id] === 'string' && m.swipes[m.swipe_id].trim()){
          // Prefer live swipe text if mes is empty or stale
          if(!txt.trim() || (idx === 0 && m.swipes[m.swipe_id] !== txt)){
            txt = m.swipes[m.swipe_id];
          }
        }
        if(!txt) return;
        if(m.is_system && !/<zzz_status>|\[Location\|/i.test(txt)) return;
        floorMap.set(idx, { id: idx, isUser: !!m.is_user, name: m.name || '', text: txt });
      });
    }
  }catch(e){}

  // Source B: TH.getChatMessages (often most up-to-date right after swipe/greeting switch)
  try{
    if(typeof TH.getChatMessages === 'function'){
      const lastId = (typeof TH.getLastMessageId === 'function') ? TH.getLastMessageId() : Math.max(0, floorMap.size - 1);
      const range = '0-' + Math.max(0, Number.isFinite(Number(lastId)) ? Number(lastId) : 9999);
      let msgs = null;
      try{ msgs = TH.getChatMessages(range, { hide_state: 'all' }); }catch(e1){}
      if(!Array.isArray(msgs) || !msgs.length){
        msgs = TH.getChatMessages(range, { hide_state: 'unhidden' });
      }
      if(Array.isArray(msgs) && msgs.length){
        msgs.forEach((m, i) => {
          if(!m) return;
          const id = m.message_id != null ? Number(m.message_id) : i;
          if(!Number.isFinite(id)) return;
          const txt = typeof m.message === 'string' ? m.message : '';
          if(!txt) return;
          const prev = floorMap.get(id);
          const isUser = m.role === 'user' ? true : (m.role === 'assistant' ? false : (prev ? prev.isUser : false));
          floorMap.set(id, { id, isUser, name: m.name || (prev ? prev.name : ''), text: txt });
        });
      }
    }
  }catch(e){}

  // Source C: Canonical greeting fallback if floor 0 still missing (fresh chat before first render)
  if(!floorMap.has(0)){
    try{
      const canon = zzzGetCanonicalGreetings();
      if(canon && canon.length && canon[0]){
        floorMap.set(0, { id: 0, isUser: false, name: '', text: canon[0] });
      }
    }catch(e){}
  }

  return Array.from(floorMap.values()).sort((a, b) => a.id - b.id);
}

function vnParseTagList(specStr){
  if(!specStr) return [];
  const rawList = String(specStr).split(/[,，;；\n\s]+/).map(x => x.trim()).filter(Boolean);
  const out = [];
  rawList.forEach(item => {
    // Accept "<content>", "</content>", "content", "<content></content>"
    const m = item.match(/^<\/?([^<>\s\/]+)(?:\s[^>]*)?>/);
    const name = (m ? m[1] : item.replace(/[<>/]/g, '')).trim();
    if(name && out.indexOf(name) === -1) out.push(name);
  });
  return out;
}

function vnEscReg(str){
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function vnCleanBuiltInBlocks(txt, stripTagSpec){
  let s = String(txt || '');
  s = zzzStripThinkBlocks(s);
  s = s.replace(/<!--\s*zzz_init:[^>]*-->/gi, '');
  s = s.replace(/<zzz_status\b[^>]*>[\s\S]*?<\/zzz_status>/gi, '');
  s = s.replace(/<zzz_options\b[^>]*>[\s\S]*?<\/zzz_options>/gi, '');
  s = s.replace(/<zzz_status\b[^>]*>[\s\S]*$/gi, '');
  s = s.replace(/<zzz_options\b[^>]*>[\s\S]*$/gi, '');
  const extraStrips = vnParseTagList(stripTagSpec).concat(vnParseTagList(vnState.optionTags));
  extraStrips.forEach(tag => {
    const et = vnEscReg(tag);
    const reClosed = new RegExp('<' + et + '(?:\\s[^>]*)?>[\\s\\S]*?<\\/' + et + '\\s*>', 'gi');
    s = s.replace(reClosed, '');
    const reOpen = new RegExp('<\\/?' + et + '(?:\\s[^>]*)?>', 'gi');
    s = s.replace(reOpen, '');
  });
  s = s.replace(/\n?\s*\[Location\|[\s\S]*$/i, '');
  s = s.replace(/```(?:html|xml|css|js)?[\s\S]*?```/gi, '');
  return s.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

// 反向锚定标签提取：从最后一个闭合标签 </tag> 往前找最近的开标签 <tag>，彻底免疫前文/思维链里的标签泄露
function vnExtractLatestTagPair(text, tag){
  const s = String(text || '');
  if(!s || !tag) return null;
  const et = vnEscReg(tag);
  const openRe = new RegExp('<' + et + '(?:\\s[^<>]*)?>', 'gi');
  const closeRe = new RegExp('<\\/' + et + '\\s*>', 'gi');

  const opens = [];
  let m;
  while((m = openRe.exec(s)) !== null){
    opens.push({ start: m.index, end: m.index + m[0].length });
  }
  const closes = [];
  while((m = closeRe.exec(s)) !== null){
    closes.push({ start: m.index, end: m.index + m[0].length });
  }

  // 1) 主路径：从最后一个 </tag> 往前寻找距离它最近的 <tag>（同时跳过末尾多余重复的孤立 </tag>）
  for(let ci = closes.length - 1; ci >= 0; ci--){
    const closeStart = closes[ci].start;
    let nearestOpen = null;
    for(let oi = opens.length - 1; oi >= 0; oi--){
      if(opens[oi].end <= closeStart){
        nearestOpen = opens[oi];
        break;
      }
    }
    if(!nearestOpen) continue;
    if(ci > 0 && closes[ci - 1].start >= nearestOpen.end) continue;
    const inner = s.slice(nearestOpen.end, closeStart).trim();
    if(inner) return { inner: inner, closed: true };
  }

  // 2) 未闭合兼容（如输出截断）：从最后一个 <tag> 截取到末尾
  for(let oi = opens.length - 1; oi >= 0; oi--){
    const tail = s.slice(opens[oi].end).trim();
    if(tail) return { inner: tail, closed: false };
  }
  return null;
}

function vnExtractNarrativeWithMeta(rawMes, customContentTags, customStripTags, fallbackFlag){
  const src = String(rawMes || '');
  const cTags = vnParseTagList(typeof customContentTags === 'string' ? customContentTags : vnState.contentTags);
  const sSpec = typeof customStripTags === 'string' ? customStripTags : vnState.stripTags;
  const allowFallback = typeof fallbackFlag === 'boolean' ? fallbackFlag : vnState.fallbackIfNoTag;

  if(cTags.length){
    // Strip think blocks first, then match backwards from the last </tag> to its nearest <tag>
    const noThink = zzzStripThinkBlocks(src);
    for(let i = 0; i < cTags.length; i++){
      const tag = cTags[i];
      const hit = vnExtractLatestTagPair(noThink, tag);
      if(hit && hit.inner){
        const cleaned = vnCleanBuiltInBlocks(hit.inner, sSpec);
        if(cleaned){
          return {
            text: cleaned,
            matchedTag: '<' + tag + '>' + (hit.closed ? '' : '（未闭合兼容）'),
            usedFallback: false
          };
        }
      }
    }
    if(!allowFallback){
      return { text: '', matchedTag: '', usedFallback: false };
    }
    return {
      text: vnCleanBuiltInBlocks(src, sSpec),
      matchedTag: '',
      usedFallback: true
    };
  }

  return {
    text: vnCleanBuiltInBlocks(src, sSpec),
    matchedTag: '',
    usedFallback: false
  };
}

function vnExtractNarrativeText(rawMes){
  return vnExtractNarrativeWithMeta(rawMes).text;
}

function vnMatchSpeakerInText(text, candidateAgents){
  if(!text) return '';
  const pool = [];
  (candidateAgents || []).forEach(nm => {
    const r = ROSTER.find(x => x.name === nm);
    if(r) pool.push(r);
  });
  ROSTER.forEach(r => { if(pool.indexOf(r) === -1) pool.push(r); });

  let bestName = '';
  let bestPos = Infinity;
  for(let i = 0; i < pool.length; i++){
    const r = pool[i];
    const terms = [r.name].concat(Array.isArray(r.alias) ? r.alias : []).filter(t => t && (t.length >= 2 || t === '铃' || t === '照' || t === '兰' || t === '蕾'));
    for(let j = 0; j < terms.length; j++){
      const t = terms[j];
      if(t.length === 1 && (candidateAgents || []).indexOf(r.name) === -1) continue;
      const idx = text.indexOf(t);
      if(idx !== -1 && idx < bestPos){
        bestPos = idx;
        bestName = r.name;
      }
    }
  }
  return bestName;
}

const ZZZ_DIALOGUE_LINE_RE = /^\s*[◆◇❖✦]\s*(?:([\s\S]{1,140}?)\s*[：:]\s*|([^\n：:「“『"]{1,140}?)\s*)([「“『"])([\s\S]+)$/;

function zzzSplitHeadAndMood(rawHead){
  const s = String(rawHead || '').replace(/^(?:\*\*|__|\*)+|(?:\*\*|__|\*)+$/g, '').replace(/\*\*/g, '').trim();
  if(!s) return { head: '', mood: '' };
  const closeCh = s.charAt(s.length - 1);
  const pairMap = { '）': '（', ')': '(', '】': '【' };
  const openCh = pairMap[closeCh];
  if(openCh){
    let depth = 0;
    let openIdx = -1;
    for(let i = s.length - 1; i >= 0; i--){
      const ch = s.charAt(i);
      if(ch === closeCh || (closeCh === '）' && ch === ')') || (closeCh === ')' && ch === '）')){
        depth++;
      }else if(ch === openCh || (openCh === '（' && ch === '(') || (openCh === '(' && ch === '（')){
        depth--;
        if(depth === 0){ openIdx = i; break; }
      }
    }
    if(openIdx > 0){
      const sp = s.slice(0, openIdx).replace(/\*\*/g, '').trim();
      const md = s.slice(openIdx + 1, s.length - 1).trim();
      if(sp && md.length <= 120){
        return { head: sp, mood: md };
      }
    }
  }
  return { head: s, mood: '' };
}

function zzzParseStructuredDialogueLine(line){
  let raw = String(line || '').trim();
  if(!raw) return null;
  // Strip outer markdown blockquote / bullet / bold wrappers (e.g. `> ◆ ...`, `**◆ 铃：**「...」`)
  raw = raw.replace(/^(?:[>|｜│┃]+\s*)+/, '').trim();
  raw = raw.replace(/^(?:\*\*|__|\*)+\s*(?=[◆◇❖✦])/, '').trim();
  if(!/^[◆◇❖✦]/.test(raw)) return null;
  // Clean bold markers around colon before opening quote, e.g. `◆ 铃（喘息）：**「…」`
  raw = raw.replace(/([：:])\s*(?:\*\*|__)+\s*(?=[「“『"])/, '$1 ');
  const m = raw.match(ZZZ_DIALOGUE_LINE_RE);
  if(!m) return null;
  const rawHead = (m[1] != null ? m[1] : m[2]) || '';
  const openQ = m[3] || '「';
  let rest = (m[4] || '').trim().replace(/(?:\*\*|__|\*)+\s*$/, '').trim();
  // Strip a single trailing period outside the closing quote (e.g. `「…」.`)
  rest = rest.replace(/[。．.]\s*$/, (hit, off, full) => {
    const prev = off > 0 ? full.charAt(off - 1) : '';
    return /[」”』"]/.test(prev) ? '' : hit;
  }).trim();
  if(!rest) return null;
  const closeQ = rest.charAt(rest.length - 1);
  if(!/[」”』"]/.test(closeQ)) return null;
  // Reject mismatched ASCII quote vs corner quote, while allowing 「/『/“ minor cross-closing
  if(openQ === '"' && closeQ !== '"') return null;
  if(openQ !== '"' && closeQ === '"') return null;
  const quoteBody = rest.slice(0, -1).trim();
  if(!quoteBody) return null;
  // Reject two separate same-type spoken blocks joined by narration in the middle
  if(openQ === '「' && /」[^「]*「/.test(quoteBody)) return null;
  if(openQ === '“' && /”[^“]*“/.test(quoteBody)) return null;

  const splitRes = zzzSplitHeadAndMood(rawHead);
  const head = splitRes.head;
  const mood = splitRes.mood;
  if(!head || head.length > 24) return null;
  const matchedRoster = matchAgentName(head);
  const info = matchedRoster ? ROSTER.find(r => r.name === matchedRoster) : null;
  return {
    rawSpeaker: head,
    speaker: info ? info.name : head,
    rosterName: info ? info.name : '',
    faction: info ? info.f : '',
    color: info ? info.c : '#00e5ff',
    mood: mood,
    quote: quoteBody,
    openQ: openQ,
    closeQ: closeQ
  };
}


const ZZZ_JP_KANA_RE = /[\u3040-\u309f\u30a0-\u30ff]/;
const ZZZ_BARE_QUOTE_LINE_RE = /^\s*([「“『（(])([\s\S]+?)([」”』）)])\s*$/;

function zzzCleanDialogueLinePrefix(line){
  let s = String(line || '').trim();
  // Strip markdown blockquote/pipe/bullet prefixes and outer bold/italic wrappers
  s = s.replace(/^(?:[>|｜│┃]+\s*)+/, '').trim();
  s = s.replace(/^(?:\*\*|__|\*)([\s\S]+)(?:\*\*|__|\*)$/, '$1').trim();
  return s;
}

function zzzExtractBareQuoteLine(line){
  let s = zzzCleanDialogueLinePrefix(line);
  if(!s || /^[◆◇❖✦]/.test(s)) return null;
  // Strip optional translation prefix like 译：/中文：/【译】/JP·译：
  s = s.replace(/^(?:【\s*(?:译|中文|翻译|日译)\s*】|\[\s*(?:译|中文|翻译)\s*\]|(?:JP[·・]?译|中译|译文|译|中文)\s*[:：])\s*/i, '').trim();
  s = s.replace(/^(?:\*\*|__|\*)([\s\S]+)(?:\*\*|__|\*)$/, '$1').trim();
  const m = s.match(ZZZ_BARE_QUOTE_LINE_RE);
  if(!m) return null;
  const openQ = m[1], closeQ = m[3];
  const validPair = (openQ === '「' && closeQ === '」') || (openQ === '『' && closeQ === '』') || (openQ === '“' && closeQ === '”') || (openQ === '（' && closeQ === '）') || (openQ === '(' && closeQ === ')');
  if(!validPair) return null;
  let inner = (m[2] || '').trim();
  if(!inner) return null;
  // Allow nested quotes like 『非公開の極秘ティータイム』 inside 「...」, only reject two separate same-type quotes joined by narration
  if(openQ === '「' && /」[^「]*「/.test(inner)) return null;
  if(openQ === '“' && /”[^“]*“/.test(inner)) return null;
  // If outer was （「...」）, unwrap inner 「...」
  if((openQ === '（' || openQ === '(') && /^「[\s\S]+」$/.test(inner)){
    inner = inner.slice(1, -1).trim();
  }
  return { openQ, quote: inner, closeQ, hasKana: ZZZ_JP_KANA_RE.test(inner) };
}

function zzzIsBilingualPair(primaryQuote, nextLine, expectedSpeaker){
  let bq = zzzExtractBareQuoteLine(nextLine);
  if(!bq && expectedSpeaker){
    const nextStruct = zzzParseStructuredDialogueLine(zzzCleanDialogueLinePrefix(nextLine));
    if(nextStruct && nextStruct.speaker === expectedSpeaker){
      bq = { openQ: nextStruct.openQ, quote: nextStruct.quote, closeQ: nextStruct.closeQ, hasKana: ZZZ_JP_KANA_RE.test(nextStruct.quote) };
    }
  }
  if(!bq) return null;
  const primaryClean = String(primaryQuote || '').trim();
  const primaryHasKana = ZZZ_JP_KANA_RE.test(primaryClean);
  // 1) Pure bilingual pair: one line has Japanese kana and the adjacent line has zero kana
  if(primaryHasKana && !bq.hasKana){
    return { primary: primaryClean, trans: bq.quote, swapped: false };
  }
  if(!primaryHasKana && bq.hasKana){
    return { primary: bq.quote, trans: primaryClean, swapped: true };
  }
  // 2) Tolerant pair: Chinese translation occasionally leaks a few stray kana (e.g. 'っ', 'じゃない') while primary is strongly Japanese
  if(primaryHasKana && bq.hasKana){
    const stat = (str) => {
      const s = String(str || '');
      const kana = (s.match(/[\u3040-\u309f\u30a0-\u30ff]/g) || []).length;
      const han = (s.match(/[\u4e00-\u9fff]/g) || []).length;
      const tot = kana + han;
      return { kana, han, ratio: tot ? (kana / tot) : 0 };
    };
    const isJpCn = (jp, cn) => jp.kana >= 3 && jp.ratio >= 0.35 && (
      (cn.kana === 1 && cn.han >= 2 && cn.ratio <= 0.35) ||
      (cn.han >= 4 && cn.ratio <= 0.22 && cn.ratio < jp.ratio * 0.4)
    );
    const pSt = stat(primaryClean);
    const nSt = stat(bq.quote);
    if(isJpCn(pSt, nSt)) return { primary: primaryClean, trans: bq.quote, swapped: false };
    if(isJpCn(nSt, pSt)) return { primary: bq.quote, trans: primaryClean, swapped: true };
  }
  return null;
}

function vnParseStoryToCues(narrative, activeAgents){
  const cues = [];
  if(!narrative) return [{ speaker: '', faction: '', mood: '', color: '#d8fa00', text: '（当前楼层暂无剧情正文）', isQuote: false }];

  const paras = narrative.split(/\n+/).map(p => p.trim()).filter(Boolean);
  const hasStructured = paras.some(p => !!zzzParseStructuredDialogueLine(p));
  let lastSpeaker = activeAgents.length === 1 ? activeAgents[0] : '';

  function pushChunk(speaker, text, isQuote, mood, customColor, customFaction, subText){
    const clean = text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').trim();
    const cleanSub = subText ? String(subText).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').trim() : '';
    if(!clean) return;
    const info = speaker ? ROSTER.find(r => r.name === speaker) : null;
    const fac = customFaction || (info ? info.f : '');
    const col = customColor || (info ? info.c : '#d8fa00');
    const md = mood || '';
    if(cleanSub || clean.length <= 135){
      cues.push({ speaker: speaker || '', faction: fac, mood: md, color: col, text: clean, subText: cleanSub, isQuote: !!isQuote });
      return;
    }
    const parts = clean.match(/[^。！？!?\n]+[。！？!?…]*[”」』]?/g) || [clean];
    let buf = '';
    parts.forEach(pt => {
      if(buf && (buf.length + pt.length) > 120){
        cues.push({ speaker: speaker || '', faction: fac, mood: md, color: col, text: buf.trim(), subText: '', isQuote: !!isQuote });
        buf = pt;
      }else{
        buf += pt;
      }
    });
    if(buf.trim()){
      cues.push({ speaker: speaker || '', faction: fac, mood: md, color: col, text: buf.trim(), subText: '', isQuote: !!isQuote });
    }
  }

  for(let pi = 0; pi < paras.length; pi++){
    const p = zzzCleanDialogueLinePrefix(paras[pi]);
    if(!p) continue;
    // Priority 1: 100% accurate ZZZ structured dialogue `◆ 角色名（神态）：「对白」` (+ optional next-line bilingual translation)
    const structured = zzzParseStructuredDialogueLine(p);
    if(structured){
      if(structured.rosterName) lastSpeaker = structured.rosterName;
      let mainTxt = '「' + structured.quote + '」';
      let subTxt = '';
      if(pi + 1 < paras.length){
        const bi = zzzIsBilingualPair(structured.quote, paras[pi + 1], structured.speaker);
        if(bi){
          mainTxt = '「' + bi.primary + '」';
          subTxt = '「' + bi.trans + '」';
          pi++;
        }
      }
      pushChunk(
        structured.speaker,
        mainTxt,
        true,
        structured.mood,
        structured.color,
        structured.faction,
        subTxt
      );
      continue;
    }

    // Priority 1.5: Bare bilingual pair `「日语原声」` + next line `「中文译文」` (works even without ◆, even with nested 『...』 or > / | prefix)
    const bareCur = zzzExtractBareQuoteLine(p);
    if(bareCur && pi + 1 < paras.length){
      const biBare = zzzIsBilingualPair(bareCur.quote, paras[pi + 1], lastSpeaker || '');
      if(biBare){
        const sp = lastSpeaker || (activeAgents[0] || '');
        pushChunk(sp, '「' + biBare.primary + '」', true, '', '', '', '「' + biBare.trans + '」');
        pi++;
        continue;
      }
    }

    // If this floor already uses ◆ structured dialogue, any non-◆ paragraph is pure narration!
    if(hasStructured){
      const det = vnMatchSpeakerInText(p, activeAgents);
      if(det) lastSpeaker = det;
      pushChunk('', p, false, '');
      continue;
    }

    // Priority 2: Legacy free-form narration & quoted dialogue fallback (ignore short proper nouns like 「404」/「瑟汐」)
    const rawQuotes = p.match(/[“「『][^”」』]+[”」』]/g) || [];
    const qMatches = rawQuotes.filter(q => {
      const inner = q.slice(1, -1).trim();
      const isCorner = q[0] === '「' || q[0] === '『';
      if(isCorner && inner.length < 9 && !/[，。！？…~—,]/.test(inner)) return false;
      if(inner.length < 5 && !/[！？…~]/.test(inner)) return false;
      return true;
    });
    const outsideQuotes = p.replace(/[“「『][^”」』]+[”」』]/g, ' ');
    const detected = vnMatchSpeakerInText(outsideQuotes, activeAgents) || vnMatchSpeakerInText(p, activeAgents);
    if(qMatches && qMatches.length){
      const sp = detected || lastSpeaker || (activeAgents[0] || '');
      if(sp) lastSpeaker = sp;
      if(p.length <= 145){
        pushChunk(sp, p, true, '');
      }else{
        const segs = p.split(/([“「『][^”」』]+[”」』])/g).filter(x => x && x.trim());
        let curSp = sp;
        segs.forEach(seg => {
          const sTrim = seg.trim();
          if(!sTrim) return;
          const isQ = /^[“「『]/.test(sTrim);
          if(!isQ){
            const sDet = vnMatchSpeakerInText(sTrim, activeAgents);
            if(sDet) curSp = sDet;
            pushChunk('', sTrim, false, '');
          }else{
            if(curSp) lastSpeaker = curSp;
            pushChunk(curSp, sTrim, true, '');
          }
        });
      }
    }else{
      if(detected) lastSpeaker = detected;
      pushChunk('', p, false, '');
    }
  }

  return cues.length ? cues : [{ speaker: '', faction: '', mood: '', color: '#d8fa00', text: narrative, subText: '', isQuote: false }];
}

function vnCleanOptionActionText(raw){
  return String(raw || '')
    .replace(/\s*[\(（][^()（）]*[\)）]\s*$/g, '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function vnExtractOptionsWithMeta(rawMes, customOptTagSpec){
  const src = String(rawMes || '');
  const noThink = zzzStripThinkBlocks(src);
  const customTags = vnParseTagList(typeof customOptTagSpec === 'string' ? customOptTagSpec : vnState.optionTags);
  // Build ordered search list: custom tags first (if any), then built-in <zzz_options>
  const searchTags = customTags.slice();
  if(searchTags.indexOf('zzz_options') === -1) searchTags.push('zzz_options');

  let inner = '';
  let matchedTag = '';

  for(let i = 0; i < searchTags.length; i++){
    const tag = searchTags[i];
    if(tag.toLowerCase() === 'zzz_options'){
      const blk = zzzExtractLatestOptionsFromRaw(noThink);
      if(blk){
        inner = blk.replace(/^<zzz_options[^>]*>/i, '').replace(/<\/zzz_options>$/i, '').trim();
        matchedTag = '<zzz_options>';
        break;
      }
      continue;
    }
    const optHit = vnExtractLatestTagPair(noThink, tag);
    if(optHit && optHit.inner){
      inner = optHit.closed ? optHit.inner : optHit.inner.replace(/<zzz_status[\s\S]*$/i, '').trim();
      matchedTag = '<' + tag + '>' + (optHit.closed ? '' : '（未闭合兼容）');
      break;
    }
  }

  if(!inner) return { items: [], matchedTag: '' };

  // Check if inner uses child XML tags like <option>...</option> / <choice>...</choice> / <item>...</item> / <li>...</li>
  const childLines = [];
  const childRe = /<(?:option|choice|item|li|opt)\b[^>]*>([\s\S]*?)<\/(?:option|choice|item|li|opt)\s*>/gi;
  let cm;
  while((cm = childRe.exec(inner)) !== null){
    const txt = (cm[1] || '').replace(/<[^>]+>/g, '').trim();
    if(txt) childLines.push(txt);
  }

  const rawLines = childLines.length
    ? childLines
    : inner.split(/\n+/).map(l => l.replace(/<[^>]+>/g, '').trim()).filter(l => l && !/^[-=_*]{3,}$/.test(l));

  const items = [];
  rawLines.forEach((line, arrIdx) => {
    // Strip leading numbering: "1. ", "① ", "A. ", "[1] ", "- ", "• "
    const m = line.match(/^(?:(?:\[|\()?([1-9]\d?|[A-Ia-i]|[①-⑨])(?:\]|\)|[\.、:\s])+|\s*[-•*▸◆]\s*)(.+)$/);
    let rest = (m ? m[2] : line).trim();
    if(rest.length < 2) return;
    // Skip pure header lines like "可选行动：" / "请选择："
    if(/^(?:可选行动|行动选项|选项列表|请选择|NEXT\s*ACTION)[：:\s]*$/i.test(rest)) return;

    // Parse 4-part ZZZ format: "[Emoji] 正文 (类别 | 提示)"
    let cat = '', hint = '', emoji = '';
    const metaMatch = rest.match(/[\(（]([^()（）]+)[\)）]\s*$/);
    if(metaMatch){
      const metaInner = metaMatch[1].trim();
      if(/[|｜]/.test(metaInner) || metaInner.length <= 18){
        const parts = metaInner.split(/[|｜]/);
        cat = (parts[0] || '').trim();
        hint = parts.slice(1).join(' · ').trim();
        rest = rest.slice(0, metaMatch.index).trim();
      }
    }
    const emojiMatch = rest.match(/^([\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}][\uFE0F\u200D\u{1F000}-\u{1FAFF}]*)\s*/u);
    if(emojiMatch){
      emoji = emojiMatch[1];
      rest = rest.slice(emojiMatch[0].length).trim();
    }
    const cleanBody = rest.replace(/\*\*([^*]+)\*\*/g, '$1').trim();
    if(cleanBody.length < 2) return;
    const actionText = vnCleanOptionActionText(cleanBody);
    const toneSrc = (cat + ' ' + hint + ' ' + cleanBody);
    let tone = 'sfw';
    if((items.length >= 7 && /移动|快进|转场|离开|次日|过夜|休息/.test(toneSrc)) || /^(?:移动|快进|转场|休息)$/.test(cat)){
      tone = 'nav';
    }else if(/NSFW|主导|侍奉|命门|隐奸|调教|高潮|冲刺|口交|深喉|破防|压迫|背德|情趣|挑逗|反攻|连携|内射|涩|亲吻|揉|摸|脱|按倒|黑丝|耳鳍|耳羽|丝缚/i.test(toneSrc)){
      tone = 'nsfw';
    }
    items.push({
      idx: items.length + 1,
      emoji,
      text: cleanBody,
      actionText: actionText || cleanBody,
      cat,
      hint,
      tone,
      isNsfw: tone === 'nsfw'
    });
  });

  return { items: items.slice(0, 9), matchedTag };
}

function vnExtractOptionsList(rawMes){
  return vnExtractOptionsWithMeta(rawMes).items;
}

function vnParseFloorAgents(fields, narrative){
  const names = [];
  if(fields && fields.Character){
    zzzSplitCharacterSegments(fields.Character, true).forEach(part => {
      const cleaned = part.replace(/[<〈（(【\[].*$/g, '').trim();
      const matched = matchAgentName(cleaned) || matchAgentName(part);
      if(matched && names.indexOf(matched) === -1) names.push(matched);
    });
  }
  if(!names.length && narrative){
    ROSTER.forEach(r => {
      if(names.length >= 3) return;
      if(narrative.indexOf(r.name) !== -1 && names.indexOf(r.name) === -1) names.push(r.name);
    });
  }
  return names.slice(0, 3);
}

function vnIsNsfwPoseKey(pk){
  return typeof pk === 'string' && pk.startsWith('nsfw:');
}

function vnBuildPoseOptions(tab, allowNsfw){
  const opts = [];
  if(!tab) return opts;
  const sfwSubs = zzzSortCgSubKeys(
    Object.keys(tab.sfw || {}).filter(sub => Array.isArray(tab.sfw[sub]) && tab.sfw[sub].length),
    'sfw'
  );

  const hasRichSfw = sfwSubs.length > 1 || sfwSubs.some(s => s === '娇羞' || s === '微乱' || s === '皮肤' || s === '私服');
  if(hasRichSfw){
    sfwSubs.forEach(sub => {
      const arr = tab.sfw[sub];
      const dispLabel = (sub === '默认' || sub === '根目录' || sub === '(默认)') ? '日常' : sub;
      opts.push({
        key: 'sfw:' + sub,
        label: dispLabel,
        sfwSub: dispLabel,
        isNsfw: false,
        isSpecial: false,
        entry: arr[0],
        entries: arr,
        count: arr.length
      });
    });
  }else if(sfwSubs.length === 1){
    const arr = tab.sfw[sfwSubs[0]];
    opts.push({
      key: 'sfw',
      label: 'SFW',
      sfwSub: '日常',
      isNsfw: false,
      isSpecial: false,
      entry: arr[0],
      entries: arr,
      count: arr.length
    });
  }

  if(allowNsfw){
    const nsfwSubs = zzzSortCgSubKeys(
      Object.keys(tab.nsfw || {}).filter(sub => Array.isArray(tab.nsfw[sub]) && tab.nsfw[sub].length),
      'nsfw'
    );
    nsfwSubs.forEach(sub => {
      const arr = tab.nsfw[sub];
      const isSpecial = ZZZ_SPECIAL_NSFW_SET.has(sub);
      opts.push({
        key: 'nsfw:' + sub,
        label: sub,
        isNsfw: true,
        isSpecial,
        entry: arr[0],
        entries: arr,
        count: arr.length
      });
    });
  }
  return opts;
}

function vnGetPoseEntryForAgent(agentName, pose){
  if(!pose) return { entry: null, idx: 0, total: 0 };
  const list = Array.isArray(pose.entries) && pose.entries.length ? pose.entries : (pose.entry ? [pose.entry] : []);
  if(!list.length) return { entry: null, idx: 0, total: 0 };
  const mapKey = agentName + '|' + pose.key;
  let idx = Number(vnState.selectedPoseIdx[mapKey]);
  if(!Number.isFinite(idx) || idx < 0) idx = 0;
  idx = idx % list.length;
  vnState.selectedPoseIdx[mapKey] = idx;
  return { entry: list[idx], idx, total: list.length };
}

function vnStepPoseImageForAgent(agentName, poseKey, total, delta){
  if(!total || total <= 1) return 0;
  const mapKey = agentName + '|' + poseKey;
  const cur = Number(vnState.selectedPoseIdx[mapKey]) || 0;
  const next = (cur + delta + total) % total;
  vnState.selectedPoseIdx[mapKey] = next;
  vnState.manualPoseLock[vnState.mesId + ':' + agentName] = true;
  return next;
}


// ============================================================================
// ZZZ NATIVE RP DIALOGUE BUBBLE ENGINE (v1.3 · 普通RP模式对话气泡美化 + SFW圆头像)
// 零正则注入 · 仅美化 ◆ 角色名（神态）：「对白」 · 自动加载SFW圆头像(无图自动首字圆徽)
// ============================================================================
const ZZZ_BUBBLE_STYLE_ID = 'zzz-rp-dialogue-bubble-style';
const ZZZ_BUBBLE_CSS = `
.zzz-dlg-bubble{
  display:flex!important;align-items:flex-start!important;gap:11px!important;
  margin:10px 0!important;padding:0!important;border:0!important;background:transparent!important;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif!important;
  text-align:left!important;box-sizing:border-box!important;
}
.zzz-dlg-bubble *{box-sizing:border-box!important;}
.zzz-dlg-av{
  width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;
  border-radius:50%!important;overflow:hidden!important;flex-shrink:0!important;margin-top:2px!important;
  border:2.5px solid var(--zzz-accent,#d8fa00)!important;
  box-shadow:0 3px 10px rgba(0,0,0,0.48), 0 0 0 1.5px #000!important;
  background:radial-gradient(circle at 30% 25%, var(--zzz-accent,#d8fa00), #171922 85%)!important;
  display:flex!important;align-items:center!important;justify-content:center!important;
  position:relative!important;cursor:default!important;user-select:none!important;
}
.zzz-dlg-av.has-img{cursor:pointer!important;transition:transform 0.15s ease!important;}
.zzz-dlg-av.has-img:hover{transform:scale(1.08)!important;}
.zzz-dlg-av-init{
  font-size:18px!important;font-weight:900!important;color:#0b0c10!important;
  text-shadow:0 1px 0 rgba(255,255,255,0.45)!important;line-height:1!important;
}
.zzz-dlg-av-img{
  width:100%!important;height:100%!important;object-fit:cover!important;object-position:center 16%!important;
  display:block!important;margin:0!important;padding:0!important;border:0!important;
}
.zzz-dlg-main{flex:1 1 0!important;min-width:0!important;display:flex!important;flex-direction:column!important;gap:4px!important;}
.zzz-dlg-meta{
  display:flex!important;align-items:center!important;flex-wrap:wrap!important;gap:6px!important;line-height:1.2!important;
}
.zzz-dlg-name{
  display:inline-flex!important;align-items:center!important;padding:2px 9px!important;border-radius:7px 3px 7px 3px!important;
  background:var(--zzz-accent,#d8fa00)!important;color:#0a0b0e!important;
  border:1.5px solid #000!important;font-size:12.5px!important;font-weight:900!important;letter-spacing:0.02em!important;
  box-shadow:0 2px 0 #000!important;transform:skewX(-7deg)!important;
}
.zzz-dlg-name > span{transform:skewX(7deg)!important;display:inline-block!important;}
.zzz-dlg-fac{
  font-size:10.5px!important;font-weight:800!important;color:#cbd5e1!important;
  background:rgba(28,31,42,0.92)!important;border:1px solid rgba(255,255,255,0.14)!important;
  padding:1px 7px!important;border-radius:999px!important;
}
.zzz-dlg-mood{
  font-size:10.5px!important;font-weight:700!important;color:var(--zzz-accent,#d8fa00)!important;
  background:rgba(12,13,18,0.78)!important;border:1px solid rgba(255,255,255,0.12)!important;
  padding:2px 8px!important;border-radius:10px!important;
  line-height:1.45!important;max-width:100%!important;word-break:break-word!important;
}
.zzz-dlg-card{
  position:relative!important;
  background:linear-gradient(135deg, rgba(22,24,33,0.94) 0%, rgba(15,16,22,0.96) 100%)!important;
  border:1.5px solid rgba(255,255,255,0.11)!important;
  border-left:3.5px solid var(--zzz-accent,#d8fa00)!important;
  border-radius:4px 18px 4px 18px!important;box-shadow:4px 4px 0 #000,0 5px 16px rgba(0,0,0,0.34)!important;
  padding:9px 14px!important;
  color:#f4f5f8!important;font-size:1em!important;line-height:1.68!important;
  box-shadow:0 5px 16px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.06)!important;
  word-break:break-word!important;
}
.zzz-dlg-quote{color:#ffffff!important;font-weight:500!important;display:block!important;}
.zzz-dlg-trans{
  display:flex!important;align-items:flex-start!important;gap:6px!important;
  margin-top:6px!important;padding-top:6px!important;
  border-top:1px dashed rgba(255,255,255,0.16)!important;
  color:#d6dce8!important;font-size:0.93em!important;line-height:1.58!important;font-weight:400!important;
}
.zzz-dlg-trans-tag{
  flex-shrink:0!important;margin-top:2px!important;padding:0 5px!important;border-radius:4px!important;
  background:rgba(216,250,0,0.16)!important;border:1px solid rgba(216,250,0,0.45)!important;
  color:#d8fa00!important;font-size:10px!important;font-weight:900!important;line-height:1.5!important;
}
@media (max-width: 640px){
  .zzz-dlg-bubble{gap:8px!important;margin:8px 0!important;}
  .zzz-dlg-av{width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important;}
  .zzz-dlg-av-init{font-size:15px!important;}
  .zzz-dlg-card{padding:8px 11px!important;}
}
`;

function zzzEnsureBubbleStyle(){
  if(!D || !D.head) return;
  if(D.getElementById(ZZZ_BUBBLE_STYLE_ID)) return;
  const st = D.createElement('style');
  st.id = ZZZ_BUBBLE_STYLE_ID;
  st.textContent = ZZZ_BUBBLE_CSS;
  D.head.appendChild(st);
}

function zzzGetFirstSfwEntry(rosterName){
  if(!rosterName) return null;
  const tabs = getCgAvailableForAgents([rosterName]);
  const tab = tabs.find(t => t.type === 'single' && t.label === rosterName);
  if(!tab || !tab.sfw) return null;
  const keys = Object.keys(tab.sfw);
  for(let i = 0; i < keys.length; i++){
    const arr = tab.sfw[keys[i]];
    if(arr && arr.length) return arr[0];
  }
  return null;
}

function zzzApplyAvatarImgToEl(avEl, src, displayName, label, isCustom){
  if(!avEl || !src || !avEl.isConnected) return;
  const prevSig = avEl.getAttribute('data-zzz-av-sig') || '';
  const nextSig = (isCustom ? 'C:' : 'S:') + src.slice(0, 64) + ':' + src.length;
  if(prevSig === nextSig && avEl.classList.contains('has-img')) return;
  avEl.setAttribute('data-zzz-av-loaded', '1');
  avEl.setAttribute('data-zzz-av-sig', nextSig);
  avEl.classList.add('has-img');
  avEl.title = `点击查看 ${displayName} ${label}`;
  avEl.innerHTML = '';
  const img = D.createElement('img');
  img.className = 'zzz-dlg-av-img';
  if(isCustom) img.style.objectPosition = 'center center';
  img.src = src;
  img.alt = displayName;
  avEl.appendChild(img);
  avEl.onclick = (e) => {
    e.stopPropagation();
    openCgLightbox(src, displayName, label);
  };
}

function zzzResetAvatarToInit(avEl, displayName){
  if(!avEl || !avEl.isConnected) return;
  avEl.removeAttribute('data-zzz-av-loaded');
  avEl.removeAttribute('data-zzz-av-sig');
  avEl.classList.remove('has-img');
  avEl.title = '';
  avEl.onclick = null;
  avEl.innerHTML = '';
  const initSpan = D.createElement('span');
  initSpan.className = 'zzz-dlg-av-init';
  initSpan.textContent = (displayName || '?').slice(0, 1);
  avEl.appendChild(initSpan);
}

async function zzzHydrateBubbleAvatar(avEl, rosterName, displayName){
  if(!avEl) return;
  const userAva = getCustomUserAvatar();
  if(userAva && isUserSpeakerMatch(displayName) && (!rosterName || (director && director.protagonistMode === 'belle_futa' && rosterName === '铃'))){
    zzzApplyAvatarImgToEl(avEl, userAva, displayName, '主角自定义头像', true);
    return;
  }
  if(rosterName){
    const customAgentAva = getCustomAgentAvatar(rosterName);
    if(customAgentAva){
      zzzApplyAvatarImgToEl(avEl, customAgentAva, displayName, '自定义头像', true);
      return;
    }
    const entry = zzzGetFirstSfwEntry(rosterName);
    if(entry){
      try{
        const res = await resolveCgEntry(entry, false);
        if(res && res.src && avEl.isConnected){
          zzzApplyAvatarImgToEl(avEl, res.src, displayName, 'SFW 立绘', false);
          return;
        }
      }catch(e){}
    }
  }
  if((avEl.getAttribute('data-zzz-av-sig') || '').startsWith('C:')){
    zzzResetAvatarToInit(avEl, displayName);
  }
}

function zzzCreateDialogueBubbleEl(parsed, rawLineText){
  const wrap = D.createElement('div');
  wrap.className = 'zzz-dlg-bubble';
  wrap.setAttribute('data-zzz-raw-line', rawLineText);
  wrap.setAttribute('data-zzz-roster', parsed.rosterName || '');
  wrap.style.setProperty('--zzz-accent', parsed.color || '#00e5ff');

  const av = D.createElement('div');
  av.className = 'zzz-dlg-av';
  av.setAttribute('data-zzz-av-roster', parsed.rosterName || '');
  av.setAttribute('data-zzz-av-name', parsed.speaker);
  const initSpan = D.createElement('span');
  initSpan.className = 'zzz-dlg-av-init';
  initSpan.textContent = (parsed.speaker || '?').slice(0, 1);
  av.appendChild(initSpan);

  const main = D.createElement('div');
  main.className = 'zzz-dlg-main';

  const meta = D.createElement('div');
  meta.className = 'zzz-dlg-meta';
  const nm = D.createElement('span');
  nm.className = 'zzz-dlg-name';
  nm.innerHTML = '<span>' + esc(parsed.speaker) + '</span>';
  meta.appendChild(nm);
  if(parsed.faction){
    const fc = D.createElement('span');
    fc.className = 'zzz-dlg-fac';
    fc.textContent = parsed.faction;
    meta.appendChild(fc);
  }
  if(parsed.mood){
    const md = D.createElement('span');
    md.className = 'zzz-dlg-mood';
    md.textContent = parsed.mood;
    meta.appendChild(md);
  }

  const card = D.createElement('div');
  card.className = 'zzz-dlg-card';
  const qSpan = D.createElement('span');
  qSpan.className = 'zzz-dlg-quote';
  qSpan.textContent = '「' + parsed.quote + '」';
  card.appendChild(qSpan);
  if(parsed.translation){
    const tDiv = D.createElement('div');
    tDiv.className = 'zzz-dlg-trans';
    const tTag = D.createElement('span');
    tTag.className = 'zzz-dlg-trans-tag';
    tTag.textContent = 'JP·译';
    const tTxt = D.createElement('span');
    tTxt.textContent = '「' + parsed.translation + '」';
    tDiv.appendChild(tTag);
    tDiv.appendChild(tTxt);
    card.appendChild(tDiv);
  }

  main.appendChild(meta);
  main.appendChild(card);
  wrap.appendChild(av);
  wrap.appendChild(main);

  zzzHydrateBubbleAvatar(av, parsed.rosterName, parsed.speaker);
  return wrap;
}

function zzzRestoreDialogueBubblesIn(container){
  if(!container) return;
  container.querySelectorAll('.zzz-dlg-bubble[data-zzz-raw-line]').forEach(el => {
    const raw = el.getAttribute('data-zzz-raw-line') || '';
    const parts = raw.split('\n').filter(Boolean);
    if(parts.length > 1){
      const frag = D.createDocumentFragment();
      parts.forEach(pt => { const p = D.createElement('p'); p.textContent = pt; frag.appendChild(p); });
      el.replaceWith(frag);
    }else{
      const p = D.createElement('p');
      p.textContent = raw;
      el.replaceWith(p);
    }
  });
}

function zzzTransformDialogueBubblesIn(textEl){
  if(!textEl) return;
  if(!vnState.bubbleEnabled){
    zzzRestoreDialogueBubblesIn(textEl);
    return;
  }
  zzzEnsureBubbleStyle();

  // Refresh avatars on already-mounted bubbles (e.g. after CG manifest or custom avatars update)
  textEl.querySelectorAll('.zzz-dlg-av[data-zzz-av-roster]').forEach(av => {
    const rn = av.getAttribute('data-zzz-av-roster') || '';
    const dn = av.getAttribute('data-zzz-av-name') || rn;
    zzzHydrateBubbleAvatar(av, rn, dn);
  });

  // Only inspect direct/nested <p> blocks not inside pre/code/custom anchors
  const pNodes = Array.from(textEl.querySelectorAll('p'));
  pNodes.forEach(p => {
    if(!p.isConnected) return;
    if(p.closest('pre,code,blockquote,.zzz-dlg-bubble,.zzz-hud-anchor,.zzz-opt-anchor,.zzz-greet-banner,.zzz-launcher-host')) return;
    const rawTxt = (p.innerText || p.textContent || '').trim();
    if(!rawTxt || !/[◆◇❖✦]/.test(rawTxt)) return;

    // Case 1: entire <p> is a single ◆ dialogue line (+ absorb adjacent sibling <p> if bilingual CN translation)
    const single = zzzParseStructuredDialogueLine(rawTxt);
    if(single){
      let combinedRaw = rawTxt;
      let nextEl = p.nextElementSibling;
      while(nextEl && nextEl.tagName === 'P' && !(nextEl.innerText || nextEl.textContent || '').trim() && !nextEl.querySelector('img,div,iframe')){
        nextEl = nextEl.nextElementSibling;
      }
      if(nextEl && nextEl.tagName === 'P' && !nextEl.closest('.zzz-dlg-bubble,.zzz-hud-anchor,.zzz-opt-anchor')){
        const nextTxt = (nextEl.innerText || nextEl.textContent || '').trim();
        const bi = zzzIsBilingualPair(single.quote, nextTxt, single.speaker);
        if(bi){
          single.quote = bi.primary;
          single.translation = bi.trans;
          combinedRaw = rawTxt + '\n' + nextTxt;
          nextEl.remove();
        }
      }
      p.replaceWith(zzzCreateDialogueBubbleEl(single, combinedRaw));
      return;
    }

    // Case 2: <p> contains multiple lines separated by <br> or \n, some of which are ◆ lines
    const lines = rawTxt.split(/\n+/).map(l => l.trim()).filter(Boolean);
    if(lines.length > 1 && lines.some(l => !!zzzParseStructuredDialogueLine(l))){
      const frag = D.createDocumentFragment();
      for(let li = 0; li < lines.length; li++){
        const ln = lines[li];
        const parsed = zzzParseStructuredDialogueLine(ln);
        if(parsed){
          let combinedRaw = ln;
          if(li + 1 < lines.length){
            const bi = zzzIsBilingualPair(parsed.quote, lines[li + 1], parsed.speaker);
            if(bi){
              parsed.quote = bi.primary;
              parsed.translation = bi.trans;
              combinedRaw = ln + '\n' + lines[li + 1];
              li++;
            }
          }
          frag.appendChild(zzzCreateDialogueBubbleEl(parsed, combinedRaw));
        }else{
          const np = D.createElement('p');
          np.textContent = ln;
          frag.appendChild(np);
        }
      }
      p.replaceWith(frag);
    }
  });
}

function zzzSyncAllDialogueBubbles(forceAll){
  try{
    const chatEl = D.getElementById('chat');
    if(!chatEl) return;
    const mesTexts = chatEl.querySelectorAll('.mes .mes_text');
    mesTexts.forEach(t => zzzTransformDialogueBubblesIn(t));
  }catch(e){}
}


// ============================================================================
// v1.4.3.3 GALGAME ENGINE: Web Audio SFX · 时段光晕 · 情绪动效 · 智能姿势切镜 · 全屏Event CG
// ============================================================================
let _vnAudioCtx = null;
function vnPlaySfx(kind){
  if(!vnState.sfxEnabled) return;
  try{
    const AC = (P && (P.AudioContext || P.webkitAudioContext)) || window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    if(!_vnAudioCtx) _vnAudioCtx = new AC();
    if(_vnAudioCtx.state === 'suspended') _vnAudioCtx.resume().catch(() => {});
    const ctx = _vnAudioCtx;
    const now = ctx.currentTime;
    const tone = (freq, endFreq, dur, gainPeak, type, delay) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type || 'triangle';
      const t0 = now + (delay || 0);
      osc.frequency.setValueAtTime(freq, t0);
      if(endFreq && endFreq !== freq){
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + dur);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.015);
    };
    if(kind === 'next'){
      tone(520, 260, 0.045, 0.042, 'triangle', 0);
    }else if(kind === 'hover'){
      tone(880, 960, 0.025, 0.018, 'sine', 0);
    }else if(kind === 'choice'){
      tone(540, 660, 0.055, 0.048, 'triangle', 0);
      tone(760, 920, 0.075, 0.042, 'sine', 0.045);
    }else if(kind === 'cg'){
      tone(523.25, 523.25, 0.16, 0.045, 'sine', 0);
      tone(659.25, 659.25, 0.18, 0.042, 'sine', 0.06);
      tone(783.99, 1046.5, 0.24, 0.048, 'triangle', 0.12);
    }else if(kind === 'eyecatch'){
      tone(220, 440, 0.12, 0.036, 'sine', 0);
      tone(440, 330, 0.10, 0.024, 'triangle', 0.09);
    }
  }catch(e){}
}

function vnDetectTimeMood(statusFields, isNsfwActive){
  if(isNsfwActive) return 'intimate';
  const raw = ((statusFields && (statusFields.Time || '')) + ' ' + (statusFields && (statusFields.Location || ''))).trim();
  if(!raw) return 'night';
  const hourMatch = raw.match(/\b(\d{1,2})\s*[:：]\s*\d{2}\b/);
  let h = hourMatch ? parseInt(hourMatch[1], 10) : -1;
  if(/黄昏|傍晚|日落|夕阳|余晖/.test(raw) || (h >= 17 && h <= 19)) return 'dusk';
  if(/清晨|黎明|早晨|早上|上午|破晓/.test(raw) || (h >= 5 && h <= 10)) return 'morning';
  if(/深夜|午夜|凌晨|夜深|霓虹|夜巷|酒吧|夜店|夜晚|晚上|入夜/.test(raw) || (h >= 20 || (h >= 0 && h <= 4))) return 'night';
  if(/中午|午后|下午|正午|晴/.test(raw) || (h >= 11 && h <= 16)) return 'day';
  return 'night';
}

function vnUpdateMoodOverlay(){
  if(!vnState.sr) return;
  const el = vnState.sr.getElementById('vn-bg-mood');
  if(!el) return;
  if(!vnState.ambientBlur){
    el.classList.remove('active');
    return;
  }
  const hasNsfw = vnState.nsfwEnabled && (vnState.activeAgents || []).some(nm => vnIsNsfwPoseKey(vnState.selectedPoses[nm]));
  const mood = vnDetectTimeMood(vnState.statusFields, hasNsfw);
  el.setAttribute('data-mood', mood);
  el.classList.add('active');
}

function vnShowEyecatch(loc, timeStr){
  if(!vnState.sr || !vnState.fxEnabled) return;
  const l = String(loc || '').trim();
  const t = String(timeStr || '').trim();
  if(!l) return;
  const key = l + '|' + t;
  if(key === vnState.lastEyecatchKey) return;
  vnState.lastEyecatchKey = key;
  const box = vnState.sr.getElementById('vn-eyecatch');
  const locEl = vnState.sr.getElementById('vn-eyecatch-loc');
  const timeEl = vnState.sr.getElementById('vn-eyecatch-time');
  if(!box || !locEl) return;
  locEl.textContent = l;
  if(timeEl){
    timeEl.textContent = t;
    timeEl.style.display = t ? '' : 'none';
  }
  box.classList.add('show');
  vnPlaySfx('eyecatch');
  clearTimeout(box._t);
  box._t = setTimeout(() => { box.classList.remove('show'); }, 2600);
}

function vnShowCgUnlockBanner(agentName, label){
  if(!vnState.sr || !vnState.fxEnabled) return;
  const key = vnState.mesId + ':' + agentName + ':' + label;
  if(key === vnState.lastSpecialCgBanner) return;
  vnState.lastSpecialCgBanner = key;
  const box = vnState.sr.getElementById('vn-cg-unlock');
  const txt = vnState.sr.getElementById('vn-cg-unlock-txt');
  if(!box || !txt) return;
  txt.textContent = `${agentName} · ${label}`;
  box.classList.add('show');
  vnPlaySfx('cg');
  clearTimeout(box._t);
  box._t = setTimeout(() => { box.classList.remove('show'); }, 3100);
}

function vnClassifyCueFx(text, mood, dazeVal){
  const combined = (String(mood || '') + ' ' + String(text || '')).trim();
  const flash = /高潮|绝顶|潮吹|失神|翻白眼|射了|射进|灌满|白浊|脑海一片空白|崩溃失禁|痉挛抽搐|彻底失守|眼前一白/.test(combined);
  const shake = flash || /震颤|惊呼|猛地|撞击|狠狠顶|撞得|痉挛|浑身发抖|抽搐|剧烈颤抖|惊慌|吓了一跳|失声/.test(combined) || ((combined.match(/[！!]/g) || []).length >= 2 && /啊|呀|呜|唔|哼|停|别|不行/.test(combined));
  const hot = flash || (Number(dazeVal) >= 65) || /喘息|贴耳|气音|发烫|湿透|羞耻|潮红|心跳|发软|求饶|酥麻|爱液|漏奶|发情|腿软|滚烫|黏腻|呜咽|湿滑/.test(combined);
  return { flash, shake, hot };
}

function vnTriggerCueFx(cue){
  if(!vnState.sr) return;
  const root = vnState.sr.getElementById('vn-root');
  const hotEl = vnState.sr.getElementById('vn-vignette-hot');
  const flashEl = vnState.sr.getElementById('vn-fx-flash');
  if(!vnState.fxEnabled){
    if(hotEl) hotEl.classList.remove('on');
    if(root) root.classList.remove('fx-shake');
    return;
  }
  const sp = cue && cue.speaker ? cue.speaker : ((vnState.activeAgents || [])[0] || '');
  const stObj = sp && state.agents && state.agents[sp] ? state.agents[sp] : null;
  const dz = stObj ? (stObj.lastDaze != null ? stObj.lastDaze : (stObj.daze || 0)) : 0;
  const fx = vnClassifyCueFx(cue ? cue.text : '', cue ? cue.mood : '', dz);

  if(hotEl) hotEl.classList.toggle('on', !!fx.hot);

  if(fx.shake && root){
    root.classList.remove('fx-shake');
    void root.offsetWidth;
    root.classList.add('fx-shake');
    clearTimeout(root._shakeT);
    root._shakeT = setTimeout(() => root.classList.remove('fx-shake'), 380);
  }
  if(fx.flash && flashEl){
    flashEl.classList.remove('fire');
    void flashEl.offsetWidth;
    flashEl.classList.add('fire');
  }
  if(sp && sp !== vnState.lastSpeaker){
    const idx = (vnState.activeAgents || []).indexOf(sp);
    if(idx >= 0){
      const cardEl = vnState.sr.getElementById('vn-sp-card-' + idx);
      if(cardEl){
        cardEl.classList.remove('vn-anim-hop');
        void cardEl.offsetWidth;
        cardEl.classList.add('vn-anim-hop');
      }
    }
  }
  vnState.lastSpeaker = sp;
}

const VN_STD_POSE_LABELS = ['半脱诱惑', '口交', '乳交', '传教士', '女上位', '后入', '抵墙站立', '足交', '肛交', '高潮余韵'];
const VN_SPECIAL_HINTS = {
  '绑': /绑|束缚|绳|捆|锁链|反绑|吊|禁锢/,
  '缚': /缚|丝线|丝带|绑|捆|绞索|缠绕|勒紧/,
  '绞索': /绞索|丝线|钢丝|勒|捆|束缚/,
  '触': /触手|缠绕|滑腻|吸盘|浴池|汤池|水池/,
  '浴': /浴池|浴室|泡澡|水汽|淋浴|温泉|湿身/,
  '机甲': /机甲|驾驶舱|胸舱|座舱|铁壳|金属舱/,
  '星图': /星图|悬空|星盘|漂浮|星空/,
  '剑': /剑鞘|长剑|佩剑|剑柄|玄墨/,
  '油箱': /油箱|机车|摩托|跨骑车/,
  '镜': /镜前|镜子|一字马|练功房|落地镜/,
  '账': /账本|支票|金库|抵债|签字|办公桌/,
  '跨屏': /屏幕|终端|全息|数据流|跨屏/,
  '悬浮': /悬浮|女仆|漂浮|授乳|奶/,
  '街机': /街机|游戏厅|摇杆|赌约/,
  '沙盘': /沙盘|指挥室|地图|推演/,
  '应援': /应援|荧光棒|舞台|泪眼|粉丝/,
  '抱熊': /玩偶|抱熊|小熊|毛绒/,
  '围裙': /围裙|厨房|料理|灶台/,
  '竖琴': /竖琴|琴弦|乐器|弹奏/,
  '休眠': /休眠|睡着|偷欢|午睡|半梦/,
  '蟒尾': /尾巴|蛇尾|蟒尾|锁腰|缠腰/,
  '马尾': /马尾|缰绳|扯住头发|拽着/
};

function vnDetectSmartPoseForAgent(poses, curPoseKey, cueText, prevText, moodText, dazeVal, allowNsfw){
  if(!Array.isArray(poses) || poses.length <= 1) return null;
  const cur = String(cueText || '') + ' ' + String(moodText || '');
  const prev = String(prevText || '');
  const dz = Number(dazeVal) || 0;
  const canNsfw = allowNsfw !== false;

  const sfwPoses = poses.filter(p => !p.isNsfw);
  const sfwBySub = {};
  sfwPoses.forEach(p => { sfwBySub[p.sfwSub || p.label] = p; });

  function detectSfwEmotion(){
    if(sfwPoses.length <= 1) return null;
    const isMessy = /衣衫不整|领口扯松|扯松|丝袜微破|丝袜破|凌乱|香汗|额头带汗|喘息|湿透|战损|滑落肩头|衣领微敞|扣子崩开|喘气|发软|抖着/.test(cur);
    const isShy = /脸红|泛红|娇羞|害羞|羞涩|咬唇|心动|微醺|眼眶微湿|贴耳|耳根发烫|发烫|撒娇|不敢看|低头|心跳加速|小声|羞耻/.test(cur);
    if(sfwBySub['微乱'] && (isMessy || dz >= 55)){
      return { key: sfwBySub['微乱'].key, label: sfwBySub['微乱'].label, isSpecial: false };
    }
    if(sfwBySub['娇羞'] && (isShy || dz >= 28)){
      // Debounce: if already in 微乱 under high tension, don't regress to 娇羞
      if(sfwBySub['微乱'] && curPoseKey === sfwBySub['微乱'].key && dz >= 50) return null;
      return { key: sfwBySub['娇羞'].key, label: sfwBySub['娇羞'].label, isSpecial: false };
    }
    return null;
  }

  const nsfwPoses = canNsfw ? poses.filter(p => p.isNsfw) : [];
  if(!nsfwPoses.length){
    return detectSfwEmotion();
  }

  const byLabel = {};
  nsfwPoses.forEach(p => { byLabel[p.label] = p; });

  // 1. High-priority climax aftermath -> 高潮余韵 (pairs with white flash burst!)
  if(byLabel['高潮余韵'] && /高潮|绝顶|潮吹|事后|余韵|瘫软|浑身无力|失神|翻白眼|脑海一片空白|白浊|灌满|射进|精液滑落|挂满|痉挛抽搐|喘息瘫倒/.test(cur)){
    return { key: byLabel['高潮余韵'].key, label: '高潮余韵', isSpecial: false };
  }

  // 2. Check character-exclusive signature CG
  const specials = nsfwPoses.filter(p => !VN_STD_POSE_LABELS.includes(p.label) && p.label !== '皮肤' && p.label !== '其他');
  for(let i = 0; i < specials.length; i++){
    const sp = specials[i];
    const lbl = sp.label;
    let hit = cur.includes(lbl) || prev.includes(lbl);
    if(!hit){
      const hintKeys = Object.keys(VN_SPECIAL_HINTS);
      for(let k = 0; k < hintKeys.length; k++){
        if(lbl.includes(hintKeys[k]) && VN_SPECIAL_HINTS[hintKeys[k]].test(cur)){
          hit = true; break;
        }
      }
    }
    if(!hit && !byLabel['高潮余韵'] && dz >= 90 && /高潮|绝顶|崩溃|彻底失守|痉挛|失神/.test(cur)){
      hit = true;
    }
    if(hit){
      return { key: sp.key, label: sp.label, isSpecial: true };
    }
  }

  // 3. Weighted score across 10 standard poses
  const rules = [
    { label: '肛交', weight: 2, re: /肛交|后庭|后穴|菊穴|菊口|屁眼|肛门|肛口|肠壁|直肠|肠肉|肠液|括约肌|走后门|捅进后门|插进后门|顶进后门|开发后门|爆菊|肛塞|后庭开发|插进后穴|顶进后穴|捅进后穴|操进后穴|肏进后穴/g },
    { label: '足交', re: /足交|脚趾|脚心|足心|丝袜夹|踩住|踩弄|裸足|玉足|脚掌|足底|用脚|脚踝|踩在/g },
    { label: '抵墙站立', re: /抵墙|按在墙|压在墙|门后|抵在门|站立|抬起一条腿|托起腿|背靠墙|顶在墙上|抵在门板|试衣间|储物间|悬空抱着/g },
    { label: '传教士', re: /传教士|压在身下|正面顶|分开双腿|十指相扣|仰躺|双腿大张|正面深入|面对面|抬起双腿|架在肩上|正面压制/g },
    { label: '后入', re: /后入|从身后|身后顶|从后面|扶墙|扶着桌|趴在|跪趴|翘臀|翘起屁股|背对着|拍打臀|撞击臀/g },
    { label: '女上位', re: /女上位|骑乘|跨坐|坐在腰|骑在|自己动|扭动腰|上下起伏|吞吐着坐|骑着|跨骑|主动摇晃/g },
    { label: '乳交', re: /乳交|乳沟|双峰夹|胸口摩擦|酥胸夹|埋进胸|豪乳|挤着|乳肉夹|胸脯夹|夹住肉棒|夹紧龟头/g },
    { label: '口交', re: /口交|含住|深喉|舔弄|舔舐|嘴唇包裹|舌尖绕|吞吐|喉咙深处|含着|口舌|吸吮|嘬着|嘴里服侍|用嘴/g },
    { label: '半脱诱惑', re: /半脱|褪下|拉低领口|解开衣扣|撩起裙|露出内衣|衣衫不整|敞开|拉链滑|露出酥胸|蕾丝|白丝|挑逗|湿透|微张|漏奶/g }
  ];

  let bestLabel = '';
  let bestScore = 0;
  rules.forEach(r => {
    if(!byLabel[r.label]) return;
    const mCur = cur.match(r.re);
    const mPrev = prev.match(r.re);
    const w = r.weight || 1;
    const score = ((mCur ? mCur.length * 3 : 0) + (mPrev ? mPrev.length : 0)) * w;
    if(score > bestScore){
      bestScore = score;
      bestLabel = r.label;
    }
  });

  if(bestLabel && bestScore >= 2){
    const activeExplicit = ['nsfw:口交', 'nsfw:乳交', 'nsfw:传教士', 'nsfw:女上位', 'nsfw:后入', 'nsfw:抵墙站立', 'nsfw:足交', 'nsfw:肛交', 'nsfw:高潮余韵'].includes(curPoseKey);
    if(bestLabel === '半脱诱惑' && activeExplicit && bestScore < 6){
      return null;
    }
    return { key: byLabel[bestLabel].key, label: bestLabel, isSpecial: false };
  }

  // 4. Daze fallback when still in SFW
  if(!vnIsNsfwPoseKey(curPoseKey)){
    if(byLabel['半脱诱惑'] && (dz >= 70 || (dz >= 48 && /褪下|解开|撩起|露出|湿透|漏奶/.test(cur)))){
      return { key: byLabel['半脱诱惑'].key, label: '半脱诱惑', isSpecial: false };
    }
    const sfwHit = detectSfwEmotion();
    if(sfwHit) return sfwHit;
  }
  return null;
}

function vnSyncAmbientBackdrop(preferredAgent){
  if(!vnState.sr) return;
  const bgEl = vnState.sr.getElementById('vn-bg-img');
  if(!bgEl) return;
  vnUpdateMoodOverlay();
  if(vnState.hasFloorBackdrop){
    bgEl.classList.remove('ambient');
    return;
  }
  if(!vnState.ambientBlur){
    bgEl.classList.remove('show', 'ambient');
    bgEl.style.backgroundImage = '';
    return;
  }
  const agents = vnState.activeAgents || [];
  const curCue = vnState.cues[vnState.cueIdx] || {};
  const target = preferredAgent || curCue.speaker || agents[0] || '';
  const url = (target && vnState.resolvedUrls[target]) || agents.map(a => vnState.resolvedUrls[a]).find(Boolean) || '';
  if(url){
    bgEl.classList.add('ambient');
    const cssUrl = `url("${url.replace(/"/g, '\\"')}")`;
    if(bgEl.style.backgroundImage !== cssUrl){
      bgEl.style.backgroundImage = cssUrl;
    }
    bgEl.classList.add('show');
  }else{
    bgEl.classList.remove('show', 'ambient');
    bgEl.style.backgroundImage = '';
  }
}

function vnUpdateFullCgButton(){
  if(!vnState.sr) return;
  const btn = vnState.sr.getElementById('vn-btn-fullcg');
  if(!btn) return;
  btn.classList.toggle('volt', vnState.fullCgMode);
  btn.textContent = vnState.fullCgMode ? '🖼️ 卡片' : '🖼️ 全屏CG';
}

function vnComputeFullCgState(){
  const agents = vnState.activeAgents || [];
  if(!agents.length) return false;
  if(vnState.fullCgManual !== null) return !!vnState.fullCgManual;
  if(!vnState.autoFullCg || !vnState.nsfwEnabled) return false;
  const curCue = vnState.cues[vnState.cueIdx] || {};
  const focus = (curCue.speaker && agents.includes(curCue.speaker)) ? curCue.speaker : (vnState.fullCgFocusAgent && agents.includes(vnState.fullCgFocusAgent) ? vnState.fullCgFocusAgent : agents[0]);
  const pk = vnState.selectedPoses[focus] || '';
  return vnIsNsfwPoseKey(pk);
}

function vnRenderEventCgStage(){
  if(!vnState.sr) return;
  const root = vnState.sr.getElementById('vn-root');
  const stage = vnState.sr.getElementById('vn-cg-stage');
  if(!root || !stage) return;

  const shouldFull = vnComputeFullCgState();
  vnState.fullCgMode = shouldFull;
  root.classList.toggle('event-cg-mode', shouldFull);
  vnUpdateFullCgButton();

  if(!shouldFull){
    stage.innerHTML = '';
    return;
  }

  const agents = vnState.activeAgents || [];
  const curCue = vnState.cues[vnState.cueIdx] || {};
  let focus = vnState.fullCgFocusAgent;
  if(curCue.speaker && agents.includes(curCue.speaker) && !focus) focus = curCue.speaker;
  if(!focus || !agents.includes(focus)) focus = (curCue.speaker && agents.includes(curCue.speaker)) ? curCue.speaker : agents[0];
  vnState.fullCgFocusAgent = focus;

  const cgTabs = getCgAvailableForAgents(agents);
  const tab = cgTabs.find(t => t.type === 'single' && t.label === focus);
  const poses = vnBuildPoseOptions(tab, vnState.nsfwEnabled);
  let selKey = vnState.selectedPoses[focus] || (poses[0] ? poses[0].key : 'sfw');
  if(!vnState.nsfwEnabled && vnIsNsfwPoseKey(selKey)) selKey = poses[0] ? poses[0].key : 'sfw';
  const curPose = poses.find(p => p.key === selKey) || poses[0] || null;
  if(curPose) vnState.selectedPoses[focus] = curPose.key;
  const posePick = vnGetPoseEntryForAgent(focus, curPose);
  const url = vnState.resolvedUrls[focus] || '';
  const isLocked = !!vnState.manualPoseLock[vnState.mesId + ':' + focus];

  const agentBtns = agents.map(nm => {
    const rInfo = ROSTER.find(r => r.name === nm);
    const dotCol = rInfo ? rInfo.c : '#d8fa00';
    return `<button type="button" class="vn-cg-agent-btn ${nm === focus ? 'active' : ''}" data-cg-focus="${esc(nm)}"><span class="vn-cg-agent-dot" style="background:${dotCol};"></span>${esc(nm)}</button>`;
  }).join('');

  const showPoseRow = poses.length > 1 || posePick.total > 1;
  const poseBtns = poses.map(p => {
    const cntBadge = p.count > 1 ? `<span class="vn-pose-cnt">${p.count}</span>` : '';
    const spCls = p.isSpecial ? ' special' : '';
    const spMark = p.isSpecial ? '✦ ' : '';
    const titleAttr = p.count > 1 ? ` title="共 ${p.count} 张图，选中后再次点击或用右侧箭头翻页"` : '';
    return `<button type="button" class="vn-cg-bar-btn ${p.isNsfw ? '' : 'sfw'}${spCls} ${curPose && p.key === curPose.key ? 'active' : ''}" data-cg-pose="${esc(p.key)}"${titleAttr}>${spMark}${esc(p.label)}${cntBadge}</button>`;
  }).join('');

  const pagerHtml = (curPose && posePick.total > 1) ? `
    <div class="vn-cg-pager" title="切换【${esc(curPose.label)}】分组内的多张图片">
      <button type="button" class="vn-cg-pg-btn" id="vn-cg-pg-prev" title="上一张">‹</button>
      <span class="vn-cg-pg-txt">${posePick.idx + 1} / ${posePick.total}</span>
      <button type="button" class="vn-cg-pg-btn" id="vn-cg-pg-next" title="下一张">›</button>
    </div>
  ` : '';

  const focusInfo = ROSTER.find(r => r.name === focus);
  const focusDotCol = focusInfo ? focusInfo.c : '#d8fa00';
  const curPoseLabel = curPose ? ((curPose.isSpecial ? '✦ ' : '') + curPose.label + (posePick.total > 1 ? ` ${posePick.idx + 1}/${posePick.total}` : '')) : 'SFW';
  const mobOpenCls = vnState.cgBarExpanded ? ' mob-open' : '';

  stage.innerHTML = `
    ${url ? `<img class="vn-cg-img fade-in" id="vn-cg-main-img" src="${esc(url)}" alt="${esc(focus)}" />` : `<div class="vn-loc-empty">${esc(focus)} · 载入中…</div>`}
    <div class="vn-cg-bar${mobOpenCls}" id="vn-cg-bar">
      <div class="vn-cg-mob-head">
        <button type="button" class="vn-cg-mob-pill" id="vn-cg-mob-toggle" title="点击展开/收起角色与姿势切换">
          <span class="vn-cg-agent-dot" style="background:${focusDotCol};"></span>
          <span class="vn-cg-mob-pill-txt">${esc(focus)} · ${esc(curPoseLabel)}</span>
          <span class="vn-cg-mob-caret">${vnState.cgBarExpanded ? '▴' : '▾'}</span>
        </button>
        <div class="vn-cg-mob-quick">
          ${(curPose && posePick.total > 1) ? `<button type="button" class="vn-cg-mob-qbtn" id="vn-cg-mob-prev" title="上一张">‹</button><button type="button" class="vn-cg-mob-qbtn" id="vn-cg-mob-next" title="下一张">›</button>` : ''}
          ${isLocked ? `<button type="button" class="vn-cg-mob-qbtn lock" id="vn-cg-mob-unlock" title="解除锁定">🔒</button>` : ''}
          ${url ? `<button type="button" class="vn-cg-mob-qbtn" id="vn-cg-mob-lb" title="高清原图">🔍</button>` : ''}
          <button type="button" class="vn-cg-mob-qbtn" id="vn-cg-mob-card" title="切回卡片模式">↺</button>
        </div>
      </div>
      <div class="vn-cg-row vn-cg-row-top">
        <div class="vn-cg-group">
          <span class="vn-cg-sec-lbl ag">角色</span>
          ${agentBtns}
        </div>
        <div class="vn-cg-tools">
          ${isLocked ? `<button type="button" class="vn-cg-bar-btn lock-tag" id="vn-cg-unlock-lock" title="点击解除手动锁定，恢复智能切镜">🔒 已锁</button>` : ''}
          ${url ? `<button type="button" class="vn-cg-bar-btn util" id="vn-cg-lightbox" title="高清灯箱缩放查看">🔍 原图</button>` : ''}
          <button type="button" class="vn-cg-bar-btn util" id="vn-cg-to-card" title="切回分镜立绘卡片">↺ 卡片</button>
        </div>
      </div>
      ${showPoseRow ? `
      <div class="vn-cg-row vn-cg-row-pose">
        <div class="vn-cg-group">
          <span class="vn-cg-sec-lbl ps">姿势</span>
          ${poseBtns}
        </div>
        ${pagerHtml}
      </div>` : ''}
    </div>
  `;

  stage.onclick = e => {
    if(e.target && e.target.closest && e.target.closest('#vn-cg-bar')) return;
    if(vnState.cgBarExpanded){
      vnState.cgBarExpanded = false;
      const barEl = stage.querySelector('#vn-cg-bar');
      if(barEl) barEl.classList.remove('mob-open');
      const car = stage.querySelector('.vn-cg-mob-caret');
      if(car) car.textContent = '▾';
      return;
    }
    vnState.uiHidden = !vnState.uiHidden;
    root.classList.toggle('ui-hidden', vnState.uiHidden);
    const hb = vnState.sr.getElementById('vn-btn-hideui');
    if(hb) hb.textContent = vnState.uiHidden ? '👁️ 显UI' : '👁️ 纯图';
  };
  const mobTog = stage.querySelector('#vn-cg-mob-toggle');
  if(mobTog) mobTog.addEventListener('click', e => {
    e.stopPropagation();
    vnState.cgBarExpanded = !vnState.cgBarExpanded;
    const barEl = stage.querySelector('#vn-cg-bar');
    if(barEl) barEl.classList.toggle('mob-open', vnState.cgBarExpanded);
    const car = mobTog.querySelector('.vn-cg-mob-caret');
    if(car) car.textContent = vnState.cgBarExpanded ? '▴' : '▾';
  });
  const mobPrev = stage.querySelector('#vn-cg-mob-prev');
  if(mobPrev && curPose) mobPrev.addEventListener('click', e => {
    e.stopPropagation();
    vnStepPoseImageForAgent(focus, curPose.key, posePick.total, -1);
    vnState.manualPoseLock[vnState.mesId + ':' + focus] = true;
    vnPlaySfx('next');
    vnRenderSprites();
  });
  const mobNext = stage.querySelector('#vn-cg-mob-next');
  if(mobNext && curPose) mobNext.addEventListener('click', e => {
    e.stopPropagation();
    vnStepPoseImageForAgent(focus, curPose.key, posePick.total, 1);
    vnState.manualPoseLock[vnState.mesId + ':' + focus] = true;
    vnPlaySfx('next');
    vnRenderSprites();
  });
  const mobUnl = stage.querySelector('#vn-cg-mob-unlock');
  if(mobUnl) mobUnl.addEventListener('click', e => {
    e.stopPropagation();
    delete vnState.manualPoseLock[vnState.mesId + ':' + focus];
    vnPlaySfx('choice');
    if(vnState.autoPose) vnApplySmartPoseForCurrentCue(true);
    vnRenderSprites();
    vnToast(`已解除 ${focus} 手动锁定，恢复智能切镜`);
  });
  const mobLb = stage.querySelector('#vn-cg-mob-lb');
  if(mobLb) mobLb.addEventListener('click', e => {
    e.stopPropagation();
    if(url) openCgLightbox([{ url, label: focus + ' · ' + (curPose ? curPose.label : 'CG') }], 0, focus);
  });
  const mobCard = stage.querySelector('#vn-cg-mob-card');
  if(mobCard) mobCard.addEventListener('click', e => {
    e.stopPropagation();
    vnState.cgBarExpanded = false;
    vnState.fullCgManual = false;
    vnPlaySfx('choice');
    vnRenderEventCgStage();
  });
  stage.querySelectorAll('[data-cg-focus]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const targetNm = btn.getAttribute('data-cg-focus') || '';
      if(!targetNm || targetNm === focus) return;
      vnState.fullCgFocusAgent = targetNm;
      vnState.cgBarExpanded = false;
      vnPlaySfx('next');
      vnSyncAmbientBackdrop(vnState.fullCgFocusAgent);
      vnRenderEventCgStage();
    });
  });
  stage.querySelectorAll('[data-cg-pose]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const pk = btn.getAttribute('data-cg-pose');
      const targetPose = poses.find(p => p.key === pk);
      if(curPose && pk === curPose.key && targetPose && targetPose.count > 1){
        vnStepPoseImageForAgent(focus, pk, targetPose.count, 1);
      }else{
        vnState.selectedPoses[focus] = pk;
        if(!targetPose || targetPose.count <= 1) vnState.cgBarExpanded = false;
      }
      vnState.manualPoseLock[vnState.mesId + ':' + focus] = true;
      vnPlaySfx('choice');
      vnRenderSprites();
    });
  });
  const pgPrev = stage.querySelector('#vn-cg-pg-prev');
  const pgNext = stage.querySelector('#vn-cg-pg-next');
  if(pgPrev && curPose) pgPrev.addEventListener('click', e => {
    e.stopPropagation();
    vnStepPoseImageForAgent(focus, curPose.key, posePick.total, -1);
    vnPlaySfx('next');
    vnRenderSprites();
  });
  if(pgNext && curPose) pgNext.addEventListener('click', e => {
    e.stopPropagation();
    vnStepPoseImageForAgent(focus, curPose.key, posePick.total, 1);
    vnPlaySfx('next');
    vnRenderSprites();
  });
  const unlockBtn = stage.querySelector('#vn-cg-unlock-lock');
  if(unlockBtn) unlockBtn.addEventListener('click', e => {
    e.stopPropagation();
    delete vnState.manualPoseLock[vnState.mesId + ':' + focus];
    vnToast(`已解除 ${focus} 姿势锁定，恢复智能切镜`);
    vnApplySmartPoseForCurrentCue();
  });
  const lbBtn = stage.querySelector('#vn-cg-lightbox');
  if(lbBtn) lbBtn.addEventListener('click', e => {
    e.stopPropagation();
    openCgLightbox(url, focus, curPose ? curPose.label : 'CG');
  });
  const cardBtn = stage.querySelector('#vn-cg-to-card');
  if(cardBtn) cardBtn.addEventListener('click', e => {
    e.stopPropagation();
    vnState.fullCgManual = false;
    vnRenderEventCgStage();
  });
}

function vnApplySmartPoseForCurrentCue(skipRender){
  if(!vnState.open || !vnState.autoPose) return;
  const agents = vnState.activeAgents || [];
  if(!agents.length) return;
  const curCue = vnState.cues[vnState.cueIdx] || {};
  const prevCue = vnState.cueIdx > 0 ? vnState.cues[vnState.cueIdx - 1] : null;
  const targetAgent = (curCue.speaker && agents.includes(curCue.speaker)) ? curCue.speaker : (agents.length === 1 ? agents[0] : '');
  if(!targetAgent) return;
  if(vnState.manualPoseLock[vnState.mesId + ':' + targetAgent]) return;

  const cgTabs = getCgAvailableForAgents([targetAgent]);
  const tab = cgTabs.find(t => t.type === 'single' && t.label === targetAgent);
  const poses = vnBuildPoseOptions(tab, vnState.nsfwEnabled);
  if(poses.length <= 1) return;

  const stObj = state.agents && state.agents[targetAgent] ? state.agents[targetAgent] : null;
  const dz = stObj ? (stObj.lastDaze != null ? stObj.lastDaze : (stObj.daze || 0)) : 0;
  const curKey = vnState.selectedPoses[targetAgent] || (poses[0] ? poses[0].key : 'sfw');
  const match = vnDetectSmartPoseForAgent(poses, curKey, curCue.text, prevCue ? prevCue.text : '', curCue.mood, dz, vnState.nsfwEnabled);
  if(match && match.key !== curKey){
    vnState.selectedPoses[targetAgent] = match.key;
    vnState.fullCgFocusAgent = targetAgent;
    if(match.isSpecial) vnShowCgUnlockBanner(targetAgent, match.label);
    if(!skipRender) vnRenderSprites();
  }
}

function vnStopSkip(){
  vnState.skipMode = false;
  clearInterval(vnState.skipTimer);
  vnState.skipTimer = null;
  const b = vnState.sr && vnState.sr.getElementById('vn-btn-skip');
  if(b){ b.classList.remove('skip-on'); b.textContent = '⏭ SKIP'; }
}

function vnStartSkip(){
  if(!vnState.open) return;
  vnState.autoPlay = false;
  clearTimeout(vnState.autoTimer);
  const ab = vnState.sr && vnState.sr.getElementById('vn-btn-auto');
  if(ab){ ab.classList.remove('on'); ab.textContent = '▶ AUTO'; }
  vnState.skipMode = true;
  const b = vnState.sr && vnState.sr.getElementById('vn-btn-skip');
  if(b){ b.classList.add('skip-on'); b.textContent = '⏸ 停止'; }
  clearInterval(vnState.skipTimer);
  vnState.skipTimer = setInterval(() => {
    if(!vnState.open || !vnState.skipMode){ vnStopSkip(); return; }
    if(vnState.typing){ vnRenderCurrentCue(true); return; }
    if(vnState.cueIdx < vnState.cues.length - 1){
      vnState.cueIdx++;
      vnRenderCurrentCue(true);
    }else{
      vnStopSkip();
      vnToast('已快进至本楼最后一句');
    }
  }, 115);
}

function vnEnsureDialog(){
  if(vnState.dialogEl && D.body.contains(vnState.dialogEl)) return vnState.dialogEl;
  const dlg = D.createElement('dialog');
  dlg.id = 'zzz-vn-theater';
  dlg.style.cssText = 'position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-width:100vw!important;max-height:100vh!important;max-height:100dvh!important;margin:0!important;padding:0!important;border:0!important;background:#121318!important;overflow:hidden!important;z-index:2147483640!important;';
  const host = D.createElement('div');
  host.style.cssText = 'width:100%;height:100%;margin:0;padding:0;';
  const sr = host.attachShadow({ mode: 'open' });
  sr.innerHTML = `<style>${ZZZ_VN_CSS}</style>
<div class="vn-root" id="vn-root">
  <div class="vn-hazard-top"></div>
  <div class="vn-bg-grid"></div>
  <div class="vn-bg-img" id="vn-bg-img"></div>
  <div class="vn-bg-mood" id="vn-bg-mood"></div>
  <div class="vn-bg-vignette"></div>
  <div class="vn-vignette-hot" id="vn-vignette-hot"></div>
  <div class="vn-fx-flash" id="vn-fx-flash"></div>
  <div class="vn-eyecatch" id="vn-eyecatch"><div class="vn-eyecatch-inner"><span class="vn-eyecatch-tag">SCENE</span><span class="vn-eyecatch-loc" id="vn-eyecatch-loc"></span><span class="vn-eyecatch-time" id="vn-eyecatch-time"></span></div></div>
  <div class="vn-cg-unlock" id="vn-cg-unlock"><span class="vn-cg-unlock-badge">✨ EVENT CG</span><span class="vn-cg-unlock-txt" id="vn-cg-unlock-txt"></span></div>
  <div class="vn-gen-banner" id="vn-gen-banner" style="cursor:pointer;" title="点击隐藏提示"><span class="vn-spin"></span><span>HDD 信号同步中 // AI 正在生成新楼层…</span></div>
  <div class="vn-toast" id="vn-toast"></div>

  <div class="vn-topbar-wrap">
    <div class="vn-top-left">
      <div class="vn-loc-plate" id="vn-loc-pill">
        <span class="vn-loc-rec">REC ●</span>
        <span class="vn-loc-txt" id="vn-loc-txt">新艾利都 · 剧场模式</span>
      </div>
      <select class="vn-floor-sel" id="vn-floor-sel" title="切换剧情楼层"></select>
      <button type="button" class="vn-tbtn volt" id="vn-btn-greet" style="display:none;" title="直接切换35页开场白">📑 选开场</button>
    </div>
    <div class="vn-topbar">
      <button type="button" class="vn-tbtn" id="vn-btn-regen" title="重新生成最新楼层">↻ 重生</button>
      <button type="button" class="vn-tbtn" id="vn-btn-status" title="查看当前楼层状态栏与绳网热帖">📊 状态</button>
      <button type="button" class="vn-tbtn safe" id="vn-btn-nsfw" title="默认纯SFW立绘，点击开启/关闭NSFW差分切换">🛡️ 纯SFW</button>
      <button type="button" class="vn-tbtn dim" id="vn-btn-fullcg" title="切换全屏 Event CG / 分镜卡片模式（快捷键 F）">🖼️ 全屏CG</button>
      <button type="button" class="vn-tbtn dim" id="vn-btn-hideui" title="隐藏对话框欣赏立绘（右键舞台也可切换）">👁️ 纯图</button>
      <button type="button" class="vn-tbtn dim" id="vn-btn-eye" title="切换柔和护眼色调">🌙 护眼</button>
      <button type="button" class="vn-tbtn dim" id="vn-btn-settings" title="自定义正文识别标签与对话气泡设置">⚙️ 设置</button>
      <button type="button" class="vn-tbtn amber" id="vn-btn-hub" title="打开绳网大厅">🌐 大厅</button>
      <button type="button" class="vn-tbtn danger" id="vn-btn-exit" title="退出剧场模式返回正常酒馆">✕ 退出</button>
    </div>
  </div>

  <div class="vn-cg-stage" id="vn-cg-stage"></div>
  <div class="vn-stage" id="vn-stage">
    <div class="vn-sprites" id="vn-sprites"></div>
    <div class="vn-choice-stack" id="vn-choice-stack"></div>
  </div>

  <div class="vn-dock">
    <div class="vn-box-shell">
      <div class="vn-speaker-row">
        <div class="vn-nameplate narration" id="vn-nameplate"><span><span class="vn-sp-name"><span class="vn-sp-name-inner" id="vn-sp-name">NARRATION</span></span><span class="vn-sp-fac" id="vn-sp-fac" style="display:none;"></span><span class="vn-sp-mood" id="vn-sp-mood" style="display:none;"></span></span></div>
        <div class="vn-progress-chip" id="vn-prog">01 / 01</div>
      </div>
      <div class="vn-dialog" id="vn-dialog" title="点击推进下一句">
        <div class="vn-text" id="vn-text"></div>
        <div class="vn-ctrl-row" id="vn-ctrl-row">
          <div class="vn-ctrl-l">
            <button type="button" class="vn-cbtn chat-btn" id="vn-btn-input">💬 回复</button>
            <button type="button" class="vn-cbtn opt-btn" id="vn-btn-opts" style="display:none;">⚡ 选项</button>
            <button type="button" class="vn-cbtn" id="vn-btn-hist">≡ 回顾</button>
            <button type="button" class="vn-cbtn" id="vn-btn-prev">‹ 上句</button>
            <button type="button" class="vn-cbtn mob-more-btn" id="vn-btn-mob-more" title="更多控制（AUTO / SKIP / 语速 / 切楼）">⋯</button>
            <div class="vn-mob-tray" id="vn-mob-tray">
              <button type="button" class="vn-cbtn" id="vn-btn-auto">▶ AUTO</button>
              <button type="button" class="vn-cbtn" id="vn-btn-skip" title="快速跳过本楼台词（也可长按 Ctrl）">⏭ SKIP</button>
              <button type="button" class="vn-cbtn" id="vn-btn-speed">⏩ 普通</button>
              <button type="button" class="vn-cbtn" id="vn-btn-floor-prev">⌃ 上层</button>
              <button type="button" class="vn-cbtn" id="vn-btn-floor-next">⌄ 下层</button>
            </div>
          </div>
          <div class="vn-ctrl-r">
            <button type="button" class="vn-next-arrow" id="vn-btn-next" title="下一句 / 下一楼">▸▸</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="vn-modal" id="vn-modal">
    <div class="vn-sheet">
      <div class="vn-sheet-hd">
        <div class="vn-sheet-title" id="vn-sheet-title">面板</div>
        <button type="button" class="vn-sheet-close" id="vn-sheet-close">✕ 关闭</button>
      </div>
      <div class="vn-sheet-body" id="vn-sheet-body"></div>
    </div>
  </div>
</div>`;
  dlg.appendChild(host);
  D.body.appendChild(dlg);
  vnState.dialogEl = dlg;
  vnState.sr = sr;

  const q = id => sr.getElementById(id);
  q('vn-btn-exit').addEventListener('click', () => vnCloseTheater());
  q('vn-gen-banner').addEventListener('click', () => vnSetGenerating(false));
  dlg.addEventListener('cancel', e => { e.preventDefault(); vnCloseTheater(); });
  q('vn-btn-hub').addEventListener('click', () => { vnSuspendForHub(); parseAllMessages(); setModalOpen(true); });
  q('vn-btn-eye').addEventListener('click', () => {
    vnState.eyecare = !vnState.eyecare;
    q('vn-root').classList.toggle('eyecare', vnState.eyecare);
    q('vn-btn-eye').classList.toggle('volt', vnState.eyecare);
    vnSavePrefs();
  });
  q('vn-btn-hideui').addEventListener('click', () => {
    vnState.uiHidden = !vnState.uiHidden;
    q('vn-root').classList.toggle('ui-hidden', vnState.uiHidden);
    q('vn-btn-hideui').textContent = vnState.uiHidden ? '👁️ 显UI' : '👁️ 纯图';
  });
  q('vn-btn-nsfw').addEventListener('click', () => {
    vnState.nsfwEnabled = !vnState.nsfwEnabled;
    if(!vnState.nsfwEnabled){
      vnState.selectedPoses = {};
      vnState.manualPoseLock = {};
      if(vnState.fullCgManual === null) vnState.fullCgMode = false;
    }
    vnPlaySfx('choice');
    vnUpdateNsfwButton();
    vnUpdateSettingsButton();
    vnSetGenerating(vnIsTavernBusy());
    if(vnState.autoPose) vnApplySmartPoseForCurrentCue(true);
    vnRenderSprites();
    vnToast(vnState.nsfwEnabled ? (vnState.autoPose ? '🔞 已开启 NSFW 智能切镜与全屏 CG（点姿势可手动锁定）' : '🔞 已开启 NSFW 差分切换（点击立绘下方按钮选姿势）') : '🛡️ 已切回纯 SFW 安全立绘模式');
  });
  q('vn-btn-fullcg').addEventListener('click', () => {
    vnState.fullCgManual = !vnState.fullCgMode;
    vnPlaySfx('choice');
    vnRenderEventCgStage();
    vnToast(vnState.fullCgMode ? '🖼️ 已切换为全屏 Event CG 模式（点击画面可纯图欣赏）' : '🎴 已切回绝区零分镜立绘卡片模式');
  });
  q('vn-btn-speed').addEventListener('click', () => {
    vnState.speedIdx = (vnState.speedIdx + 1) % VN_SPEEDS.length;
    q('vn-btn-speed').textContent = '⏩ ' + VN_SPEEDS[vnState.speedIdx].label;
    vnSavePrefs();
    vnToast('打字速度：' + VN_SPEEDS[vnState.speedIdx].label);
  });
  q('vn-btn-auto').addEventListener('click', () => {
    if(vnState.skipMode) vnStopSkip();
    vnState.autoPlay = !vnState.autoPlay;
    q('vn-btn-auto').classList.toggle('on', vnState.autoPlay);
    q('vn-btn-auto').textContent = vnState.autoPlay ? '⏸ AUTO' : '▶ AUTO';
    clearTimeout(vnState.autoTimer);
    if(vnState.autoPlay && !vnState.typing) vnScheduleAutoAdvance();
  });
  q('vn-btn-skip').addEventListener('click', e => {
    e.stopPropagation();
    if(vnState.skipMode) vnStopSkip();
    else vnStartSkip();
  });
  q('vn-btn-prev').addEventListener('click', e => { e.stopPropagation(); vnPrevCue(); });
  q('vn-btn-next').addEventListener('click', e => { e.stopPropagation(); vnNextOrFinish(); });
  const mobMoreBtn = q('vn-btn-mob-more');
  if(mobMoreBtn) mobMoreBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = q('vn-dialog').classList.toggle('mob-more-open');
    mobMoreBtn.classList.toggle('on', open);
  });
  q('vn-dialog').addEventListener('click', e => {
    if(e.target && e.target.closest && e.target.closest('#vn-ctrl-row')) return;
    if(q('vn-dialog').classList.contains('mob-more-open')){
      q('vn-dialog').classList.remove('mob-more-open');
      if(mobMoreBtn) mobMoreBtn.classList.remove('on');
    }
    if(P.getSelection && String(P.getSelection()).trim()) return;
    vnNextOrFinish();
  });
  q('vn-btn-floor-prev').addEventListener('click', e => { e.stopPropagation(); vnStepFloor(-1); });
  q('vn-btn-floor-next').addEventListener('click', e => { e.stopPropagation(); vnStepFloor(1); });
  q('vn-floor-sel').addEventListener('change', e => {
    const id = parseInt(e.target.value, 10);
    if(!isNaN(id)) vnLoadFloor(id, 0);
  });
  q('vn-btn-hist').addEventListener('click', e => { e.stopPropagation(); vnOpenHistoryModal(); });
  q('vn-btn-status').addEventListener('click', e => { e.stopPropagation(); vnOpenStatusModal(); });
  q('vn-btn-settings').addEventListener('click', e => { e.stopPropagation(); vnOpenSettingsModal(); });
  q('vn-btn-input').addEventListener('click', e => { e.stopPropagation(); vnOpenInputModal(false); });
  q('vn-btn-opts').addEventListener('click', e => {
    e.stopPropagation();
    if(!vnState.optionsList.length){ vnToast('本楼暂无行动选项（可在 ⚙️ 设置中填写预设的选项标签）'); return; }
    vnState.choiceStackOpen = !vnState.choiceStackOpen;
    if(!vnState.choiceStackOpen) vnState.choiceDismissedFloor = vnState.mesId;
    else vnState.choiceDismissedFloor = -999;
    vnRenderChoiceStack();
  });
  q('vn-btn-greet').addEventListener('click', e => { e.stopPropagation(); vnOpenGreetingPickerModal(); });
  q('vn-btn-regen').addEventListener('click', e => { e.stopPropagation(); vnTriggerRegenerate(); });
  q('vn-sheet-close').addEventListener('click', () => q('vn-modal').classList.remove('open'));
  q('vn-modal').addEventListener('click', e => { if(e.target === q('vn-modal')) q('vn-modal').classList.remove('open'); });
  // Galgame 经典手势：滚轮上滑回看 / 下滑推进，右键隐藏/恢复 UI
  q('vn-root').addEventListener('wheel', e => {
    if(q('vn-modal').classList.contains('open')) return;
    if(e.target && e.target.closest && (e.target.closest('.vn-choice-scroll') || e.target.closest('.vn-topbar') || e.target.closest('.vn-cg-bar'))) return;
    const now = Date.now();
    if(now - vnState.wheelLockAt < 150) return;
    if(e.deltaY < -24){
      vnState.wheelLockAt = now;
      e.preventDefault();
      vnOpenHistoryModal();
    }else if(e.deltaY > 24){
      vnState.wheelLockAt = now;
      e.preventDefault();
      vnNextOrFinish();
    }
  }, { passive: false });

  q('vn-root').addEventListener('contextmenu', e => {
    if(q('vn-modal').classList.contains('open')) return;
    if(e.target && e.target.closest && (e.target.closest('input, textarea, select') || e.target.closest('.vn-choice-stack'))) return;
    e.preventDefault();
    vnState.uiHidden = !vnState.uiHidden;
    q('vn-root').classList.toggle('ui-hidden', vnState.uiHidden);
    q('vn-btn-hideui').textContent = vnState.uiHidden ? '👁️ 显UI' : '👁️ 纯图';
  });

  dlg.addEventListener('keydown', e => {
    if(q('vn-modal').classList.contains('open')){
      if(e.key === 'Escape'){ e.preventDefault(); q('vn-modal').classList.remove('open'); }
      return;
    }
    if(e.key === 'Control' && !vnState.ctrlSkipHeld){
      vnState.ctrlSkipHeld = true;
      vnStartSkip();
      return;
    }
    if(e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight'){ e.preventDefault(); vnNextOrFinish(); }
    else if(e.key === 'ArrowLeft'){ e.preventDefault(); vnPrevCue(); }
    else if(e.key === 'a' || e.key === 'A'){ q('vn-btn-auto').click(); }
    else if(e.key === 'h' || e.key === 'H' || e.key === 'b' || e.key === 'B'){ vnOpenHistoryModal(); }
    else if(e.key === 's' || e.key === 'S'){ vnOpenStatusModal(); }
    else if(e.key === 'f' || e.key === 'F'){ q('vn-btn-fullcg').click(); }
    else if(e.key === 'u' || e.key === 'U'){ q('vn-btn-hideui').click(); }
    else if(e.key === 'm' || e.key === 'M'){
      vnState.sfxEnabled = !vnState.sfxEnabled;
      vnSavePrefs();
      vnToast(vnState.sfxEnabled ? '🔊 剧场轻音效已开启' : '🔇 剧场轻音效已静音');
    }
  });
  dlg.addEventListener('keyup', e => {
    if(e.key === 'Control' && vnState.ctrlSkipHeld){
      vnState.ctrlSkipHeld = false;
      vnStopSkip();
    }
  });
  return dlg;
}

function vnToast(msg){
  if(!vnState.sr) return;
  const el = vnState.sr.getElementById('vn-toast');
  if(!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = 'none'; }, 2200);
}

function vnUpdateNsfwButton(){
  if(!vnState.sr) return;
  const btn = vnState.sr.getElementById('vn-btn-nsfw');
  if(!btn) return;
  btn.classList.toggle('pink', vnState.nsfwEnabled);
  btn.classList.toggle('safe', !vnState.nsfwEnabled);
  btn.textContent = vnState.nsfwEnabled ? '🔞 差分开' : '🛡️ 纯SFW';
}

function vnRenderFloorSelect(floors){
  const sel = vnState.sr.getElementById('vn-floor-sel');
  if(!sel) return;
  sel.innerHTML = floors.map(f => {
    const tag = f.isUser ? '👤' : '🎬';
    return `<option value="${f.id}" ${f.id === vnState.mesId ? 'selected' : ''}>${tag} #${f.id}</option>`;
  }).join('');
  const idx = floors.findIndex(f => f.id === vnState.mesId);
  const prevBtn = vnState.sr.getElementById('vn-btn-floor-prev');
  const nextBtn = vnState.sr.getElementById('vn-btn-floor-next');
  if(prevBtn) prevBtn.disabled = idx <= 0;
  if(nextBtn) nextBtn.disabled = idx === -1 || idx >= floors.length - 1;
}

async function vnRenderBackdrop(floor){
  const bgEl = vnState.sr.getElementById('vn-bg-img');
  if(!bgEl) return;
  let url = '';
  if(floor && floor.id === 0){
    const meta = zzzGetGreetingSwipeMeta(floor.text);
    const bgKey = meta ? (meta.cloudBadge || (meta.curPage >= 2 ? meta.curPage : null)) : null;
    if(bgKey){
      try{
        const resolved = await zzzResolveGreetingImage(bgKey);
        if(resolved) url = resolved;
      }catch(e){}
    }
  }
  if(url){
    vnState.hasFloorBackdrop = true;
    bgEl.classList.remove('ambient');
    bgEl.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
    bgEl.classList.add('show');
    vnUpdateMoodOverlay();
  }else{
    vnState.hasFloorBackdrop = false;
    vnSyncAmbientBackdrop();
  }
}

async function vnRenderSprites(){
  if(!vnState.sr) return;
  const wrap = vnState.sr.getElementById('vn-sprites');
  if(!wrap) return;
  const agents = vnState.activeAgents || [];
  wrap.className = 'vn-sprites cnt-' + Math.min(3, Math.max(1, agents.length || 1));
  const curCue = vnState.cues[vnState.cueIdx] || {};
  const curSpeaker = curCue.speaker || '';

  if(!agents.length){
    const locTxt = (vnState.statusFields && vnState.statusFields.Location) || '新艾利都 · 剧场模式';
    wrap.innerHTML = `<div class="vn-loc-empty">${esc(locTxt)}</div>`;
    return;
  }

  const cgTabs = getCgAvailableForAgents(agents);
  const singleMap = {};
  cgTabs.forEach(t => { if(t.type === 'single') singleMap[t.label] = t; });

  const cardsHtml = [];
  const resolveJobs = [];

  agents.forEach((nm, idx) => {
    const info = ROSTER.find(r => r.name === nm) || { name: nm, f: '新艾利都', c: '#d8fa00' };
    const tab = singleMap[nm];
    const poses = vnBuildPoseOptions(tab, vnState.nsfwEnabled);
    let selKey = vnState.selectedPoses[nm] || (poses[0] ? poses[0].key : 'sfw');
    if(!vnState.nsfwEnabled && vnIsNsfwPoseKey(selKey)) selKey = poses[0] ? poses[0].key : 'sfw';
    let curPose = poses.find(p => p.key === selKey) || poses[0] || null;
    if(curPose) vnState.selectedPoses[nm] = curPose.key;

    const isSpeaking = !!curSpeaker && curSpeaker === nm;
    const isDimmed = !!curSpeaker && curSpeaker !== nm && agents.length > 1;
    const cardCls = 'vn-card' + (isSpeaking ? ' speaking' : (isDimmed ? ' dimmed' : ''));
    const cardId = 'vn-sp-card-' + idx;
    const stObj = state.agents && state.agents[nm] ? state.agents[nm] : null;
    const _dz = stObj ? (stObj.lastDaze != null ? stObj.lastDaze : (stObj.daze || 0)) : 0;
    const isVnMax100 = !!(stObj && (stObj.bond || 0) >= 100);
    const statHtml = stObj ? (isVnMax100 ? `${ZZZ_SUCCUBUS_HEART_SVG}100 MAX · ⚡${_dz}%` : esc(`♥${stObj.bond || 0} · ⚡${_dz}%`)) : esc(info.f);

    const posePick = vnGetPoseEntryForAgent(nm, curPose);
    let pagerBar = '';
    if(curPose && posePick.total > 1){
      pagerBar = `<div class="vn-card-pager">
        <button type="button" class="vn-card-pg-btn" data-vn-pg-agent="${esc(nm)}" data-vn-pg-pose="${esc(curPose.key)}" data-vn-pg-total="${posePick.total}" data-vn-pg-delta="-1" title="上一张">‹ 上一张</button>
        <span class="vn-card-pg-info">${esc(curPose.label)} · ${posePick.idx + 1}/${posePick.total}</span>
        <button type="button" class="vn-card-pg-btn" data-vn-pg-agent="${esc(nm)}" data-vn-pg-pose="${esc(curPose.key)}" data-vn-pg-total="${posePick.total}" data-vn-pg-delta="1" title="下一张">下一张 ›</button>
      </div>`;
    }

    let poseBar = '';
    if(poses.length > 1){
      poseBar = '<div class="vn-pose-row">' + poses.map(p => {
        const cntBadge = p.count > 1 ? `<span class="vn-pose-cnt">${p.count}</span>` : '';
        const spCls = p.isSpecial ? ' special' : '';
        const spMark = p.isSpecial ? '✦ ' : '';
        return `<button type="button" class="vn-pose-btn ${p.isNsfw ? '' : 'sfw'}${spCls} ${curPose && p.key === curPose.key ? 'active' : ''}" data-vn-agent="${esc(nm)}" data-vn-pose="${esc(p.key)}" data-vn-count="${p.count || 1}">${spMark}${esc(p.label)}${cntBadge}</button>`;
      }).join('') + '</div>';
    }

    const tierCountTxt = (curPose && posePick.total > 1) ? ` ${posePick.idx + 1}/${posePick.total}` : '';
    const sfwTierTxt = (curPose && curPose.label && curPose.label !== 'SFW') ? ('SFW · ' + esc(curPose.label)) : 'SFW';
    const tierHtml = curPose
      ? `<span class="vn-card-tier ${curPose.isNsfw ? 'nsfw' : ''}">${curPose.isNsfw ? '🔞 ' + esc(curPose.label) + tierCountTxt : sfwTierTxt + tierCountTxt}</span>`
      : '';

    cardsHtml.push(`
      <div class="${cardCls}" id="${cardId}" style="--accent:${info.c};--accent-glow:${info.c}55;">
        <span class="vn-card-tag">${esc(info.f)}</span>
        ${tierHtml}
        <div class="vn-card-ph" id="${cardId}-media">
          <div class="vn-card-ph-name">${esc(nm)}</div>
          <div class="vn-card-ph-sub">${curPose ? '正在载入立绘…' : '暂无图包立绘（可在绳网大厅配置）'}</div>
        </div>
        <div class="vn-card-bar">
          <div class="vn-card-nm-row">
            <span class="vn-card-nm">${esc(nm)}</span>
            <span class="vn-card-stat${isVnMax100?' is-max100':''}">${statHtml}</span>
          </div>
          ${pagerBar}
          ${poseBar}
        </div>
      </div>
    `);

    if(curPose && posePick.entry){
      const lbl = posePick.total > 1 ? `${curPose.label} (${posePick.idx + 1}/${posePick.total})` : curPose.label;
      resolveJobs.push({ cardId, nm, poseLabel: lbl, entry: posePick.entry });
    }
  });

  wrap.innerHTML = cardsHtml.join('');

  wrap.querySelectorAll('[data-vn-pose]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const ag = btn.getAttribute('data-vn-agent');
      const pk = btn.getAttribute('data-vn-pose');
      const cnt = parseInt(btn.getAttribute('data-vn-count') || '1', 10) || 1;
      if(vnState.selectedPoses[ag] === pk && cnt > 1){
        vnStepPoseImageForAgent(ag, pk, cnt, 1);
      }else{
        vnState.selectedPoses[ag] = pk;
      }
      vnState.manualPoseLock[vnState.mesId + ':' + ag] = true;
      vnState.fullCgFocusAgent = ag;
      vnPlaySfx('choice');
      vnRenderSprites();
    });
  });

  wrap.querySelectorAll('[data-vn-pg-agent]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const ag = btn.getAttribute('data-vn-pg-agent');
      const pk = btn.getAttribute('data-vn-pg-pose');
      const total = parseInt(btn.getAttribute('data-vn-pg-total') || '1', 10) || 1;
      const delta = parseInt(btn.getAttribute('data-vn-pg-delta') || '1', 10) || 1;
      vnStepPoseImageForAgent(ag, pk, total, delta);
      vnState.fullCgFocusAgent = ag;
      vnPlaySfx('next');
      vnRenderSprites();
    });
  });

  for(let i = 0; i < resolveJobs.length; i++){
    const job = resolveJobs[i];
    try{
      const res = await resolveCgEntry(job.entry, false);
      if(!vnState.open || !vnState.sr) return;
      const mediaEl = vnState.sr.getElementById(job.cardId + '-media');
      const cardEl = vnState.sr.getElementById(job.cardId);
      if(res && res.src){
        vnState.resolvedUrls[job.nm] = res.src;
      }
      if(mediaEl && res && res.src){
        const img = D.createElement('img');
        img.className = 'vn-card-img fade-in';
        img.src = res.src;
        img.alt = job.nm;
        mediaEl.replaceWith(img);
        if(cardEl){
          cardEl.addEventListener('click', e => {
            if(e.target && e.target.closest && (e.target.closest('.vn-pose-row') || e.target.closest('.vn-card-pager'))) return;
            openCgLightbox(res.src, job.nm, job.poseLabel);
          });
        }
      }
    }catch(e){}
  }
  vnSyncAmbientBackdrop();
  vnRenderEventCgStage();
}

function vnHighlightSpeakingSprite(){
  if(!vnState.sr) return;
  const curCue = vnState.cues[vnState.cueIdx] || {};
  const sp = curCue.speaker || '';
  const agents = vnState.activeAgents || [];
  agents.forEach((nm, idx) => {
    const el = vnState.sr.getElementById('vn-sp-card-' + idx);
    if(!el) return;
    el.classList.toggle('speaking', !!sp && sp === nm);
    el.classList.toggle('dimmed', !!sp && sp !== nm && agents.length > 1);
  });
  if(sp && agents.includes(sp)){
    vnState.fullCgFocusAgent = sp;
    vnSyncAmbientBackdrop(sp);
    if(vnState.fullCgMode) vnRenderEventCgStage();
  }
}

const VN_OPT_MODES = [
  { key: 'append',  cls: '',        label: '模式：追加叠加' },
  { key: 'replace', cls: 'replace', label: '模式：覆盖填入' },
  { key: 'direct',  cls: 'direct',  label: '模式：一键直发' }
];

function vnGetOptModeMeta(){
  return VN_OPT_MODES.find(m => m.key === vnState.optionMode) || VN_OPT_MODES[0];
}

function vnCycleOptMode(){
  const idx = VN_OPT_MODES.findIndex(m => m.key === vnState.optionMode);
  const next = VN_OPT_MODES[(idx + 1) % VN_OPT_MODES.length];
  vnState.optionMode = next.key;
  vnSavePrefs();
  vnToast('选项栏已切换为：' + next.label);
  return next;
}

function vnReadTavernDraft(){
  try{
    const _P = P || window;
    const pDoc = _P && _P.document ? _P.document : D;
    const ta = pDoc && pDoc.querySelector ? pDoc.querySelector('#send_textarea') : null;
    if(ta && typeof ta.value === 'string') return ta.value;
  }catch(e){}
  return vnState.draftText || '';
}

function vnWriteTavernDraft(val){
  const text = String(val || '');
  vnState.draftText = text;
  try{
    const _P = P || window;
    const pDoc = _P && _P.document ? _P.document : D;
    const ta = pDoc && pDoc.querySelector ? pDoc.querySelector('#send_textarea') : null;
    if(ta){
      ta.value = text;
      ta.dispatchEvent(new (_P.Event || Event)('input', { bubbles: true }));
    }
  }catch(e){}
}

function vnApplyOptionChoice(actionText){
  const t = String(actionText || '').trim();
  if(!t) return { action: 'noop', draft: vnState.draftText };
  const mode = vnState.optionMode || 'append';
  if(mode === 'direct'){
    vnState.choiceStackOpen = false;
    vnState.choiceDismissedFloor = vnState.mesId;
    vnWriteTavernDraft('');
    vnRenderChoiceStack();
    vnSendTextToTavern(t);
    return { action: 'sent', draft: '' };
  }
  const cur = vnReadTavernDraft().replace(/\s+$/, '');
  const nextVal = (mode === 'append' && cur) ? (cur + '\n' + t) : t;
  vnWriteTavernDraft(nextVal);
  const lineCnt = nextVal.split(/\n+/).filter(Boolean).length;
  vnToast(mode === 'append' ? `已追加叠加到草稿（共 ${lineCnt} 条，确认后再点发送）` : '已覆盖填入草稿（可继续编辑或点击发送）');
  return { action: mode, draft: nextVal };
}

function vnRenderChoiceStack(){
  if(!vnState.sr) return;
  const stack = vnState.sr.getElementById('vn-choice-stack');
  const optBtn = vnState.sr.getElementById('vn-btn-opts');
  if(!stack) return;
  const opts = vnState.optionsList || [];
  const atLast = vnState.cues.length > 0 && vnState.cueIdx === vnState.cues.length - 1;
  const shouldShow = opts.length > 0 && (vnState.choiceStackOpen || (atLast && vnState.choiceDismissedFloor !== vnState.mesId));

  if(optBtn) optBtn.classList.toggle('on', shouldShow);
  if(!shouldShow){
    stack.classList.remove('show');
    stack.innerHTML = '';
    return;
  }

  const mm = vnGetOptModeMeta();
  const curDraft = vnReadTavernDraft().trim();
  const draftLines = curDraft ? curDraft.split(/\n+/).filter(Boolean).length : 0;

  const draftBarHtml = curDraft ? `
    <div class="vn-choice-draft">
      <div class="vn-choice-draft-txt">${esc(curDraft)}</div>
      <div class="vn-choice-draft-acts">
        <span class="vn-choice-draft-cnt">📝 已暂存 ${draftLines} 条</span>
        <div class="vn-choice-draft-btns">
          <button type="button" class="vn-dbtn" id="vn-draft-clear">清空</button>
          <button type="button" class="vn-dbtn" id="vn-draft-edit">✏️ 修改</button>
          <button type="button" class="vn-dbtn send" id="vn-draft-send">🚀 发送</button>
        </div>
      </div>
    </div>
  ` : '';

  stack.innerHTML =
    '<div class="vn-choice-hd-row">' +
      '<div class="vn-choice-hd">NEXT ACTION (' + opts.length + ')</div>' +
      '<div style="display:flex;align-items:center;gap:5px;">' +
        '<button type="button" class="vn-opt-mode-btn ' + mm.cls + '" id="vn-stack-mode" title="点击切换：追加叠加 / 覆盖填入 / 一键直发">' + mm.label + '</button>' +
        '<button type="button" class="vn-choice-close" id="vn-choice-close" title="暂时收起选项栏">✕</button>' +
      '</div>' +
    '</div>' +
    '<div class="vn-choice-scroll">' +
    opts.map((o, i) => `
      <div class="vn-choice-row">
        <button type="button" class="vn-choice-btn tone-${o.tone || 'sfw'}" data-vn-stack-opt="${i}">
          <span class="vn-choice-idx">${o.idx || (i + 1)}</span>
          <span class="vn-choice-body">
            <span class="vn-choice-main">${o.emoji ? esc(o.emoji) + ' ' : ''}${esc(o.text)}</span>
            ${(o.cat || o.hint) ? `<span class="vn-choice-meta">${o.cat ? `<span class="vn-choice-cat">${esc(o.cat)}</span>` : ''}${o.hint ? `<span class="vn-choice-hint">${esc(o.hint)}</span>` : ''}</span>` : ''}
          </span>
        </button>
      </div>
    `).join('') +
    '</div>' +
    draftBarHtml;

  const modeBtn = stack.querySelector('#vn-stack-mode');
  if(modeBtn){
    modeBtn.addEventListener('click', e => {
      e.stopPropagation();
      vnCycleOptMode();
      vnRenderChoiceStack();
    });
  }
  const closeBtn = stack.querySelector('#vn-choice-close');
  if(closeBtn){
    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      vnState.choiceStackOpen = false;
      vnState.choiceDismissedFloor = vnState.mesId;
      vnRenderChoiceStack();
    });
  }
  stack.querySelectorAll('[data-vn-stack-opt]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const idx = parseInt(btn.getAttribute('data-vn-stack-opt'), 10);
      const item = opts[idx];
      if(!item) return;
      vnPlaySfx('choice');
      vnApplyOptionChoice(item.actionText || item.text);
      if(vnState.optionMode !== 'direct') vnRenderChoiceStack();
    });
  });

  const clrBtn = stack.querySelector('#vn-draft-clear');
  if(clrBtn) clrBtn.addEventListener('click', e => { e.stopPropagation(); vnWriteTavernDraft(''); vnRenderChoiceStack(); vnToast('已清空草稿'); });
  const editBtn = stack.querySelector('#vn-draft-edit');
  if(editBtn) editBtn.addEventListener('click', e => { e.stopPropagation(); vnOpenInputModal(false, vnReadTavernDraft()); });
  const sendBtn = stack.querySelector('#vn-draft-send');
  if(sendBtn) sendBtn.addEventListener('click', e => {
    e.stopPropagation();
    const toSend = vnReadTavernDraft().trim();
    if(!toSend) return;
    vnState.choiceStackOpen = false;
    vnState.choiceDismissedFloor = vnState.mesId;
    vnWriteTavernDraft('');
    vnRenderChoiceStack();
    vnSendTextToTavern(toSend);
  });

  stack.classList.toggle('at-end', !!atLast && !vnState.choiceStackOpen);
  stack.classList.add('show');
}

function vnRenderCurrentCue(instant){
  clearInterval(vnState.typeTimer);
  clearTimeout(vnState.autoTimer);
  vnStopGenPoll();
  vnState.isGenerating = false;
  if(!vnState.sr || !vnState.cues.length) return;

  const cue = vnState.cues[vnState.cueIdx];
  const np = vnState.sr.getElementById('vn-nameplate');
  const spName = vnState.sr.getElementById('vn-sp-name');
  const spFac = vnState.sr.getElementById('vn-sp-fac');
  const spMood = vnState.sr.getElementById('vn-sp-mood');
  const prog = vnState.sr.getElementById('vn-prog');
  const txtEl = vnState.sr.getElementById('vn-text');
  const prevBtn = vnState.sr.getElementById('vn-btn-prev');
  const nextArr = vnState.sr.getElementById('vn-btn-next');

  if(cue.speaker){
    np.classList.remove('narration');
    np.style.setProperty('--sp-bg', cue.color || '#d8fa00');
    np.style.setProperty('--sp-fg', '#090a0d');
    spName.textContent = cue.speaker;
    if(cue.faction){ spFac.textContent = cue.faction; spFac.style.display = 'inline'; }
    else spFac.style.display = 'none';
    if(spMood){
      if(cue.mood){ spMood.textContent = cue.mood; spMood.title = cue.mood; spMood.style.display = 'inline-block'; }
      else { spMood.title = ''; spMood.style.display = 'none'; }
    }
  }else{
    np.classList.add('narration');
    spName.textContent = '旁白';
    spFac.style.display = 'none';
    if(spMood) spMood.style.display = 'none';
  }

  prog.textContent = `${String(vnState.cueIdx + 1).padStart(2,'0')} / ${String(vnState.cues.length).padStart(2,'0')}`;
  vnRenderChoiceStack();
  prevBtn.disabled = vnState.cueIdx <= 0;
  txtEl.classList.toggle('is-quote', !!cue.isQuote);
  txtEl.classList.toggle('is-narration', !cue.isQuote);
  vnHighlightSpeakingSprite();
  vnApplySmartPoseForCurrentCue();
  vnTriggerCueFx(cue);

  const fullText = cue.text;
  const subText = cue.subText || '';
  const spd = VN_SPEEDS[vnState.speedIdx] || VN_SPEEDS[1];

  function renderCueTextHtml(visiblePrimary, showCursor){
    const curHtml = showCursor ? '<span class="vn-cursor"></span>' : '';
    if(!subText){
      txtEl.innerHTML = esc(visiblePrimary) + curHtml;
      return;
    }
    txtEl.innerHTML =
      '<div class="vn-main-line">' + esc(visiblePrimary) + curHtml + '</div>' +
      '<div class="vn-sub-trans"><span class="vn-sub-badge">JP·译</span><span>' + esc(subText) + '</span></div>';
  }

  if(instant || spd.ms <= 0){
    vnState.typing = false;
    vnState.typedLen = fullText.length;
    renderCueTextHtml(fullText, false);
    nextArr.classList.toggle('pulse', vnState.cueIdx < vnState.cues.length - 1);
    if(vnState.autoPlay) vnScheduleAutoAdvance();
    return;
  }

  vnState.typing = true;
  vnState.typedLen = 0;
  renderCueTextHtml('', true);
  nextArr.classList.remove('pulse');

  vnState.typeTimer = setInterval(() => {
    vnState.typedLen += 2;
    if(vnState.typedLen >= fullText.length){
      clearInterval(vnState.typeTimer);
      vnState.typing = false;
      vnState.typedLen = fullText.length;
      renderCueTextHtml(fullText, false);
      nextArr.classList.toggle('pulse', vnState.cueIdx < vnState.cues.length - 1);
      if(vnState.autoPlay) vnScheduleAutoAdvance();
    }else{
      renderCueTextHtml(fullText.slice(0, vnState.typedLen), false);
    }
  }, spd.ms);
}

function vnScheduleAutoAdvance(){
  clearTimeout(vnState.autoTimer);
  if(!vnState.autoPlay || !vnState.open) return;
  const spd = VN_SPEEDS[vnState.speedIdx] || VN_SPEEDS[1];
  vnState.autoTimer = setTimeout(() => {
    if(!vnState.autoPlay || !vnState.open) return;
    if(vnState.cueIdx < vnState.cues.length - 1){
      vnState.cueIdx++;
      vnRenderCurrentCue(false);
    }else{
      vnState.autoPlay = false;
      const b = vnState.sr && vnState.sr.getElementById('vn-btn-auto');
      if(b){ b.classList.remove('on'); b.textContent = '▶ AUTO'; }
      vnToast('本楼台词已播完，可点「💬 回复」推进下一楼');
    }
  }, spd.autoWait);
}

function vnNextOrFinish(){
  if(vnState.skipMode) vnStopSkip();
  if(vnState.typing){ vnRenderCurrentCue(true); return; }
  if(vnState.cueIdx < vnState.cues.length - 1){
    vnPlaySfx('next');
    vnState.cueIdx++;
    vnRenderCurrentCue(false);
  }else{
    const floors = vnGetAllFloors().filter(f => !f.isUser || f.id === 0);
    const pos = floors.findIndex(f => f.id === vnState.mesId);
    if(pos !== -1 && pos < floors.length - 1){
      vnLoadFloor(floors[pos + 1].id, 0);
    }else{
      vnOpenInputModal(vnState.optionsList.length > 0);
    }
  }
}

function vnPrevCue(){
  if(vnState.skipMode) vnStopSkip();
  if(vnState.cueIdx > 0){ vnPlaySfx('next'); vnState.cueIdx--; vnRenderCurrentCue(true); }
}

function vnStepFloor(delta){
  const floors = vnGetAllFloors();
  if(!floors.length) return;
  let pos = floors.findIndex(f => f.id === vnState.mesId);
  if(pos === -1) pos = floors.length - 1;
  const target = floors[pos + delta];
  if(target) vnLoadFloor(target.id, 0);
}

function vnLoadFloor(targetMesId, startCueIdx){
  const floors = vnGetAllFloors();
  if(!floors.length){ vnToast('当前聊天还没有剧情消息'); return; }
  vnState.lastFloorCount = floors.length;
  let floor = floors.find(f => f.id === targetMesId);
  if(!floor){
    for(let i = floors.length - 1; i >= 0; i--){
      if(!floors[i].isUser){ floor = floors[i]; break; }
    }
    if(!floor) floor = floors[floors.length - 1];
  }

  vnState.mesId = floor.id;
  const rawMes = floor.text || '';
  const statusRaw = zzzExtractLatestStatusFromRaw(rawMes);
  vnState.statusFields = statusRaw ? extractStatusFields(statusRaw) : null;
  vnState.optionsList = vnExtractOptionsList(rawMes);

  // On floor 0 (greeting), always allow fallback extraction even if user set custom <content> tag for AI replies
  const isGreetingDir = (floor.id === 0 && zzzIsDirectoryGreeting(rawMes));
  const extMeta = vnExtractNarrativeWithMeta(rawMes, vnState.contentTags, vnState.stripTags, floor.id === 0 ? true : vnState.fallbackIfNoTag);
  let narrative = extMeta.text;
  if(isGreetingDir){
    narrative = '当前停留在【第 1 页 · 35 页开场白总目录】。请直接在下方弹出的开场白列表中点选任意角色/剧情，即可直接以剧场模式开演♪';
  }

  // Show "📑 选开场" button whenever still at pre-chat floor 0 (chat length <= 1)
  const greetBtn = vnState.sr && vnState.sr.getElementById('vn-btn-greet');
  if(greetBtn){
    greetBtn.style.display = floors.length <= 1 ? 'inline-flex' : 'none';
    greetBtn.textContent = isGreetingDir ? '📑 选开场' : '📑 换开场';
  }

  vnState.activeAgents = vnParseFloorAgents(vnState.statusFields, narrative);
  vnState.cues = vnParseStoryToCues(narrative, vnState.activeAgents);
  vnState.cueIdx = Math.max(0, Math.min(startCueIdx || 0, vnState.cues.length - 1));

  const locTxtEl = vnState.sr.getElementById('vn-loc-txt');
  if(locTxtEl){
    locTxtEl.textContent = (vnState.statusFields && vnState.statusFields.Location) || '新艾利都 · 剧场模式';
  }

  vnStopSkip();
  vnState.choiceStackOpen = false;
  vnState.choiceDismissedFloor = -999;
  vnState.fullCgManual = null;
  vnState.fullCgFocusAgent = vnState.activeAgents[0] || '';
  vnState.resolvedUrls = {};
  vnState.lastSpeaker = '';
  const optBtn = vnState.sr.getElementById('vn-btn-opts');
  if(optBtn){
    optBtn.style.display = vnState.optionsList.length ? 'inline-flex' : 'none';
    optBtn.textContent = vnState.optionsList.length ? ('⚡ 选项 (' + vnState.optionsList.length + ')') : '⚡ 选项';
  }

  vnRenderFloorSelect(floors);
  vnRenderBackdrop(floor);
  if(vnState.autoPose) vnApplySmartPoseForCurrentCue(true);
  vnRenderSprites();
  vnRenderCurrentCue(false);
  if(!isGreetingDir && vnState.statusFields && vnState.statusFields.Location){
    vnShowEyecatch(vnState.statusFields.Location, vnState.statusFields.Time || '');
  }
  if(isGreetingDir){
    setTimeout(() => { if(vnState.open) vnOpenGreetingPickerModal(); }, 60);
  }
}

function vnOpenGreetingPickerModal(){
  if(!vnState.sr) return;
  const modal = vnState.sr.getElementById('vn-modal');
  const title = vnState.sr.getElementById('vn-sheet-title');
  const body = vnState.sr.getElementById('vn-sheet-body');
  title.textContent = '📑 直接选择开场白 · 在剧场模式中开演';

  const canon = zzzGetCanonicalGreetings();
  const dirText = (canon && canon[0]) ? canon[0] : (vnGetAllFloors()[0]?.text || '');
  const sections = zzzParseGreetingCatalog(dirText) || [];
  const allItems = [];
  if(zzzHotState && Array.isArray(zzzHotState.greetings) && zzzHotState.greetings.length){
    zzzHotState.greetings.forEach((cg, idx) => {
      allItems.push({
        isCloud: true,
        cloudId: cg.id || ('cloud_' + idx),
        cloudObj: cg,
        page: cg.badge || ('C' + String(idx + 1).padStart(2, '0')),
        title: cg.title || cg.character || '云端开场白',
        desc: (cg.faction ? (cg.faction + ' · ') : '') + (cg.summary || ''),
        secTitle: '☁️ 云端高张力 1v1 专场'
      });
    });
  }
  sections.forEach(sec => {
    (sec.items || []).forEach(it => allItems.push({ ...it, secTitle: sec.title }));
  });

  if(!allItems.length && canon && canon.length > 1){
    for(let p = 2; p <= canon.length; p++){
      const firstLn = String(canon[p - 1] || '').replace(/<!--[\s\S]*?-->/g, '').trim().split('\n')[0].slice(0, 42);
      allItems.push({ page: p, title: '第 ' + p + ' 页开场白', desc: firstLn, secTitle: '全部开场白' });
    }
  }

  body.innerHTML = `
    <input type="text" class="vn-inp" id="vn-gp-search" placeholder="🔍 搜索角色或开场白（如：塞西莉亚 / 知更鸟 / 卡芙卡 / 星见雅 / 仪玄）…" />
    <div id="vn-gp-list" style="display:flex;flex-direction:column;gap:7px;"></div>
  `;

  const searchInp = body.querySelector('#vn-gp-search');
  const listEl = body.querySelector('#vn-gp-list');

  function renderList(q){
    const kw = String(q || '').trim().toLowerCase();
    const filtered = allItems.filter(it => !kw || (it.title + ' ' + it.desc + ' ' + it.secTitle + ' p' + it.page).toLowerCase().includes(kw));
    if(!filtered.length){
      listEl.innerHTML = '<div class="vn-st-card"><div class="vn-st-v">没有找到匹配的开场白。</div></div>';
      return;
    }
    listEl.innerHTML = filtered.map(it => {
      if(it.isCloud){
        return `
      <button type="button" class="vn-opt-item" data-vn-pick-cloud="${esc(it.cloudId)}" data-vn-pick-title="${esc(it.title)}">
        <span style="display:inline-block;background:#ff2a7a;color:#fff;font-weight:900;font-size:11px;padding:1px 7px;border-radius:6px;margin-right:7px;">☁️ ${esc(it.page)}</span>
        <span style="color:#fff;font-weight:900;">${esc(it.title)}</span>
        <div style="font-size:11.5px;color:#fda4af;font-weight:500;margin-top:3px;">${esc(it.desc || it.secTitle)}</div>
      </button>`;
      }
      return `
      <button type="button" class="vn-opt-item" data-vn-pick-page="${it.page}" data-vn-pick-title="${esc(it.title)}">
        <span style="display:inline-block;background:#d8fa00;color:#000;font-weight:900;font-size:11px;padding:1px 7px;border-radius:6px;margin-right:7px;">P${String(it.page).padStart(2,'0')}</span>
        <span style="color:#fff;font-weight:900;">${esc(it.title)}</span>
        <div style="font-size:11.5px;color:#9ca3af;font-weight:500;margin-top:3px;">${esc(it.desc || it.secTitle)}</div>
      </button>`;
    }).join('');

    listEl.querySelectorAll('[data-vn-pick-cloud]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const cid = btn.getAttribute('data-vn-pick-cloud');
        const item = allItems.find(x => x.isCloud && x.cloudId === cid);
        if(!item || !item.cloudObj) return;
        modal.classList.remove('open');
        vnToast(`正在加载云端开场白 · ${item.title}…`);
        try{ await zzzSwitchToCloudGreeting(item.cloudObj); }catch(e){}
        setTimeout(() => {
          if(!vnState.open) return;
          parseAllMessages();
          vnLoadDirectText(0, item.cloudObj.content);
        }, 180);
      });
    });

    listEl.querySelectorAll('[data-vn-pick-page]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pg = parseInt(btn.getAttribute('data-vn-pick-page'), 10);
        const tl = btn.getAttribute('data-vn-pick-title') || ('第 ' + pg + ' 页');
        modal.classList.remove('open');
        vnToast(`正在切至 P${String(pg).padStart(2,'0')} · ${tl}…`);
        try{
          await zzzSwitchToGreetingPage(pg, tl);
        }catch(e){}
        // Immediately load the chosen greeting directly into Theater Mode (use canonical fallback if ST sync lags 100ms)
        setTimeout(() => {
          if(!vnState.open) return;
          parseAllMessages();
          const curFloors = vnGetAllFloors();
          const f0 = curFloors.find(f => f.id === 0);
          if(f0 && !zzzIsDirectoryGreeting(f0.text)){
            vnLoadFloor(0, 0);
          }else if(canon && canon[pg - 1]){
            // Direct optimistic render from canonical greeting while ST finishes DOM refresh
            vnLoadDirectText(0, canon[pg - 1]);
          }
        }, 220);
      });
    });
  }

  searchInp.addEventListener('input', () => renderList(searchInp.value));
  renderList('');
  modal.classList.add('open');
}

function vnLoadDirectText(mesId, rawMes){
  vnState.mesId = mesId;
  const statusRaw = zzzExtractLatestStatusFromRaw(rawMes);
  vnState.statusFields = statusRaw ? extractStatusFields(statusRaw) : null;
  vnState.optionsList = vnExtractOptionsList(rawMes);
  const extMeta = vnExtractNarrativeWithMeta(rawMes, vnState.contentTags, vnState.stripTags, true);
  const narrative = extMeta.text;
  vnState.activeAgents = vnParseFloorAgents(vnState.statusFields, narrative);
  vnState.cues = vnParseStoryToCues(narrative, vnState.activeAgents);
  vnState.cueIdx = 0;
  const locTxtEl = vnState.sr && vnState.sr.getElementById('vn-loc-txt');
  if(locTxtEl){
    locTxtEl.textContent = (vnState.statusFields && vnState.statusFields.Location) || '新艾利都 · 剧场模式';
  }
  vnRenderBackdrop({ id: mesId, text: rawMes });
  vnRenderSprites();
  vnRenderCurrentCue(false);
}

function vnOpenHistoryModal(){
  const modal = vnState.sr.getElementById('vn-modal');
  const title = vnState.sr.getElementById('vn-sheet-title');
  const body = vnState.sr.getElementById('vn-sheet-body');
  title.textContent = `📜 剧情回看 Backlog（#${vnState.mesId} · 共 ${vnState.cues.length} 句，点击任意一句跳转）`;
  body.innerHTML = vnState.cues.map((c, i) => {
    const sp = c.speaker || '';
    const col = sp ? (c.color || '#d8fa00') : '#64748b';
    const avUrl = sp ? (getCustomAgentAvatar(sp) || vnState.resolvedUrls[sp] || '') : '';
    const avHtml = `<span class="vn-hist-av" style="background:${col};">${avUrl ? `<img src="${esc(avUrl)}" alt="${esc(sp)}" />` : esc((sp || '旁').slice(0,1))}</span>`;
    return `
      <div class="vn-hist-item ${i === vnState.cueIdx ? 'cur' : ''}" data-vn-jump="${i}">
        <div class="vn-hist-head">
          ${avHtml}
          <div class="vn-hist-sp" style="color:${sp ? col : '#9ca3af'};margin:0;">${esc(sp || '旁白')} <span style="opacity:.55;font-weight:600;">#${i+1}</span></div>
          ${c.mood ? `<span class="vn-hist-mood">${esc(c.mood)}</span>` : ''}
        </div>
        <div class="vn-hist-txt">${esc(c.text)}${c.subText ? `<div style="margin-top:4px;font-size:12px;color:#cbd5e1;border-left:2px solid #d8fa00;padding-left:7px;">${esc(c.subText)}</div>` : ''}</div>
      </div>
    `;
  }).join('');
  body.querySelectorAll('[data-vn-jump]').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.getAttribute('data-vn-jump'), 10);
      if(!isNaN(idx)){
        vnPlaySfx('choice');
        vnState.cueIdx = idx;
        modal.classList.remove('open');
        vnRenderCurrentCue(true);
      }
    });
  });
  modal.classList.add('open');
  const curItem = body.querySelector('.vn-hist-item.cur');
  if(curItem) setTimeout(() => { try{ curItem.scrollIntoView({ block: 'center' }); }catch(e){} }, 30);
}

function vnOpenStatusModal(){
  const modal = vnState.sr.getElementById('vn-modal');
  const title = vnState.sr.getElementById('vn-sheet-title');
  const body = vnState.sr.getElementById('vn-sheet-body');
  title.textContent = `📊 HDD 状态监测与绳网热帖（楼层 #${vnState.mesId}）`;
  const f = vnState.statusFields;
  if(!f){
    body.innerHTML = '<div class="vn-st-card"><div class="vn-st-v">本楼层暂未检测到 &lt;zzz_status&gt; 状态块。</div></div>';
  }else{
    const cards = [];
    if(f.Location) cards.push(`<div class="vn-st-card"><div class="vn-st-k">📍 LOCATION / 地点</div><div class="vn-st-v">${esc(f.Location)}</div></div>`);
    if(f.Character) cards.push(`<div class="vn-st-card"><div class="vn-st-k">👤 CHARACTER / 在场角色</div><div class="vn-st-v">${esc(f.Character)}</div></div>`);
    if(f.HDD_Monitor) cards.push(`<div class="vn-st-card"><div class="vn-st-k">⚡ HDD_MONITOR / 生理与信赖监测</div><div class="vn-st-v">${esc(f.HDD_Monitor)}</div></div>`);
    if(f.Thoughts) cards.push(`<div class="vn-st-card"><div class="vn-st-k">💭 THOUGHTS / 实时心声</div><div class="vn-st-v">${esc(f.Thoughts)}</div></div>`);
    if(f.Desire) cards.push(`<div class="vn-st-card"><div class="vn-st-k">🔥 DESIRE / 隐秘欲望</div><div class="vn-st-v">${esc(f.Desire)}</div></div>`);
    if(f.Appearance) cards.push(`<div class="vn-st-card"><div class="vn-st-k">👗 APPEARANCE / 衣装与状态</div><div class="vn-st-v">${esc(f.Appearance)}</div></div>`);
    if(f.InterKnot) cards.push(`<div class="vn-st-card"><div class="vn-st-k">🌐 INTER-KNOT / 绳网热帖与私密影像</div><div class="vn-st-v">${esc(f.InterKnot)}</div></div>`);
    body.innerHTML = cards.join('');
  }
  modal.classList.add('open');
}

function vnUpdateSettingsButton(){
  if(!vnState.sr) return;
  const btn = vnState.sr.getElementById('vn-btn-settings');
  if(!btn) return;
  const cTags = vnParseTagList(vnState.contentTags);
  const oTags = vnParseTagList(vnState.optionTags);
  const sTags = vnParseTagList(vnState.stripTags);
  const hasCustom = !!(cTags.length || oTags.length || sTags.length);
  btn.classList.toggle('cyan', hasCustom);
  btn.classList.toggle('dim', !hasCustom);
  btn.textContent = '⚙️ 设置';
  const hints = [];
  if(cTags.length) hints.push('正文: ' + cTags.map(t => '<' + t + '>').join('/'));
  if(oTags.length) hints.push('选项: ' + oTags.map(t => '<' + t + '>').join('/'));
  if(sTags.length) hints.push('剔除: ' + sTags.map(t => '<' + t + '>').join('/'));
  btn.title = hints.length ? ('剧场设置（' + hints.join(' · ') + '）') : '自定义正文识别标签、主角头像与对话气泡设置';
}

function vnOpenSettingsModal(){
  const modal = vnState.sr.getElementById('vn-modal');
  const title = vnState.sr.getElementById('vn-sheet-title');
  const body = vnState.sr.getElementById('vn-sheet-body');
  title.textContent = '⚙️ 剧场正文识别与过滤设置';

  const floors = vnGetAllFloors();
  const curFloor = floors.find(f => f.id === vnState.mesId) || floors[floors.length - 1] || null;
  const rawSample = curFloor ? (curFloor.text || '') : '';

  body.innerHTML = `
    <div class="vn-set-group">
      <div class="vn-set-lbl">
        <span>🎯 正文识别标签（只提取标签内的正文）</span>
      </div>
      <div class="vn-set-hint">不同预设包裹正文的标签不同。输入标签名即可（例如 <code>&lt;content&gt;</code> 或 <code>content</code>），多个标签用逗号隔开按先后顺序匹配；<b>留空</b>则自动识别全部正文。</div>
      <input type="text" class="vn-inp" id="vn-set-ctags" value="${esc(vnState.contentTags)}" placeholder="例如：<content> 或 <content>, <story>, <正文>（留空=自动）" />
      <div class="vn-chip-row">
        <button type="button" class="vn-chip" data-ctag="">自动（清空）</button>
        <button type="button" class="vn-chip" data-ctag="<content>">&lt;content&gt;</button>
        <button type="button" class="vn-chip" data-ctag="<story>">&lt;story&gt;</button>
        <button type="button" class="vn-chip" data-ctag="<main>">&lt;main&gt;</button>
        <button type="button" class="vn-chip" data-ctag="<text>">&lt;text&gt;</button>
        <button type="button" class="vn-chip" data-ctag="<正文>">&lt;正文&gt;</button>
      </div>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-fallback" ${vnState.fallbackIfNoTag ? 'checked' : ''} />
        <span>当前楼层不含上述标签时（例如第 0 楼开场白），自动回退常规正文识别（推荐开启）</span>
      </label>
    </div>

    <div class="vn-set-group">
      <div class="vn-set-lbl"><span>⚡ 行动选项栏识别标签（默认识别世界书 &lt;zzz_options&gt;）</span></div>
      <div class="vn-set-hint">留空默认识别本卡自带的 <code>&lt;zzz_options&gt;</code>（支持 1~9 条四段式行动选项）。如果使用其他预设自带的选项栏，填上对应标签（如 <code>&lt;options&gt;</code>、<code>&lt;choices&gt;</code>）即可在剧场中自动渲染成绝区零斜切选项栏，且自动从正文中隐藏。</div>
      <input type="text" class="vn-inp" id="vn-set-otags" value="${esc(vnState.optionTags)}" placeholder="留空=默认 <zzz_options>；自定义如：<options>, <choices>, <行动选项>" />
      <div class="vn-chip-row">
        <button type="button" class="vn-chip" data-otag="">默认（&lt;zzz_options&gt;）</button>
        <button type="button" class="vn-chip" data-otag="<options>">&lt;options&gt;</button>
        <button type="button" class="vn-chip" data-otag="<choices>">&lt;choices&gt;</button>
        <button type="button" class="vn-chip" data-otag="<actions>">&lt;actions&gt;</button>
        <button type="button" class="vn-chip" data-otag="<选项>">&lt;选项&gt;</button>
        <button type="button" class="vn-chip" data-otag="<行动选项>">&lt;行动选项&gt;</button>
      </div>
    </div>

    <div class="vn-set-group">
      <div class="vn-set-lbl"><span>🎬 Galgame 剧场演出体验（v1.4.3.3）</span></div>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-ambient" ${vnState.ambientBlur ? 'checked' : ''} />
        <span>柔焦氛围底 + 时段色温光晕（自动取当前立绘做柔焦底图，告别黑底）</span>
      </label>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-fullcg" ${vnState.autoFullCg ? 'checked' : ''} />
        <span>切到 NSFW 姿势时自动展开全屏 Event CG（可随时点顶栏「🖼️ 全屏CG」或按 F 切换）</span>
      </label>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-autopose" ${vnState.autoPose ? 'checked' : ''} />
        <span>智能姿势切镜（SFW 阶段自动切 日常/娇羞/微乱；开启 NSFW 后自动切 10+1 姿势与高潮余韵；手动点击锁定本楼）</span>
      </label>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-fx" ${vnState.fxEnabled ? 'checked' : ''} />
        <span>情绪微动效与转场横幅（微震屏 / 柔白高光闪 / 心跳粉红暗角 / 地点转场 / 专属 CG 闪条）</span>
      </label>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-sfx" ${vnState.sfxEnabled ? 'checked' : ''} />
        <span>Web Audio 零外链轻音效（卡带翻页轻音 / 确认音 / 专属 CG 提示音，快捷键 M 静音）</span>
      </label>
    </div>

    <div class="vn-set-group">
      <div class="vn-set-lbl"><span>💬 普通 RP 对话气泡美化（不开剧场也生效）</span></div>
      <label class="vn-chk-row">
        <input type="checkbox" id="vn-set-bubble" ${vnState.bubbleEnabled ? 'checked' : ''} />
        <span>自动将 <code>◆ 角色名（神态）：「对白」</code> 渲染为绝区零风格对话气泡 + 角色 SFW 圆形小头像</span>
      </label>
    </div>

    <div class="vn-set-group">
      <div class="vn-set-lbl"><span>🧹 额外屏蔽标签（可选 · 剔除预设杂项）</span></div>
      <div class="vn-set-hint">默认已自动屏蔽 <code>&lt;think&gt;</code>、<code>&lt;zzz_status&gt;</code>、<code>&lt;zzz_options&gt;</code>。如果预设正文里还夹带了其它杂项标签，填在这里一键剔除（逗号隔开）。</div>
      <input type="text" class="vn-inp" id="vn-set-stags" value="${esc(vnState.stripTags)}" placeholder="例如：<cot>, <summary>, <memory>, <memo>" />
    </div>

    <div class="vn-set-group">
      <div class="vn-set-lbl">
        <span>👁️ 当前楼层（#${curFloor ? curFloor.id : '-'}）实时提取预览<span class="vn-preview-tag" id="vn-prev-badge">自动</span></span>
      </div>
      <div class="vn-preview-box" id="vn-prev-box"></div>
      <div style="font-size:11.5px;font-weight:800;color:#00e5ff;margin-top:2px;" id="vn-prev-opt-stat">⚡ 选项识别：暂无</div>
    </div>

    <div class="vn-set-group" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.10);">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <div id="vn-uava-prev" style="width:36px;height:36px;border-radius:50%;overflow:hidden;background:#d8fa00;color:#000;border:2px solid #000;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;flex-shrink:0;">${getCustomUserAvatar() ? `<img src="${getCustomUserAvatar()}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : esc((getUserDisplayName()||'我').slice(0,1))}</div>
        <div>
          <div style="font-size:12px;font-weight:900;color:#fff;">👤 主角头像（${esc(getUserDisplayName())}）</div>
          <div style="font-size:10.5px;color:#9a9aa6;">与绳网大厅控制台同步 · 选本地图片即时生效</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="vn-cbtn" id="vn-uava-set" style="border-color:rgba(216,250,0,0.45);color:#d8fa00;">🖼️ 换头像</button>
        <button type="button" class="vn-cbtn" id="vn-uava-clr" style="${getCustomUserAvatar()?'':'display:none;'}color:#fca5a5;">↺ 恢复</button>
      </div>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px;">
      <button type="button" class="vn-cbtn" id="vn-set-reset">恢复默认</button>
      <button type="button" class="vn-cbtn chat-btn" id="vn-set-save">💾 保存并立即应用</button>
    </div>
  `;

  const inpC = body.querySelector('#vn-set-ctags');
  const inpO = body.querySelector('#vn-set-otags');
  const inpS = body.querySelector('#vn-set-stags');
  const prevOptStat = body.querySelector('#vn-prev-opt-stat');
  const chkFb = body.querySelector('#vn-set-fallback');
  const chkBub = body.querySelector('#vn-set-bubble');
  const chkAmb = body.querySelector('#vn-set-ambient');
  const chkFcg = body.querySelector('#vn-set-fullcg');
  const chkAp = body.querySelector('#vn-set-autopose');
  const chkFx = body.querySelector('#vn-set-fx');
  const chkSfx = body.querySelector('#vn-set-sfx');
  const prevBox = body.querySelector('#vn-prev-box');
  const prevBadge = body.querySelector('#vn-prev-badge');

  function refreshPreview(){
    const meta = vnExtractNarrativeWithMeta(rawSample, inpC.value, inpS.value, chkFb.checked);
    const cues = vnParseStoryToCues(meta.text, vnState.activeAgents || []);
    if(meta.matchedTag){
      prevBadge.textContent = '命中 ' + meta.matchedTag + ' · ' + cues.length + ' 句';
    }else if(meta.usedFallback){
      prevBadge.textContent = '本楼无此标签 → 已回退常规 · ' + cues.length + ' 句';
    }else if(vnParseTagList(inpC.value).length && !meta.text){
      prevBadge.textContent = '未命中（已禁回退）· 0 句';
    }else{
      prevBadge.textContent = '自动模式 · ' + cues.length + ' 句';
    }
    if(!meta.text){
      prevBox.textContent = '（未提取到任何正文：请检查标签名是否与当前预设一致，或开启回退选项）';
    }else{
      const sample = meta.text.length > 360 ? (meta.text.slice(0, 360) + '…') : meta.text;
      prevBox.textContent = sample;
    }
    if(prevOptStat && inpO){
      const oMeta = vnExtractOptionsWithMeta(rawSample, inpO.value);
      if(oMeta.items.length){
        prevOptStat.textContent = '⚡ 选项栏命中 ' + oMeta.matchedTag + ' · 提取出 ' + oMeta.items.length + ' 项（首项：' + oMeta.items[0].text.slice(0, 26) + (oMeta.items[0].text.length > 26 ? '…' : '') + '）';
      }else{
        prevOptStat.textContent = '⚡ 选项栏：当前楼层未检测到选项（待检测：' + (vnParseTagList(inpO.value).map(x=>'<'+x+'>').join(' / ') || '<zzz_options>') + '）';
      }
    }
  }

  inpC.addEventListener('input', refreshPreview);
  if(inpO) inpO.addEventListener('input', refreshPreview);
  inpS.addEventListener('input', refreshPreview);
  body.querySelectorAll('[data-otag]').forEach(btn => {
    btn.addEventListener('click', () => {
      if(inpO) inpO.value = btn.getAttribute('data-otag') || '';
      refreshPreview();
    });
  });
  chkFb.addEventListener('change', refreshPreview);
  body.querySelectorAll('[data-ctag]').forEach(btn => {
    btn.addEventListener('click', () => {
      inpC.value = btn.getAttribute('data-ctag') || '';
      refreshPreview();
    });
  });
  const vnUAvaPrev = body.querySelector('#vn-uava-prev');
  const vnUAvaSet = body.querySelector('#vn-uava-set');
  const vnUAvaClr = body.querySelector('#vn-uava-clr');
  function syncVnUAvaPreview(){
    const u = getCustomUserAvatar();
    const nm = getUserDisplayName() || '我';
    if(vnUAvaPrev) vnUAvaPrev.innerHTML = u ? `<img src="${u}" style="width:100%;height:100%;object-fit:cover;display:block;" />` : esc(nm.slice(0, 1));
    if(vnUAvaClr) vnUAvaClr.style.display = u ? '' : 'none';
  }
  if(vnUAvaSet) vnUAvaSet.addEventListener('click', () => {
    pickLocalImageAsAvatarDataUrl(async (dataUrl) => {
      await saveCustomAvatarToIdb(ZZZ_AVA_USER_KEY, dataUrl);
      syncVnUAvaPreview();
      vnToast('已更新主角自定义头像');
    });
  });
  if(vnUAvaClr) vnUAvaClr.addEventListener('click', async () => {
    await deleteCustomAvatarFromIdb(ZZZ_AVA_USER_KEY);
    syncVnUAvaPreview();
    vnToast('已恢复主角默认头像');
  });
  body.querySelector('#vn-set-reset').addEventListener('click', () => {
    inpC.value = '';
    if(inpO) inpO.value = '';
    inpS.value = '';
    chkFb.checked = true;
    if(chkBub) chkBub.checked = true;
    if(chkAmb) chkAmb.checked = true;
    if(chkFcg) chkFcg.checked = true;
    if(chkAp) chkAp.checked = true;
    if(chkFx) chkFx.checked = true;
    if(chkSfx) chkSfx.checked = true;
    refreshPreview();
  });
  body.querySelector('#vn-set-save').addEventListener('click', () => {
    vnState.contentTags = String(inpC.value || '').trim();
    vnState.optionTags = inpO ? String(inpO.value || '').trim() : '';
    vnState.stripTags = String(inpS.value || '').trim();
    vnState.fallbackIfNoTag = !!chkFb.checked;
    if(chkBub) vnState.bubbleEnabled = !!chkBub.checked;
    if(chkAmb) vnState.ambientBlur = !!chkAmb.checked;
    if(chkFcg) vnState.autoFullCg = !!chkFcg.checked;
    if(chkAp) vnState.autoPose = !!chkAp.checked;
    if(chkFx) vnState.fxEnabled = !!chkFx.checked;
    if(chkSfx) vnState.sfxEnabled = !!chkSfx.checked;
    try{ zzzSyncAllDialogueBubbles(true); }catch(e){}
    vnSavePrefs();
    vnUpdateSettingsButton();
    modal.classList.remove('open');
    vnLoadFloor(vnState.mesId, vnState.cueIdx);
    const tList = vnParseTagList(vnState.contentTags);
    vnToast(tList.length ? ('已启用正文标签提取：' + tList.map(x => '<' + x + '>').join(' / ')) : '已切回自动正文识别模式');
  });

  refreshPreview();
  modal.classList.add('open');
}

function vnSendTextToTavern(text){
  const t = String(text || '').trim();
  if(!t) return;
  vnSetGenerating(true);
  try{
    const _P = P || window;
    const pDoc = _P && _P.document ? _P.document : D;
    const ta = pDoc.querySelector('#send_textarea');
    const sb = pDoc.querySelector('#send_but');
    if(ta && sb){
      ta.value = t;
      ta.dispatchEvent(new (_P.Event || Event)('input', { bubbles: true }));
      sb.click();
      return;
    }
    const fn = (typeof triggerSlash === 'function') ? triggerSlash : (_P && typeof _P.triggerSlash === 'function' ? _P.triggerSlash : null);
    if(fn){ fn('/send ' + t.replace(/\|/g, '｜') + ' | /trigger'); return; }
  }catch(e){}
  vnSetGenerating(false);
  vnToast('未检测到酒馆发送框，请退出剧场后手动发送');
}

function vnTriggerRegenerate(){
  vnSetGenerating(true);
  try{
    const _P = P || window;
    const fn = (typeof triggerSlash === 'function') ? triggerSlash : (_P && typeof _P.triggerSlash === 'function' ? _P.triggerSlash : null);
    if(fn){ fn('/regenerate'); return; }
    const pDoc = _P && _P.document ? _P.document : D;
    const regenBtn = pDoc.querySelector('#option_regenerate');
    if(regenBtn){ regenBtn.click(); return; }
  }catch(e){}
  vnSetGenerating(false);
  vnToast('触发重生成失败，请退出剧场手动操作');
}

function vnOpenInputModal(focusOpts, prefillText){
  const modal = vnState.sr.getElementById('vn-modal');
  const title = vnState.sr.getElementById('vn-sheet-title');
  const body = vnState.sr.getElementById('vn-sheet-body');
  title.textContent = vnState.optionsList.length ? '💬 回复与行动选项（防误触三模式）' : '💬 发送行动 / 对话推进剧情';

  const mm = vnGetOptModeMeta();
  const optsHtml = vnState.optionsList.length ? `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
      <span style="font-size:11.5px;font-weight:900;color:#d8fa00;">⚡ 本楼行动选项（按当前模式填入或发送）</span>
      <button type="button" class="vn-opt-mode-btn ${mm.cls}" id="vn-modal-opt-mode">${mm.label}</button>
    </div>
    <div class="vn-opt-list">
      ${vnState.optionsList.map((o, i) => `
        <button type="button" class="vn-opt-item ${o.isNsfw ? 'nsfw' : ''}" data-vn-opt-idx="${i}">${o.idx || (i+1)}. ${o.emoji ? esc(o.emoji) + ' ' : ''}${esc(o.text)}${o.cat ? ' (' + esc(o.cat) + ')' : ''}</button>
      `).join('')}
    </div>
  ` : '';

  body.innerHTML = `
    ${optsHtml}
    <div style="font-size:11.5px;font-weight:900;color:#d8fa00;margin-top:${optsHtml ? '6px' : '0'};">✍️ 回复草稿（可叠加多条选项或自由修改）</div>
    <textarea class="vn-ta" id="vn-input-ta" placeholder="输入你的动作或对话，或点击上方选项追加叠加，Ctrl+Enter 快速发送…"></textarea>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <button type="button" class="vn-cbtn" id="vn-input-clear">🗑 清空</button>
      <div style="display:flex;gap:8px;">
        <button type="button" class="vn-cbtn" id="vn-input-cancel">关闭</button>
        <button type="button" class="vn-cbtn chat-btn" id="vn-input-send">🚀 发送并生成下一楼</button>
      </div>
    </div>
  `;

  const ta = body.querySelector('#vn-input-ta');
  const initialDraft = typeof prefillText === 'string' ? prefillText : vnReadTavernDraft();
  if(initialDraft) ta.value = initialDraft;

  ta.addEventListener('input', () => vnWriteTavernDraft(ta.value));

  const mBtn = body.querySelector('#vn-modal-opt-mode');
  if(mBtn){
    mBtn.addEventListener('click', () => {
      const nxt = vnCycleOptMode();
      mBtn.className = 'vn-opt-mode-btn ' + nxt.cls;
      mBtn.textContent = nxt.label;
      vnRenderChoiceStack();
    });
  }

  body.querySelectorAll('[data-vn-opt-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-vn-opt-idx'), 10);
      const item = vnState.optionsList[idx];
      if(!item) return;
      const act = item.actionText || item.text;
      if(vnState.optionMode === 'direct'){
        modal.classList.remove('open');
        vnApplyOptionChoice(act);
        return;
      }
      const cur = (ta.value || '').replace(/\s+$/, '');
      const nextVal = (vnState.optionMode === 'append' && cur) ? (cur + '\n' + act) : act;
      ta.value = nextVal;
      vnWriteTavernDraft(nextVal);
      vnRenderChoiceStack();
      vnToast(vnState.optionMode === 'append' ? '已追加叠加到下方输入框' : '已覆盖填入下方输入框');
      try{ ta.focus(); ta.scrollTop = ta.scrollHeight; }catch(e){}
    });
  });

  body.querySelector('#vn-input-clear').addEventListener('click', () => {
    ta.value = '';
    vnWriteTavernDraft('');
    vnRenderChoiceStack();
  });
  body.querySelector('#vn-input-cancel').addEventListener('click', () => {
    vnWriteTavernDraft(ta.value);
    vnRenderChoiceStack();
    modal.classList.remove('open');
  });
  const doSend = () => {
    const val = (ta.value || '').trim();
    if(!val){ vnToast('请先输入内容'); return; }
    vnWriteTavernDraft('');
    vnState.choiceStackOpen = false;
    vnState.choiceDismissedFloor = vnState.mesId;
    vnRenderChoiceStack();
    modal.classList.remove('open');
    vnSendTextToTavern(val);
  };
  body.querySelector('#vn-input-send').addEventListener('click', doSend);
  ta.addEventListener('keydown', e => {
    if((e.ctrlKey || e.metaKey) && e.key === 'Enter'){ e.preventDefault(); doSend(); }
  });
  modal.classList.add('open');
  if(!focusOpts) setTimeout(() => { try{ ta.focus(); }catch(e){} }, 40);
}

function vnIsTavernBusy(){
  try{
    const _P = P || window;
    const pDoc = _P && _P.document ? _P.document : D;
    if(!pDoc) return false;
    const stopBtn = pDoc.querySelector('#mes_stop');
    if(stopBtn){
      const st = (_P.getComputedStyle || window.getComputedStyle)(stopBtn);
      if(st && st.display !== 'none' && st.visibility !== 'hidden' && stopBtn.offsetParent !== null){
        return true;
      }
    }
    const sendBtn = pDoc.querySelector('#send_but');
    if(sendBtn && sendBtn.classList && sendBtn.classList.contains('displayNone')) return true;
  }catch(e){}
  return false;
}

function vnStopGenPoll(){
  if(vnState.genPollTimer){
    clearInterval(vnState.genPollTimer);
    vnState.genPollTimer = null;
  }
}

function vnSyncLatestAiFloorIfChanged(showNotice){
  parseAllMessages();
  const floors = vnGetAllFloors();
  if(!floors.length) return false;
  let latestAi = floors[floors.length - 1];
  for(let i = floors.length - 1; i >= 0; i--){
    if(!floors[i].isUser){ latestAi = floors[i]; break; }
  }
  if(!latestAi) return false;
  const changed = (latestAi.id !== vnState.mesId) || (latestAi.id === vnState.genSnapAiId && (latestAi.text || '').length !== vnState.genSnapAiLen);
  if(changed){
    vnLoadFloor(latestAi.id, 0);
    if(showNotice) vnToast(`已同步楼层 #${latestAi.id}`);
    return true;
  }
  return false;
}

function vnSetGenerating(flag){
  vnState.isGenerating = !!flag;
  vnStopGenPoll();
  if(vnState.isGenerating){
    vnState.genStartAt = Date.now();
    // Snapshot latest AI floor before generation finishes
    const floors = vnGetAllFloors();
    let lastAi = null;
    for(let i = floors.length - 1; i >= 0; i--){
      if(!floors[i].isUser){ lastAi = floors[i]; break; }
    }
    vnState.genSnapAiId = lastAi ? lastAi.id : -1;
    vnState.genSnapAiLen = lastAi ? (lastAi.text || '').length : 0;

    // Lightweight 800ms watchdog while generating; auto-stops immediately once generation ends
    vnState.genPollTimer = setInterval(() => {
      if(!vnState.open || !vnState.isGenerating){ vnStopGenPoll(); return; }
      const elapsed = Date.now() - vnState.genStartAt;
      const busy = vnIsTavernBusy();
      // If ST is no longer busy after initial 1.6s grace window, clear banner & sync latest floor!
      if(elapsed >= 1600 && !busy){
        vnSetGenerating(false);
        vnSyncLatestAiFloorIfChanged(true);
        return;
      }
      // Hard safety ceiling: never stay stuck forever (180s)
      if(elapsed >= 180000){
        vnSetGenerating(false);
      }
    }, 800);
  }
  if(!vnState.sr) return;
  const b = vnState.sr.getElementById('vn-gen-banner');
  if(b) b.classList.toggle('show', vnState.isGenerating);
}

function vnOpenTheater(targetMesId){
  vnLoadPrefs();
  parseAllMessages();
  const dlg = vnEnsureDialog();
  vnState.open = true;
  vnState.autoPlay = false;
  vnState.uiHidden = false;
  const rootEl = vnState.sr.getElementById('vn-root');
  if(rootEl){
    rootEl.classList.toggle('eyecare', vnState.eyecare);
    rootEl.classList.remove('ui-hidden');
  }
  const spdBtn = vnState.sr.getElementById('vn-btn-speed');
  if(spdBtn) spdBtn.textContent = '⏩ ' + VN_SPEEDS[vnState.speedIdx].label;
  const autoBtn = vnState.sr.getElementById('vn-btn-auto');
  if(autoBtn){ autoBtn.classList.remove('on'); autoBtn.textContent = '▶ AUTO'; }
  vnStopSkip();
  vnState.lastEyecatchKey = '';
  vnUpdateNsfwButton();
  vnUpdateFullCgButton();
  vnUpdateSettingsButton();

  try{ if(!dlg.open) dlg.showModal(); }catch(e){ dlg.setAttribute('open', ''); }

  try{
    if(!vnState.cgUnsub && typeof cgSubscribers !== 'undefined'){
      const cb = () => { if(vnState.open) vnRenderSprites(); };
      cgSubscribers.add(cb);
      vnState.cgUnsub = () => cgSubscribers.delete(cb);
    }
  }catch(e){}
  vnLoadFloor(typeof targetMesId === 'number' ? targetMesId : -1, 0);
}

function vnCloseTheater(){
  vnState.open = false;
  vnState.returnAfterHub = false;
  vnStopSkip();
  vnState.autoPlay = false;
  clearInterval(vnState.typeTimer);
  clearTimeout(vnState.autoTimer);
  if(vnState.cgUnsub){ try{ vnState.cgUnsub(); }catch(e){} vnState.cgUnsub = null; }
  if(vnState.dialogEl){
    try{ if(vnState.dialogEl.open) vnState.dialogEl.close(); }catch(e){}
  }
}

function vnSuspendForHub(){
  vnState.returnAfterHub = true;
  vnState.savedHubFloor = vnState.mesId;
  vnState.savedHubCueIdx = vnState.cueIdx;
  vnStopSkip();
  vnState.open = false;
  vnState.autoPlay = false;
  clearInterval(vnState.typeTimer);
  clearTimeout(vnState.autoTimer);
  if(vnState.dialogEl){
    try{ if(vnState.dialogEl.open) vnState.dialogEl.close(); }catch(e){}
  }
}

function vnResumeFromHub(){
  if(!vnState.returnAfterHub) return;
  vnState.returnAfterHub = false;
  const fId = vnState.savedHubFloor;
  const cIdx = vnState.savedHubCueIdx;
  vnOpenTheater(fId);
  if(vnState.mesId === fId && cIdx > 0 && cIdx < vnState.cues.length){
    vnState.cueIdx = cIdx;
    vnRenderCurrentCue(true);
  }
}

function vnOnChatUpdated(eventName){
  if(!vnState.open) return;
  if(eventName === 'GENERATION_STARTED'){ vnSetGenerating(true); return; }
  if(eventName === 'GENERATION_STOPPED'){
    vnSetGenerating(false);
    vnSyncLatestAiFloorIfChanged(true);
    return;
  }
  if(eventName === 'MESSAGE_RECEIVED' || eventName === 'GENERATION_ENDED' || eventName === 'MESSAGE_SWIPED' || eventName === 'MESSAGE_EDITED' || eventName === 'MESSAGE_RENDERED'){
    if(eventName === 'MESSAGE_RENDERED'){
      // Only clear if ST finished generating (avoid premature clear during user-message render right after send)
      if(!vnIsTavernBusy()){
        const synced = vnSyncLatestAiFloorIfChanged(true);
        if(synced || (Date.now() - vnState.genStartAt >= 1200)) vnSetGenerating(false);
      }
      return;
    }
    vnSetGenerating(false);
    parseAllMessages();
    const floors = vnGetAllFloors();
    if(!floors.length) return;
    let latestAi = floors[floors.length - 1];
    for(let i = floors.length - 1; i >= 0; i--){
      if(!floors[i].isUser){ latestAi = floors[i]; break; }
    }
    if(eventName === 'MESSAGE_RECEIVED' || eventName === 'MESSAGE_SWIPED' || latestAi.id !== vnState.mesId){
      vnLoadFloor(latestAi.id, 0);
      vnToast(`已同步楼层 #${latestAi.id}`);
    }else if(eventName === 'MESSAGE_EDITED'){
      vnLoadFloor(vnState.mesId, vnState.cueIdx);
    }
  }
}

try{ mountUI(); }catch(e){ console.warn('[ZZZ Hub mountUI]', e); }
scheduleSync();
try{ initCgEngineOnBoot(); }catch(e){}
try{ zzzHotBootInit(); }catch(e){}
try{ vnLoadPrefs(); }catch(e){}
try{ cgSubscribers.add(() => { try{ zzzSyncAllDialogueBubbles(); }catch(e){} try{ scheduleHudSync(40); }catch(e){} }); }catch(e){}
try{ startNativeHudObserver(); scheduleHudSync(60); setTimeout(syncAllNativeHuds, 450); setTimeout(syncAllNativeHuds, 1200); }catch(e){}

try{
  const ev = TH.tavern_events || window.tavern_events;
  const on = TH.eventOn || window.eventOn;
  if(ev && typeof on === 'function'){
    ['GENERATION_STARTED','GENERATION_STOPPED','MESSAGE_RECEIVED','MESSAGE_EDITED','MESSAGE_DELETED','MESSAGE_SWIPED','CHAT_CHANGED','GENERATION_ENDED','MESSAGE_RENDERED'].forEach(k => {
      if(ev[k]) on(ev[k], () => {
        if(k === 'CHAT_CHANGED'){ loadSavedChatState(); syncDirectorPrompt(); }
        if(k === 'GENERATION_STARTED') syncDirectorPrompt();
        if(k === 'MESSAGE_RECEIVED' && consumeOneShotDirector()){
          const mask = D.getElementById('zzz-hub-mask');
          if(mask && mask.classList.contains('open')) showToast('单次导演事件已触发并自动复位');
        }
        scheduleSync();
        scheduleHudSync(50);
        try{ vnOnChatUpdated(k); }catch(e){}
      });
    });
  }
  try{
    const stCtx = P.SillyTavern && typeof P.SillyTavern.getContext === 'function' ? P.SillyTavern.getContext() : null;
    if(stCtx && stCtx.eventSource && typeof stCtx.eventSource.on === 'function' && stCtx.eventTypes){
      if(stCtx.eventTypes.CHAT_CHANGED){
        const onNativeChatChanged = () => {
          try{ loadSavedChatState(); syncDirectorPrompt(); scheduleSync(); scheduleHudSync(50); }catch(e){}
        };
        stCtx.eventSource.on(stCtx.eventTypes.CHAT_CHANGED, onNativeChatChanged);
        cleanupFns.push(() => { try{ if(typeof stCtx.eventSource.removeListener === 'function') stCtx.eventSource.removeListener(stCtx.eventTypes.CHAT_CHANGED, onNativeChatChanged); }catch(e){} });
      }
      if(stCtx.eventTypes.MESSAGE_SWIPED){
        const onNativeSwiped = (mesId) => {
          try{
            if((mesId == null || Number(mesId) === 0) && getCurrentChatLength() <= 1 && state){
              state.agents = {};
              state.openingSig = '';
            }
            parseAllMessages();
            scheduleHudSync(50);
          }catch(e){}
        };
        stCtx.eventSource.on(stCtx.eventTypes.MESSAGE_SWIPED, onNativeSwiped);
        cleanupFns.push(() => { try{ if(typeof stCtx.eventSource.removeListener === 'function') stCtx.eventSource.removeListener(stCtx.eventTypes.MESSAGE_SWIPED, onNativeSwiped); }catch(e){} });
      }
    }
  }catch(e){}
  const onBtn = TH.eventOnButton || window.eventOnButton;
  if(typeof onBtn === 'function'){
    onBtn('🎬 绝区零剧场模式', () => { if(!D.getElementById(ROOT_ID)){ try{ mountUI(); }catch(e){} } vnOpenTheater(); });
    onBtn('🌐 打开绳网大厅', () => {
      if(!D.getElementById(ROOT_ID)){ try{ mountUI(); }catch(e){} }
      parseAllMessages();
      setModalOpen(true);
    });
  }
}catch(e){}

window.addEventListener('pagehide', () => {
  try{
    runCleanups();
    clearTimeout(syncTimer);
    D.documentElement.classList.remove('zzz-hub-lock');
    const r = D.getElementById(ROOT_ID); if(r) r.remove();
    const s = D.getElementById(STYLE_ID); if(s) s.remove();
    const bs = D.getElementById(ZZZ_BUBBLE_STYLE_ID); if(bs) bs.remove();
    const lb = D.getElementById('zzz-cg-lightbox'); if(lb) lb.remove();
    try{ vnCloseTheater(); const vnd = D.getElementById('zzz-vn-theater'); if(vnd) vnd.remove(); }catch(e){}
    stopNativeHudEngine();
    clearCgBlobCache();
    zzzClearAllPromptInjections();
  }catch(e){}
});


})();
