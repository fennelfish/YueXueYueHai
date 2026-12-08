// 粤语学习内置内容数据（无需网络）

// 每日跟读课程，按 day 取模循环
const lessons = [
  {
    id: 'L001',
    scene: '见面问候',
    cantonese: '你好呀，好高兴认识你。',
    jyutping: 'nei5 hou2 aa3, hou2 gou1 hing1 sik6 nei5.',
    mandarin: '你好呀，很高兴认识你。',
    words: [
      { text: '认识', jyutping: 'sik6', mean: '认识' },
      { text: '高兴', jyutping: 'gou1 hing1', mean: '高兴' }
    ]
  },
  {
    id: 'L002',
    scene: '见面问候',
    cantonese: '早晨！今日精神唔错呀。',
    jyutping: 'zou2 san4! gam1 jat6 zing1 san4 m4 co3 aa3.',
    mandarin: '早上好！今天精神不错呀。',
    words: [
      { text: '早晨', jyutping: 'zou2 san4', mean: '早上好' },
      { text: '精神', jyutping: 'zing1 san4', mean: '精神' }
    ]
  },
  {
    id: 'L003',
    scene: '见面问候',
    cantonese: '食咗饭未呀？',
    jyutping: 'sik6 zo2 faan6 mei6 aa3?',
    mandarin: '吃饭了没？',
    words: [
      { text: '食咗', jyutping: 'sik6 zo2', mean: '吃了' },
      { text: '未', jyutping: 'mei6', mean: '还没' }
    ]
  },
  {
    id: 'L004',
    scene: '见面问候',
    cantonese: '好耐冇见，挂住你呀。',
    jyutping: 'hou2 noi6 mou5 gin3, gwaa3 zyu6 nei5 aa3.',
    mandarin: '好久不见，很想念你。',
    words: [
      { text: '挂住', jyutping: 'gwaa3 zyu6', mean: '想念' },
      { text: '好耐', jyutping: 'hou2 noi6', mean: '很久' }
    ]
  },
  {
    id: 'L005',
    scene: '见面问候',
    cantonese: '最近点呀？顺唔顺利呀？',
    jyutping: 'zeoi3 gan6 dim2 aa3? seon6 m4 seon6 lei6 aa3?',
    mandarin: '最近怎么样？顺不顺利？',
    words: [
      { text: '最近', jyutping: 'zeoi3 gan6', mean: '最近' },
      { text: '顺利', jyutping: 'seon6 lei6', mean: '顺利' }
    ]
  },
  {
    id: 'L006',
    scene: '见面问候',
    cantonese: '得闲饮茶，倾下偈啦。',
    jyutping: 'dak1 haan4 jam2 caa4, king1 haa5 kai2 laa1.',
    mandarin: '有空喝茶，聊聊天吧。',
    words: [
      { text: '倾偈', jyutping: 'king1 kai2', mean: '聊天' },
      { text: '得闲', jyutping: 'dak1 haan4', mean: '有空' }
    ]
  },
  {
    id: 'L007',
    scene: '见面问候',
    cantonese: '你去咗边度呀？搵你唔到。',
    jyutping: 'nei5 heoi3 zo2 bin1 dou6 aa3? wan2 nei5 m4 dou3.',
    mandarin: '你去哪儿了？找你不到。',
    words: [
      { text: '搵', jyutping: 'wan2', mean: '找' },
      { text: '边度', jyutping: 'bin1 dou6', mean: '哪里' }
    ]
  },
  {
    id: 'L008',
    scene: '见面问候',
    cantonese: '欢迎欢迎，入嚟坐啦。',
    jyutping: 'fun1 jing4 fun1 jing4, jap6 lai4 co5 laa1.',
    mandarin: '欢迎欢迎，进来坐吧。',
    words: [
      { text: '入嚟', jyutping: 'jap6 lai4', mean: '进来' },
      { text: '坐', jyutping: 'co5', mean: '坐' }
    ]
  },
  {
    id: 'L009',
    scene: '见面问候',
    cantonese: '请坐请坐，饮杯茶先。',
    jyutping: 'cing2 co5 cing2 co5, jam2 bui1 caa4 sin1.',
    mandarin: '请坐请坐，先喝杯茶。',
    words: [
      { text: '饮杯茶', jyutping: 'jam2 bui1 caa4', mean: '喝杯茶' },
      { text: '先', jyutping: 'sin1', mean: '先' }
    ]
  },
  {
    id: 'L010',
    scene: '见面问候',
    cantonese: '你贵姓呀？',
    jyutping: 'nei5 gwai3 sing3 aa3?',
    mandarin: '你贵姓呀？',
    words: [
      { text: '贵姓', jyutping: 'gwai3 sing3', mean: '贵姓' }
    ]
  },
  {
    id: 'L011',
    scene: '见面问候',
    cantonese: '我姓陈，叫我阿陈就得啦。',
    jyutping: 'ngo5 sing3 can4, giu3 ngo5 aa3 can4 zau6 dak1 laa1.',
    mandarin: '我姓陈，叫我阿陈就行。',
    words: [
      { text: '姓', jyutping: 'sing3', mean: '姓' },
      { text: '叫', jyutping: 'giu3', mean: '叫' }
    ]
  },
  {
    id: 'L012',
    scene: '见面问候',
    cantonese: '呢位系我老友，介绍下。',
    jyutping: 'nei1 wai2 hai6 ngo5 lou5 jau5, gaai3 siu6 haa5.',
    mandarin: '这位是我老朋友，介绍一下。',
    words: [
      { text: '老友', jyutping: 'lou5 jau5', mean: '老朋友' },
      { text: '介绍', jyutping: 'gaai3 siu6', mean: '介绍' }
    ]
  },
  {
    id: 'L013',
    scene: '见面问候',
    cantonese: '久仰大名，今日终于见到你。',
    jyutping: 'gau2 joeng5 daai6 ming4, gam1 jat6 zung1 jyu1 gin3 dou3 nei5.',
    mandarin: '久仰大名，今天终于见到你。',
    words: [
      { text: '大名', jyutping: 'daai6 ming4', mean: '大名' },
      { text: '终于', jyutping: 'zung1 jyu1', mean: '终于' }
    ]
  },
  {
    id: 'L014',
    scene: '见面问候',
    cantonese: '一路顺风，返到屋企话我知。',
    jyutping: 'jat1 lou6 seon6 fung1, faan1 dou3 uk1 kei2 waa6 ngo5 zi1.',
    mandarin: '一路顺风，到家告诉我。',
    words: [
      { text: '屋企', jyutping: 'uk1 kei2', mean: '家' },
      { text: '话我知', jyutping: 'waa6 ngo5 zi1', mean: '告诉我' }
    ]
  },
  {
    id: 'L015',
    scene: '见面问候',
    cantonese: '你真叻！咁快就搞掂。',
    jyutping: 'nei5 zan1 lek1! gam3 faai3 zau6 gaau2 dim6.',
    mandarin: '你真能干！这么快就搞定。',
    words: [
      { text: '叻', jyutping: 'lek1', mean: '能干' },
      { text: '搞掂', jyutping: 'gaau2 dim6', mean: '搞定' }
    ]
  },
  {
    id: 'L016',
    scene: '见面问候',
    cantonese: '得闲出来行下啦。',
    jyutping: 'dak1 haan4 ceot1 lai4 haang4 haa5 laa1.',
    mandarin: '有空出来走走吧。',
    words: [
      { text: '得闲', jyutping: 'dak1 haan4', mean: '有空' },
      { text: '行下', jyutping: 'haang4 haa5', mean: '走走' }
    ]
  },
  {
    id: 'L017',
    scene: '见面问候',
    cantonese: '最近忙乜嘢呀？',
    jyutping: 'zeoi3 gan6 mong4 mat1 je5 aa3?',
    mandarin: '最近忙什么呢？',
    words: [
      { text: '忙', jyutping: 'mong4', mean: '忙' },
      { text: '乜嘢', jyutping: 'mat1 je5', mean: '什么' }
    ]
  },
  {
    id: 'L018',
    scene: '见面问候',
    cantonese: '周末有乜好去处呀？',
    jyutping: 'zau1 mut6 jau5 mat1 hou2 heoi3 cyu3 aa3?',
    mandarin: '周末有什么好去处？',
    words: [
      { text: '周末', jyutping: 'zau1 mut6', mean: '周末' },
      { text: '去处', jyutping: 'heoi3 cyu3', mean: '去处' }
    ]
  },
  {
    id: 'L019',
    scene: '见面问候',
    cantonese: '你屋企人好吗？',
    jyutping: 'nei5 uk1 kei2 jan4 hou2 maa3?',
    mandarin: '你家里人好吗？',
    words: [
      { text: '屋企人', jyutping: 'uk1 kei2 jan4', mean: '家里人' }
    ]
  },
  {
    id: 'L020',
    scene: '见面问候',
    cantonese: '代我问候你爸爸妈妈。',
    jyutping: 'doi6 ngo5 man6 hou6 nei5 baa4 baa4 maa4 maa4.',
    mandarin: '代我问候你爸爸妈妈。',
    words: [
      { text: '代', jyutping: 'doi6', mean: '代替' },
      { text: '问候', jyutping: 'man6 hou6', mean: '问候' }
    ]
  },
  {
    id: 'L021',
    scene: '见面问候',
    cantonese: '头先见到你，你冇发觉。',
    jyutping: 'tau4 sin1 gin3 dou3 nei5, nei5 mou5 faat3 gok3.',
    mandarin: '刚才见到你，你没发觉。',
    words: [
      { text: '头先', jyutping: 'tau4 sin1', mean: '刚才' },
      { text: '发觉', jyutping: 'faat3 gok3', mean: '发觉' }
    ]
  },
  {
    id: 'L022',
    scene: '见面问候',
    cantonese: '真系巧合，喺度撞到你。',
    jyutping: 'zan1 hai6 haau2 hap6, hai2 dou6 zong6 dou3 nei5.',
    mandarin: '真是巧合，在这儿碰到你。',
    words: [
      { text: '巧合', jyutping: 'haau2 hap6', mean: '巧合' },
      { text: '撞到', jyutping: 'zong6 dou3', mean: '碰到' }
    ]
  },
  {
    id: 'L023',
    scene: '见面问候',
    cantonese: '世界真细，又遇到你。',
    jyutping: 'sai3 gaai3 zan1 sai3, jau6 jyu6 dou3 nei5.',
    mandarin: '世界真小，又遇到你。',
    words: [
      { text: '世界', jyutping: 'sai3 gaai3', mean: '世界' },
      { text: '细', jyutping: 'sai3', mean: '小' }
    ]
  },
  {
    id: 'L024',
    scene: '见面问候',
    cantonese: '等你好耐啦，去咗边？',
    jyutping: 'dang2 nei5 hou2 noi6 laa1, heoi3 zo2 bin1?',
    mandarin: '等你很久了，去哪了？',
    words: [
      { text: '等', jyutping: 'dang2', mean: '等' },
      { text: '去咗边', jyutping: 'heoi3 zo2 bin1', mean: '去哪了' }
    ]
  },
  {
    id: 'L025',
    scene: '见面问候',
    cantonese: '再见啦，得闲再联络。',
    jyutping: 'zoi3 gin3 laa1, dak1 haan4 zoi3 lyun4 lok6.',
    mandarin: '再见啦，有空再联系。',
    words: [
      { text: '联络', jyutping: 'lyun4 lok6', mean: '联系' },
      { text: '再见', jyutping: 'zoi3 gin3', mean: '再见' }
    ]
  },
  {
    id: 'L026',
    scene: '餐饮美食',
    cantonese: '今晚食乜嘢好呀？',
    jyutping: 'gam1 man5 sik6 mat1 je5 hou2 aa3?',
    mandarin: '今晚吃什么好？',
    words: [
      { text: '今晚', jyutping: 'gam1 man5', mean: '今晚' },
      { text: '乜嘢', jyutping: 'mat1 je5', mean: '什么' }
    ]
  },
  {
    id: 'L027',
    scene: '餐饮美食',
    cantonese: '我想食烧鹅，你陪我去啦。',
    jyutping: 'ngo5 soeng2 sik6 siu1 ngaa4, nei5 pui4 ngo5 heoi3 laa1.',
    mandarin: '我想吃烧鹅，你陪我去吧。',
    words: [
      { text: '烧鹅', jyutping: 'siu1 ngaa4', mean: '烧鹅' },
      { text: '陪', jyutping: 'pui4', mean: '陪' }
    ]
  },
  {
    id: 'L028',
    scene: '餐饮美食',
    cantonese: '呢间茶餐厅嘅奶茶好出名。',
    jyutping: 'nei1 gaan1 caa4 cang1 si1 ge3 naai5 caa4 hou2 ceot1 ming2.',
    mandarin: '这家茶餐厅的奶茶很出名。',
    words: [
      { text: '茶餐厅', jyutping: 'caa4 cang1 si1', mean: '茶餐厅' },
      { text: '出名', jyutping: 'ceot1 ming2', mean: '出名' }
    ]
  },
  {
    id: 'L029',
    scene: '餐饮美食',
    cantonese: '唔好食咁多油炸嘢呀。',
    jyutping: 'm4 hou2 sik6 gam3 do1 jau4 zaa3 je5 aa3.',
    mandarin: '不要吃太多油炸的东西。',
    words: [
      { text: '油炸', jyutping: 'jau4 zaa3', mean: '油炸' },
      { text: '咁多', jyutping: 'gam3 do1', mean: '这么多' }
    ]
  },
  {
    id: 'L030',
    scene: '餐饮美食',
    cantonese: '叫个外卖啦，快啲。',
    jyutping: 'giu3 go3 ngoi6 maai6 laa1, faai3 di1.',
    mandarin: '叫个外卖吧，快一点。',
    words: [
      { text: '外卖', jyutping: 'ngoi6 maai6', mean: '外卖' },
      { text: '快啲', jyutping: 'faai3 di1', mean: '快一点' }
    ]
  },
  {
    id: 'L031',
    scene: '餐饮美食',
    cantonese: '呢个蛋糕好正，你试试。',
    jyutping: 'nei1 go3 dou6 gou1 hou2 zeng3, nei5 si3 si3.',
    mandarin: '这个蛋糕很棒，你试试。',
    words: [
      { text: '蛋糕', jyutping: 'dou6 gou1', mean: '蛋糕' },
      { text: '正', jyutping: 'zeng3', mean: '很棒' }
    ]
  },
  {
    id: 'L032',
    scene: '餐饮美食',
    cantonese: '我怕辣，唔好落咁多辣椒。',
    jyutping: 'ngo5 paa3 laat6, m4 hou2 lok6 gam3 do1 laap6 ziu1.',
    mandarin: '我怕辣，不要放太多辣椒。',
    words: [
      { text: '怕辣', jyutping: 'paa3 laat6', mean: '怕辣' },
      { text: '辣椒', jyutping: 'laap6 ziu1', mean: '辣椒' }
    ]
  },
  {
    id: 'L033',
    scene: '餐饮美食',
    cantonese: '饮汤啦，煲咗成日。',
    jyutping: 'jam2 tong1 laa1, bou1 zo2 seng4 jat6.',
    mandarin: '喝汤吧，炖了一整天。',
    words: [
      { text: '饮汤', jyutping: 'jam2 tong1', mean: '喝汤' },
      { text: '煲', jyutping: 'bou1', mean: '炖' }
    ]
  },
  {
    id: 'L034',
    scene: '餐饮美食',
    cantonese: '呢味菜好够镬气。',
    jyutping: 'nei1 mei6 coi3 hou2 gau3 wok6 hei3.',
    mandarin: '这道菜很有锅气。',
    words: [
      { text: '镬气', jyutping: 'wok6 hei3', mean: '锅气' },
      { text: '够', jyutping: 'gau3', mean: '足够' }
    ]
  },
  {
    id: 'L035',
    scene: '餐饮美食',
    cantonese: '埋单，唔该。',
    jyutping: 'maai4 daan1, m4 goi1.',
    mandarin: '结账，谢谢。',
    words: [
      { text: '埋单', jyutping: 'maai4 daan1', mean: '结账' },
      { text: '唔该', jyutping: 'm4 goi1', mean: '劳驾' }
    ]
  },
  {
    id: 'L036',
    scene: '餐饮美食',
    cantonese: '食嘢之前记得洗手。',
    jyutping: 'sik6 je5 zi1 cin4 gei3 dak1 sai2 sau2.',
    mandarin: '吃东西之前记得洗手。',
    words: [
      { text: '之前', jyutping: 'zi1 cin4', mean: '之前' },
      { text: '洗手', jyutping: 'sai2 sau2', mean: '洗手' }
    ]
  },
  {
    id: 'L037',
    scene: '餐饮美食',
    cantonese: '呢碗云吞面好大碗。',
    jyutping: 'nei1 wun2 wan4 tan1 min6 hou2 daai6 wun2.',
    mandarin: '这碗云吞面很大碗。',
    words: [
      { text: '云吞面', jyutping: 'wan4 tan1 min6', mean: '云吞面' },
      { text: '碗', jyutping: 'wun2', mean: '碗' }
    ]
  },
  {
    id: 'L038',
    scene: '餐饮美食',
    cantonese: '冻柠茶走甜，唔该。',
    jyutping: 'dung3 ning4 caa4 zau2 tim4, m4 goi1.',
    mandarin: '冻柠茶去糖，谢谢。',
    words: [
      { text: '走甜', jyutping: 'zau2 tim4', mean: '去糖' },
      { text: '冻', jyutping: 'dung3', mean: '冰的' }
    ]
  },
  {
    id: 'L039',
    scene: '餐饮美食',
    cantonese: '我唔食牛肉，换鸡啦。',
    jyutping: 'ngo5 m4 sik6 ngau4 juk6, wun6 gai1 laa1.',
    mandarin: '我不吃牛肉，换鸡吧。',
    words: [
      { text: '牛肉', jyutping: 'ngau4 juk6', mean: '牛肉' },
      { text: '换', jyutping: 'wun6', mean: '换' }
    ]
  },
  {
    id: 'L040',
    scene: '餐饮美食',
    cantonese: '添饭啦，仲有好多餸。',
    jyutping: 'tim1 faan6 laa1, zung6 jau5 hou2 do1 sung3.',
    mandarin: '再添点饭吧，还有很多菜。',
    words: [
      { text: '添饭', jyutping: 'tim1 faan6', mean: '添饭' },
      { text: '餸', jyutping: 'sung3', mean: '菜肴' }
    ]
  },
  {
    id: 'L041',
    scene: '餐饮美食',
    cantonese: '食慢啲，唔好咁急。',
    jyutping: 'sik6 maan6 di1, m4 hou2 gam3 gap1.',
    mandarin: '吃慢点，别这么急。',
    words: [
      { text: '慢', jyutping: 'maan6', mean: '慢' },
      { text: '急', jyutping: 'gap1', mean: '着急' }
    ]
  },
  {
    id: 'L042',
    scene: '餐饮美食',
    cantonese: '呢度嘅虾饺好有名。',
    jyutping: 'nei6 dou6 ge3 haa1 gaau2 hou2 jau5 ming4.',
    mandarin: '这里的虾饺很有名。',
    words: [
      { text: '虾饺', jyutping: 'haa1 gaau2', mean: '虾饺' },
      { text: '有名', jyutping: 'jau5 ming4', mean: '有名' }
    ]
  },
  {
    id: 'L043',
    scene: '餐饮美食',
    cantonese: '朝早饮茶，一盅两件。',
    jyutping: 'ziu1 zou2 jam2 caa4, jat1 zung1 loeng5 gin6.',
    mandarin: '早上喝早茶，一盅两件。',
    words: [
      { text: '饮茶', jyutping: 'jam2 caa4', mean: '喝早茶' },
      { text: '一盅两件', jyutping: 'jat1 zung1 loeng5 gin6', mean: '一壶茶两笼点心' }
    ]
  },
  {
    id: 'L044',
    scene: '餐饮美食',
    cantonese: '呢个包好新鲜，出炉唔耐。',
    jyutping: 'nei1 go3 baau1 hou2 san1 sin1, ceot1 lou4 m4 noi6.',
    mandarin: '这个包子很新鲜，刚出炉。',
    words: [
      { text: '新鲜', jyutping: 'san1 sin1', mean: '新鲜' },
      { text: '出炉', jyutping: 'ceot1 lou4', mean: '出炉' }
    ]
  },
  {
    id: 'L045',
    scene: '餐饮美食',
    cantonese: '今晚打边炉呀！',
    jyutping: 'gam1 man5 daa2 bin1 lou4 aa3!',
    mandarin: '今晚吃火锅呀！',
    words: [
      { text: '打边炉', jyutping: 'daa2 bin1 lou4', mean: '吃火锅' }
    ]
  },
  {
    id: 'L046',
    scene: '餐饮美食',
    cantonese: '咸蛋蒸肉饼好好味。',
    jyutping: 'haam4 daan6 zing1 juk6 beng2 hou2 hou2 mei6.',
    mandarin: '咸蛋蒸肉饼很好吃。',
    words: [
      { text: '好味', jyutping: 'hou2 mei6', mean: '好吃' },
      { text: '蒸', jyutping: 'zing1', mean: '蒸' }
    ]
  },
  {
    id: 'L047',
    scene: '餐饮美食',
    cantonese: '食完饭去散步消下食。',
    jyutping: 'sik6 jyun4 faan6 heoi3 san3 bou6 siu1 haa5 sik6.',
    mandarin: '吃完饭去散步消化一下。',
    words: [
      { text: '散步', jyutping: 'san3 bou6', mean: '散步' },
      { text: '消化', jyutping: 'siu1 faa3', mean: '消化' }
    ]
  },
  {
    id: 'L048',
    scene: '餐饮美食',
    cantonese: '多谢款待，好食到不得了。',
    jyutping: 'do1 ze6 fun2 toi6, hou2 sik6 dou3 bat4 dak1 liu4.',
    mandarin: '谢谢款待，好吃得不得了。',
    words: [
      { text: '款待', jyutping: 'fun2 toi6', mean: '款待' },
      { text: '不得了', jyutping: 'bat4 dak1 liu4', mean: '不得了' }
    ]
  },
  {
    id: 'L049',
    scene: '餐饮美食',
    cantonese: '下次我请返你，唔好客气。',
    jyutping: 'haa6 ci3 ngo5 ceng2 faan1 nei5, m4 hou2 haak3 hei3.',
    mandarin: '下次我请你，别客气。',
    words: [
      { text: '请客', jyutping: 'ceng2 haak3', mean: '请客' },
      { text: '客气', jyutping: 'haak3 hei3', mean: '客气' }
    ]
  },
  {
    id: 'L050',
    scene: '购物消费',
    cantonese: '呢件衫几多钱呀？',
    jyutping: 'nei1 gin6 saam1 gei2 do1 cin2 aa3?',
    mandarin: '这件衣服多少钱？',
    words: [
      { text: '几多', jyutping: 'gei2 do1', mean: '多少' },
      { text: '衫', jyutping: 'saam1', mean: '衣服' }
    ]
  },
  {
    id: 'L051',
    scene: '购物消费',
    cantonese: '可以平啲吗？我买两件。',
    jyutping: 'ho2 ji5 peng4 di1 maa3? ngo5 maai5 loeng5 gin6.',
    mandarin: '能便宜点吗？我买两件。',
    words: [
      { text: '平啲', jyutping: 'peng4 di1', mean: '便宜点' },
      { text: '买', jyutping: 'maai5', mean: '买' }
    ]
  },
  {
    id: 'L052',
    scene: '购物消费',
    cantonese: '呢个款好啱我。',
    jyutping: 'nei1 go3 fun2 hou2 ngaam1 ngo5.',
    mandarin: '这个款式很适合我。',
    words: [
      { text: '啱', jyutping: 'ngaam1', mean: '合适' },
      { text: '款', jyutping: 'fun2', mean: '款式' }
    ]
  },
  {
    id: 'L053',
    scene: '购物消费',
    cantonese: '试下呢件啦，几衬你。',
    jyutping: 'si3 haa5 nei1 gin6 laa1, gei2 can3 nei5.',
    mandarin: '试试这件吧，挺配你。',
    words: [
      { text: '试下', jyutping: 'si3 haa5', mean: '试试' },
      { text: '衬', jyutping: 'can3', mean: '相配' }
    ]
  },
  {
    id: 'L054',
    scene: '购物消费',
    cantonese: '呢度有冇大啲嘅码？',
    jyutping: 'nei6 dou6 jau5 mou5 daai6 di1 ge3 maa5?',
    mandarin: '这里有没有大一号的？',
    words: [
      { text: '码', jyutping: 'maa5', mean: '尺码' },
      { text: '大啲', jyutping: 'daai6 di1', mean: '大一点' }
    ]
  },
  {
    id: 'L055',
    scene: '购物消费',
    cantonese: '刷卡定畀现金呀？',
    jyutping: 'saak3 kaa1 ding6 bei2 jan6 gam1 aa3?',
    mandarin: '刷卡还是给现金？',
    words: [
      { text: '刷卡', jyutping: 'saak3 kaa1', mean: '刷卡' },
      { text: '现金', jyutping: 'jan6 gam1', mean: '现金' }
    ]
  },
  {
    id: 'L056',
    scene: '购物消费',
    cantonese: '呢对鞋着得好舒服。',
    jyutping: 'nei1 deoi3 haai4 zyu6 dak1 hou2 syu1 fuk6.',
    mandarin: '这双鞋穿着很舒服。',
    words: [
      { text: '鞋', jyutping: 'haai4', mean: '鞋' },
      { text: '舒服', jyutping: 'syu1 fuk6', mean: '舒服' }
    ]
  },
  {
    id: 'L057',
    scene: '购物消费',
    cantonese: '今个月洗费超支啦。',
    jyutping: 'gam1 go3 jyut6 sai2 fai3 ciu1 zi1 laa1.',
    mandarin: '这个月开销超支了。',
    words: [
      { text: '洗费', jyutping: 'sai2 fai3', mean: '开销' },
      { text: '超支', jyutping: 'ciu1 zi1', mean: '超支' }
    ]
  },
  {
    id: 'L058',
    scene: '购物消费',
    cantonese: '大减价呀，快啲去扫货。',
    jyutping: 'daai6 gaam2 gaa3 aa3, faai3 di1 heoi3 sou3 fo3.',
    mandarin: '大减价呀，快去抢购。',
    words: [
      { text: '减价', jyutping: 'gaam2 gaa3', mean: '减价' },
      { text: '扫货', jyutping: 'sou3 fo3', mean: '抢购' }
    ]
  },
  {
    id: 'L059',
    scene: '购物消费',
    cantonese: '呢啲嘢边度买㗎？',
    jyutping: 'nei1 di1 je5 bin1 dou6 maai5 gaa3?',
    mandarin: '这些东西在哪买的？',
    words: [
      { text: '边度', jyutping: 'bin1 dou6', mean: '哪里' },
      { text: '嘢', jyutping: 'je5', mean: '东西' }
    ]
  },
  {
    id: 'L060',
    scene: '购物消费',
    cantonese: '我想换部新电话。',
    jyutping: 'ngo5 soeng2 wun6 bou6 san1 din6 waa2.',
    mandarin: '我想换部新手机。',
    words: [
      { text: '换', jyutping: 'wun6', mean: '换' },
      { text: '电话', jyutping: 'din6 waa2', mean: '手机' }
    ]
  },
  {
    id: 'L061',
    scene: '购物消费',
    cantonese: '呢部机几好用，唔卡。',
    jyutping: 'nei1 bou6 gei1 gei2 hou2 jung6, m4 kaa1.',
    mandarin: '这部手机很好用，不卡。',
    words: [
      { text: '机', jyutping: 'gei1', mean: '手机' },
      { text: '好用', jyutping: 'hou2 jung6', mean: '好用' }
    ]
  },
  {
    id: 'L062',
    scene: '购物消费',
    cantonese: '网购平过实体铺。',
    jyutping: 'jung5 maai5 peng4 gwo3 sat6 tai2 pou3.',
    mandarin: '网购比实体店便宜。',
    words: [
      { text: '网购', jyutping: 'jung5 maai5', mean: '网购' },
      { text: '实体铺', jyutping: 'sat6 tai2 pou3', mean: '实体店' }
    ]
  },
  {
    id: 'L063',
    scene: '购物消费',
    cantonese: '呢个牌子系上等货。',
    jyutping: 'nei1 go3 paai4 zi2 hai6 soeng6 dang2 fo3.',
    mandarin: '这个牌子是上等货。',
    words: [
      { text: '牌子', jyutping: 'paai4 zi2', mean: '牌子' },
      { text: '上等货', jyutping: 'soeng6 dang2 fo3', mean: '上等货' }
    ]
  },
  {
    id: 'L064',
    scene: '购物消费',
    cantonese: '帮我揾啲平靓正嘅嘢。',
    jyutping: 'bong1 ngo5 wan2 di1 peng4 leng3 zeng3 ge3 je5.',
    mandarin: '帮我找些物美价廉的东西。',
    words: [
      { text: '平靓正', jyutping: 'peng4 leng3 zeng3', mean: '物美价廉' },
      { text: '揾', jyutping: 'wan2', mean: '找' }
    ]
  },
  {
    id: 'L065',
    scene: '购物消费',
    cantonese: '买嘢记得攞发票。',
    jyutping: 'maai5 je5 gei3 dak1 lo2 faat3 piu3.',
    mandarin: '买东西记得拿发票。',
    words: [
      { text: '攞', jyutping: 'lo2', mean: '拿' },
      { text: '发票', jyutping: 'faat3 piu3', mean: '发票' }
    ]
  },
  {
    id: 'L066',
    scene: '购物消费',
    cantonese: '呢种生果点卖呀？',
    jyutping: 'nei1 zung2 sang1 gwo2 dim2 maai6 aa3?',
    mandarin: '这种水果怎么卖？',
    words: [
      { text: '生果', jyutping: 'sang1 gwo2', mean: '水果' },
      { text: '点卖', jyutping: 'dim2 maai6', mean: '怎么卖' }
    ]
  },
  {
    id: 'L067',
    scene: '购物消费',
    cantonese: '畀个袋我，唔该。',
    jyutping: 'bei2 go3 doi6 ngo5, m4 goi1.',
    mandarin: '给我个袋子，谢谢。',
    words: [
      { text: '袋', jyutping: 'doi6', mean: '袋子' },
      { text: '畀', jyutping: 'bei2', mean: '给' }
    ]
  },
  {
    id: 'L068',
    scene: '购物消费',
    cantonese: '呢条裤长咗，有冇短啲？',
    jyutping: 'nei1 tiu4 fu3 coeng4 zo2, jau5 mou5 dyun5 di1?',
    mandarin: '这条裤子长了，有短一点的吗？',
    words: [
      { text: '裤', jyutping: 'fu3', mean: '裤子' },
      { text: '短啲', jyutping: 'dyun5 di1', mean: '短一点' }
    ]
  },
  {
    id: 'L069',
    scene: '购物消费',
    cantonese: '特价品唔退唔换㗎。',
    jyutping: 'dak6 gaa3 ban2 m4 teoi3 m4 wun6 gaa3.',
    mandarin: '特价品不退不换的。',
    words: [
      { text: '特价', jyutping: 'dak6 gaa3', mean: '特价' },
      { text: '退换', jyutping: 'teoi3 wun6', mean: '退货换货' }
    ]
  },
  {
    id: 'L070',
    scene: '购物消费',
    cantonese: '我帮朋友代购嘅。',
    jyutping: 'ngo5 bong1 pang4 jau5 doi6 kau3 ge3.',
    mandarin: '我是帮朋友代购的。',
    words: [
      { text: '代购', jyutping: 'doi6 kau3', mean: '代购' },
      { text: '帮', jyutping: 'bong1', mean: '帮' }
    ]
  },
  {
    id: 'L071',
    scene: '购物消费',
    cantonese: '呢个颜色几特别。',
    jyutping: 'nei1 go3 ngaan4 sik1 gei2 dak6 bit6.',
    mandarin: '这个颜色挺特别。',
    words: [
      { text: '颜色', jyutping: 'ngaan4 sik1', mean: '颜色' },
      { text: '特别', jyutping: 'dak6 bit6', mean: '特别' }
    ]
  },
  {
    id: 'L072',
    scene: '购物消费',
    cantonese: '贵咗啲，不过质量好。',
    jyutping: 'gwai3 zo2 di1, bat4 gwo3 zat1 leong6 hou2.',
    mandarin: '贵了点，不过质量好。',
    words: [
      { text: '质量', jyutping: 'zat1 leong6', mean: '质量' },
      { text: '不过', jyutping: 'bat4 gwo3', mean: '不过' }
    ]
  },
  {
    id: 'L073',
    scene: '购物消费',
    cantonese: '今日使咗唔少钱。',
    jyutping: 'gam1 jat6 sai2 zo2 m4 siu2 cin2.',
    mandarin: '今天花了不少钱。',
    words: [
      { text: '使钱', jyutping: 'sai2 cin2', mean: '花钱' },
      { text: '唔少', jyutping: 'm4 siu2', mean: '不少' }
    ]
  },
  {
    id: 'L074',
    scene: '购物消费',
    cantonese: '呢度可以讲价㗎。',
    jyutping: 'nei6 dou6 ho2 ji5 gong2 gaa3 gaa3.',
    mandarin: '这里是可以讲价的。',
    words: [
      { text: '讲价', jyutping: 'gong2 gaa3', mean: '讲价' },
      { text: '可以', jyutping: 'ho2 ji5', mean: '可以' }
    ]
  },
  {
    id: 'L075',
    scene: '交通出行',
    cantonese: '搭地铁去啦，快过巴士。',
    jyutping: 'daap3 dei6 tit3 heoi3 laa1, faai3 gwo3 baa1 si2.',
    mandarin: '坐地铁去吧，比公交快。',
    words: [
      { text: '地铁', jyutping: 'dei6 tit3', mean: '地铁' },
      { text: '巴士', jyutping: 'baa1 si2', mean: '公交车' }
    ]
  },
  {
    id: 'L076',
    scene: '交通出行',
    cantonese: '落雨天，逼车逼到死。',
    jyutping: 'lok6 jyu5 tin1, bik1 ce1 bik1 dou3 sei2.',
    mandarin: '下雨天，堵车堵得要死。',
    words: [
      { text: '逼车', jyutping: 'bik1 ce1', mean: '堵车' },
      { text: '落雨', jyutping: 'lok6 jyu5', mean: '下雨' }
    ]
  },
  {
    id: 'L077',
    scene: '交通出行',
    cantonese: '呢班车几时到呀？',
    jyutping: 'nei1 baan6 ce1 gei2 si4 dou3 aa3?',
    mandarin: '这班车什么时候到？',
    words: [
      { text: '班', jyutping: 'baan6', mean: '班次' },
      { text: '几时', jyutping: 'gei2 si4', mean: '什么时候' }
    ]
  },
  {
    id: 'L078',
    scene: '交通出行',
    cantonese: '过海要搭几多个站？',
    jyutping: 'gwo3 hoi2 jiu3 daap3 gei2 do1 go3 zaam6?',
    mandarin: '过海要坐几站？',
    words: [
      { text: '过海', jyutping: 'gwo3 hoi2', mean: '过海' },
      { text: '站', jyutping: 'zaam6', mean: '车站' }
    ]
  },
  {
    id: 'L079',
    scene: '交通出行',
    cantonese: '揸车小心啲，路况麻麻。',
    jyutping: 'zaa1 ce1 siu2 sam1 di1, lou6 fong3 maa4 maa4.',
    mandarin: '开车小心点，路况一般。',
    words: [
      { text: '揸车', jyutping: 'zaa1 ce1', mean: '开车' },
      { text: '麻麻', jyutping: 'maa4 maa4', mean: '一般' }
    ]
  },
  {
    id: 'L080',
    scene: '交通出行',
    cantonese: '行路去啦，唔远㗎。',
    jyutping: 'haang4 lou6 heoi3 laa1, m4 jyun5 gaa3.',
    mandarin: '走路去吧，不远的。',
    words: [
      { text: '行路', jyutping: 'haang4 lou6', mean: '走路' },
      { text: '远', jyutping: 'jyun5', mean: '远' }
    ]
  },
  {
    id: 'L081',
    scene: '交通出行',
    cantonese: '截架的士啦，赶时间。',
    jyutping: 'zit6 gaa3 dik1 si2 laa1, gon2 si4 gaam3.',
    mandarin: '拦辆出租车吧，赶时间。',
    words: [
      { text: '的士', jyutping: 'dik1 si2', mean: '出租车' },
      { text: '赶时间', jyutping: 'gon2 si4 gaam3', mean: '赶时间' }
    ]
  },
  {
    id: 'L082',
    scene: '交通出行',
    cantonese: '搭错车喇，要落车返转头。',
    jyutping: 'daap3 co3 ce1 laa3, jiu3 lok6 ce1 faan1 zyun4 tau4.',
    mandarin: '坐错车了，要下车往回走。',
    words: [
      { text: '落车', jyutping: 'lok6 ce1', mean: '下车' },
      { text: '返转头', jyutping: 'faan1 zyun4 tau4', mean: '往回走' }
    ]
  },
  {
    id: 'L083',
    scene: '交通出行',
    cantonese: '喺边个站落呀？',
    jyutping: 'hai2 bin1 go3 zaam6 lok6 aa3?',
    mandarin: '在哪一站下车？',
    words: [
      { text: '边个', jyutping: 'bin1 go3', mean: '哪个' },
      { text: '落', jyutping: 'lok6', mean: '下' }
    ]
  },
  {
    id: 'L084',
    scene: '交通出行',
    cantonese: '八达通仲有钱吗？',
    jyutping: 'baat3 daat6 tung1 zung6 jau5 cin2 maa3?',
    mandarin: '交通卡还有钱吗？',
    words: [
      { text: '八达通', jyutping: 'baat3 daat6 tung1', mean: '交通卡' },
      { text: '仲', jyutping: 'zung6', mean: '还' }
    ]
  },
  {
    id: 'L085',
    scene: '交通出行',
    cantonese: '地铁好逼，等下一班啦。',
    jyutping: 'dei6 tit3 hou2 bik1, dang2 haa6 jat1 baan6 laa1.',
    mandarin: '地铁很挤，等下一班吧。',
    words: [
      { text: '逼', jyutping: 'bik1', mean: '拥挤' },
      { text: '下一班', jyutping: 'haa6 jat1 baan6', mean: '下一班' }
    ]
  },
  {
    id: 'L086',
    scene: '交通出行',
    cantonese: '架渡轮几时开呀？',
    jyutping: 'gaa3 dou6 leon4 gei2 si4 hoi1 aa3?',
    mandarin: '轮渡什么时候开？',
    words: [
      { text: '渡轮', jyutping: 'dou6 leon4', mean: '轮渡' },
      { text: '开', jyutping: 'hoi1', mean: '开' }
    ]
  },
  {
    id: 'L087',
    scene: '交通出行',
    cantonese: '塞车塞到呕。',
    jyutping: 'sak1 ce1 sak1 dou3 au2.',
    mandarin: '堵车堵得让人崩溃。',
    words: [
      { text: '塞车', jyutping: 'sak1 ce1', mean: '堵车' }
    ]
  },
  {
    id: 'L088',
    scene: '交通出行',
    cantonese: '你屋企喺边区呀？',
    jyutping: 'nei5 uk1 kei2 hai2 bin1 keoi1 aa3?',
    mandarin: '你家住在哪个区？',
    words: [
      { text: '屋企', jyutping: 'uk1 kei2', mean: '家' },
      { text: '边区', jyutping: 'bin1 keoi1', mean: '哪个区' }
    ]
  },
  {
    id: 'L089',
    scene: '交通出行',
    cantonese: '搭高铁返内地好方便。',
    jyutping: 'daap3 gou1 tit3 faan1 noi6 dei6 hou2 fong1 bin6.',
    mandarin: '坐高铁回内地很方便。',
    words: [
      { text: '高铁', jyutping: 'gou1 tit3', mean: '高铁' },
      { text: '方便', jyutping: 'fong1 bin6', mean: '方便' }
    ]
  },
  {
    id: 'L090',
    scene: '交通出行',
    cantonese: '头先嗰架车走咗喇。',
    jyutping: 'tau4 sin1 go2 gaa3 ce1 zau2 zo2 laa3.',
    mandarin: '刚才那辆车走了。',
    words: [
      { text: '嗰架', jyutping: 'go2 gaa3', mean: '那辆' },
      { text: '走咗', jyutping: 'zau2 zo2', mean: '走了' }
    ]
  },
  {
    id: 'L091',
    scene: '交通出行',
    cantonese: '搭扶手电梯上去啦。',
    jyutping: 'daap3 fu4 sau2 din6 tai1 soeng5 heoi3 laa1.',
    mandarin: '坐扶梯上去吧。',
    words: [
      { text: '扶手电梯', jyutping: 'fu4 sau2 din6 tai1', mean: '扶梯' }
    ]
  },
  {
    id: 'L092',
    scene: '交通出行',
    cantonese: '今次堵咗成粒钟。',
    jyutping: 'gam1 ci3 zou2 zo2 seng4 luk1 zung1.',
    mandarin: '这次堵了差不多一小时。',
    words: [
      { text: '成粒钟', jyutping: 'seng4 luk1 zung1', mean: '约一小时' }
    ]
  },
  {
    id: 'L093',
    scene: '交通出行',
    cantonese: '隧道塞车，改道啦。',
    jyutping: 'seoi6 dou6 sak1 ce1, goi1 dou6 laa1.',
    mandarin: '隧道堵车，改道吧。',
    words: [
      { text: '隧道', jyutping: 'seoi6 dou6', mean: '隧道' },
      { text: '改道', jyutping: 'goi1 dou6', mean: '改道' }
    ]
  },
  {
    id: 'L094',
    scene: '交通出行',
    cantonese: '单车代步环保啲。',
    jyutping: 'daan1 ce1 doi6 bou6 wan4 bou2 di1.',
    mandarin: '骑自行车代步更环保。',
    words: [
      { text: '单车', jyutping: 'daan1 ce1', mean: '自行车' },
      { text: '环保', jyutping: 'wan4 bou2', mean: '环保' }
    ]
  },
  {
    id: 'L095',
    scene: '交通出行',
    cantonese: '落高速之前入油啦。',
    jyutping: 'lok6 gou1 cuk6 zi1 cin4 jap6 jau4 laa1.',
    mandarin: '上高速之前先加油。',
    words: [
      { text: '入油', jyutping: 'jap6 jau4', mean: '加油' },
      { text: '高速', jyutping: 'gou1 cuk6', mean: '高速' }
    ]
  },
  {
    id: 'L096',
    scene: '交通出行',
    cantonese: '停车站好难搵。',
    jyutping: 'ting4 ce1 zaam6 hou2 naan4 wan2.',
    mandarin: '停车位很难找。',
    words: [
      { text: '停车站', jyutping: 'ting4 ce1 zaam6', mean: '停车位' },
      { text: '难搵', jyutping: 'naan4 wan2', mean: '难找' }
    ]
  },
  {
    id: 'L097',
    scene: '交通出行',
    cantonese: '我惯咗搭尾班车。',
    jyutping: 'ngo5 gwaan3 zo2 daap3 mei5 baan6 ce1.',
    mandarin: '我习惯坐末班车。',
    words: [
      { text: '尾班车', jyutping: 'mei5 baan6 ce1', mean: '末班车' },
      { text: '惯', jyutping: 'gwaan3', mean: '习惯' }
    ]
  },
  {
    id: 'L098',
    scene: '交通出行',
    cantonese: '转三次车先到㗎。',
    jyutping: 'zyun3 saam1 ci3 ce1 sin1 dou3 gaa3.',
    mandarin: '要转三次车才到的。',
    words: [
      { text: '转车', jyutping: 'zyun3 ce1', mean: '换乘' },
      { text: '先', jyutping: 'sin1', mean: '才' }
    ]
  },
  {
    id: 'L099',
    scene: '交通出行',
    cantonese: '搭飞机场大巴最抵。',
    jyutping: 'daap3 fei1 gei1 coeng4 daai6 baa1 zeoi3 dai2.',
    mandarin: '坐机场大巴最划算。',
    words: [
      { text: '大巴', jyutping: 'daai6 baa1', mean: '大巴' },
      { text: '抵', jyutping: 'dai2', mean: '划算' }
    ]
  },
  {
    id: 'L100',
    scene: '天气季节',
    cantonese: '今日好热，开冷气啦。',
    jyutping: 'gam1 jat6 hou2 jit6, hoi1 laang5 hei3 laa1.',
    mandarin: '今天很热，开空调吧。',
    words: [
      { text: '冷气', jyutping: 'laang5 hei3', mean: '空调' },
      { text: '热', jyutping: 'jit6', mean: '热' }
    ]
  },
  {
    id: 'L101',
    scene: '天气季节',
    cantonese: '落大雨喇，收衫啦！',
    jyutping: 'lok6 daai6 jyu5 laa3, sau1 saam1 laa1!',
    mandarin: '下大雨了，收衣服！',
    words: [
      { text: '落雨', jyutping: 'lok6 jyu5', mean: '下雨' },
      { text: '收衫', jyutping: 'sau1 saam1', mean: '收衣服' }
    ]
  },
  {
    id: 'L102',
    scene: '天气季节',
    cantonese: '打风喇，唔好出街。',
    jyutping: 'daa2 fung1 laa3, m4 hou2 ceot1 gaai1.',
    mandarin: '刮台风了，别出门。',
    words: [
      { text: '打风', jyutping: 'daa2 fung1', mean: '刮台风' },
      { text: '出街', jyutping: 'ceot1 gaai1', mean: '出门' }
    ]
  },
  {
    id: 'L103',
    scene: '天气季节',
    cantonese: '回南天，墙壁都出水。',
    jyutping: 'wui4 naam4 tin1, coeng4 bik3 dou1 ceot1 seoi2.',
    mandarin: '回南天，墙壁都返潮。',
    words: [
      { text: '回南天', jyutping: 'wui4 naam4 tin1', mean: '回南天' },
      { text: '墙壁', jyutping: 'coeng4 bik3', mean: '墙壁' }
    ]
  },
  {
    id: 'L104',
    scene: '天气季节',
    cantonese: '秋高气爽，去行山啦。',
    jyutping: 'cau1 gou1 hei3 song2, heoi3 haang4 saan1 laa1.',
    mandarin: '秋高气爽，去爬山吧。',
    words: [
      { text: '行山', jyutping: 'haang4 saan1', mean: '爬山' }
    ]
  },
  {
    id: 'L105',
    scene: '天气季节',
    cantonese: '冻到震呀，着多件衫。',
    jyutping: 'dung3 dou3 zan3 aa3, zyu6 do1 gin6 saam1.',
    mandarin: '冷得发抖，多穿件衣服。',
    words: [
      { text: '冻', jyutping: 'dung3', mean: '冷' },
      { text: '着衫', jyutping: 'zyu6 saam1', mean: '穿衣服' }
    ]
  },
  {
    id: 'L106',
    scene: '天气季节',
    cantonese: '出太阳喇，晒下被啦。',
    jyutping: 'ceot1 taai3 joeng4 laa3, saai3 haa5 pei5 laa1.',
    mandarin: '出太阳了，晒晒被子。',
    words: [
      { text: '晒被', jyutping: 'saai3 pei5', mean: '晒被子' }
    ]
  },
  {
    id: 'L107',
    scene: '天气季节',
    cantonese: '湿度好高，好翳焗。',
    jyutping: 'sat1 dou6 hou2 gou1, hou2 ai3 guk6.',
    mandarin: '湿度很高，很闷。',
    words: [
      { text: '湿度', jyutping: 'sat1 dou6', mean: '湿度' },
      { text: '翳焗', jyutping: 'ai3 guk6', mean: '闷热' }
    ]
  },
  {
    id: 'L108',
    scene: '天气季节',
    cantonese: '今晚有雾，揸车小心。',
    jyutping: 'gam1 man5 jau5 mou6, zaa1 ce1 siu2 sam1.',
    mandarin: '今晚有雾，开车小心。',
    words: [
      { text: '雾', jyutping: 'mou6', mean: '雾' },
      { text: '小心', jyutping: 'siu2 sam1', mean: '小心' }
    ]
  },
  {
    id: 'L109',
    scene: '天气季节',
    cantonese: '春天潮湿，被褥要晒。',
    jyutping: 'ceun1 tin1 ciu4 siu6, pei5 juk6 jiu3 saai3.',
    mandarin: '春天潮湿，被褥要晒。',
    words: [
      { text: '潮湿', jyutping: 'ciu4 siu6', mean: '潮湿' },
      { text: '被褥', jyutping: 'pei5 juk6', mean: '被褥' }
    ]
  },
  {
    id: 'L110',
    scene: '天气季节',
    cantonese: '夏天最好去游水。',
    jyutping: 'haa6 tin1 zeoi3 hou2 heoi3 jau4 seoi2.',
    mandarin: '夏天最好去游泳。',
    words: [
      { text: '游水', jyutping: 'jau4 seoi2', mean: '游泳' }
    ]
  },
  {
    id: 'L111',
    scene: '天气季节',
    cantonese: '台风预警挂咗八号波。',
    jyutping: 'toi4 fung1 jyu2 ging1 gwaa3 zo2 baat3 hou6 bo1.',
    mandarin: '台风预警挂了八号风球。',
    words: [
      { text: '台风', jyutping: 'toi4 fung1', mean: '台风' },
      { text: '八号波', jyutping: 'baat3 hou6 bo1', mean: '八号风球' }
    ]
  },
  {
    id: 'L112',
    scene: '天气季节',
    cantonese: '黄昏天色好靓。',
    jyutping: 'wong4 fan1 tin1 sik1 hou2 leng3.',
    mandarin: '黄昏的天色很美。',
    words: [
      { text: '黄昏', jyutping: 'wong4 fan1', mean: '黄昏' },
      { text: '天色', jyutping: 'tin1 sik1', mean: '天色' }
    ]
  },
  {
    id: 'L113',
    scene: '天气季节',
    cantonese: '落完雨有彩虹喎。',
    jyutping: 'lok6 jyun4 jyu5 jau5 hoi2 hung4 wo3.',
    mandarin: '雨后有彩虹呢。',
    words: [
      { text: '彩虹', jyutping: 'hoi2 hung4', mean: '彩虹' },
      { text: '喎', jyutping: 'wo3', mean: '语气词' }
    ]
  },
  {
    id: 'L114',
    scene: '天气季节',
    cantonese: '落雪对南方人好新奇。',
    jyutping: 'lok6 syut3 deoi3 naam4 fong1 jan4 hou2 san1 kei4.',
    mandarin: '下雪对南方人很新奇。',
    words: [
      { text: '落雪', jyutping: 'lok6 syut3', mean: '下雪' },
      { text: '新奇', jyutping: 'san1 kei4', mean: '新奇' }
    ]
  },
  {
    id: 'L115',
    scene: '天气季节',
    cantonese: '晒到黑晒，去咗边玩？',
    jyutping: 'saai3 dou3 hak1 saai3, heoi3 zo2 bin1 waan2?',
    mandarin: '晒黑了，去哪玩了？',
    words: [
      { text: '晒黑', jyutping: 'saai3 hak1', mean: '晒黑' },
      { text: '玩', jyutping: 'waan2', mean: '玩' }
    ]
  },
  {
    id: 'L116',
    scene: '天气季节',
    cantonese: '春困秋乏，好眼瞓。',
    jyutping: 'ceun1 kwan3 cau1 faa6, hou2 ngaan5 fan3.',
    mandarin: '春困秋乏，好困。',
    words: [
      { text: '眼瞓', jyutping: 'ngaan5 fan3', mean: '困' },
      { text: '乏', jyutping: 'faa6', mean: '疲乏' }
    ]
  },
  {
    id: 'L117',
    scene: '天气季节',
    cantonese: '冬至嗰日最短日光。',
    jyutping: 'dung1 zi3 go2 jat6 zeoi3 dyun5 jat6 gwong1.',
    mandarin: '冬至那天白昼最短。',
    words: [
      { text: '冬至', jyutping: 'dung1 zi3', mean: '冬至' },
      { text: '日光', jyutping: 'jat6 gwong1', mean: '白昼' }
    ]
  },
  {
    id: 'L118',
    scene: '天气季节',
    cantonese: '清明时节雨纷纷。',
    jyutping: 'cing1 ming4 si4 zit3 jyu5 fan1 fan1.',
    mandarin: '清明时节雨纷纷。',
    words: [
      { text: '清明', jyutping: 'cing1 ming4', mean: '清明' },
      { text: '时节', jyutping: 'si4 zit3', mean: '时节' }
    ]
  },
  {
    id: 'L119',
    scene: '天气季节',
    cantonese: '大暑真系热到融化。',
    jyutping: 'daai6 syu2 zan1 hai6 jit6 dou3 jyu4 faa3.',
    mandarin: '大暑真是热到融化。',
    words: [
      { text: '大暑', jyutping: 'daai6 syu2', mean: '大暑' },
      { text: '融化', jyutping: 'jyu4 faa3', mean: '融化' }
    ]
  },
  {
    id: 'L120',
    scene: '天气季节',
    cantonese: '霜降之后要进补。',
    jyutping: 'soeng1 gong3 zi1 hau6 jiu3 zeon3 bou2.',
    mandarin: '霜降之后要进补。',
    words: [
      { text: '霜降', jyutping: 'soeng1 gong3', mean: '霜降' },
      { text: '进补', jyutping: 'zeon3 bou2', mean: '进补' }
    ]
  },
  {
    id: 'L121',
    scene: '天气季节',
    cantonese: '寒潮杀到，注意保暖。',
    jyutping: 'hon4 ciu4 saat3 dou3, zyu3 ji3 bou2 nyun5.',
    mandarin: '寒潮来了，注意保暖。',
    words: [
      { text: '寒潮', jyutping: 'hon4 ciu4', mean: '寒潮' },
      { text: '保暖', jyutping: 'bou2 nyun5', mean: '保暖' }
    ]
  },
  {
    id: 'L122',
    scene: '工作职场',
    cantonese: '今日要加班，好攰呀。',
    jyutping: 'gam1 jat6 jiu3 gaa1 baan1, hou2 ngui6 aa3.',
    mandarin: '今天要加班，好累呀。',
    words: [
      { text: '加班', jyutping: 'gaa1 baan1', mean: '加班' },
      { text: '攰', jyutping: 'ngui6', mean: '累' }
    ]
  },
  {
    id: 'L123',
    scene: '工作职场',
    cantonese: '开会开到三点几。',
    jyutping: 'hoi1 wui6 hoi1 dou3 saam1 dim2 gei2.',
    mandarin: '开会开到三点多。',
    words: [
      { text: '开会', jyutping: 'hoi1 wui6', mean: '开会' },
      { text: '三点几', jyutping: 'saam1 dim2 gei2', mean: '三点多' }
    ]
  },
  {
    id: 'L124',
    scene: '工作职场',
    cantonese: '份计划书听日要交。',
    jyutping: 'fan6 gai3 waik3 syu1 ting1 jat6 jiu3 gaau1.',
    mandarin: '计划书明天要交。',
    words: [
      { text: '听日', jyutping: 'ting1 jat6', mean: '明天' },
      { text: '交', jyutping: 'gaau1', mean: '交' }
    ]
  },
  {
    id: 'L125',
    scene: '工作职场',
    cantonese: '老板话今季指标要加倍。',
    jyutping: 'lou5 baan2 waa6 gam1 gwai3 zi2 biu1 jiu3 gaa1 bei2.',
    mandarin: '老板说这季度指标要加倍。',
    words: [
      { text: '老板', jyutping: 'lou5 baan2', mean: '老板' },
      { text: '指标', jyutping: 'zi2 biu1', mean: '指标' }
    ]
  },
  {
    id: 'L126',
    scene: '工作职场',
    cantonese: '同事之间要互相帮衬。',
    jyutping: 'tung4 si6 zi1 gaam1 jiu3 wu6 soeng1 bong1 can3.',
    mandarin: '同事之间要互相帮衬。',
    words: [
      { text: '同事', jyutping: 'tung4 si6', mean: '同事' },
      { text: '帮衬', jyutping: 'bong1 can3', mean: '照顾生意/帮忙' }
    ]
  },
  {
    id: 'L127',
    scene: '工作职场',
    cantonese: '呢个项目好大镬。',
    jyutping: 'nei1 go3 hang6 muk6 hou2 daai6 wok6.',
    mandarin: '这个项目麻烦很大。',
    words: [
      { text: '项目', jyutping: 'hang6 muk6', mean: '项目' },
      { text: '大镬', jyutping: 'daai6 wok6', mean: '捅了大娄子' }
    ]
  },
  {
    id: 'L128',
    scene: '工作职场',
    cantonese: '人工几时出呀？',
    jyutping: 'jan4 gung1 gei2 si4 ceot1 aa3?',
    mandarin: '工资什么时候发？',
    words: [
      { text: '人工', jyutping: 'jan4 gung1', mean: '工资' },
      { text: '出', jyutping: 'ceot1', mean: '发' }
    ]
  },
  {
    id: 'L129',
    scene: '工作职场',
    cantonese: '呢份工稳定，唔使忧。',
    jyutping: 'nei1 fan6 gung1 wan2 ding6, m4 sai2 jau1.',
    mandarin: '这份工作稳定，不用愁。',
    words: [
      { text: '稳定', jyutping: 'wan2 ding6', mean: '稳定' },
      { text: '忧', jyutping: 'jau1', mean: '担心' }
    ]
  },
  {
    id: 'L130',
    scene: '工作职场',
    cantonese: '跳槽为咗升职加薪。',
    jyutping: 'tiu1 caau4 wai6 zo2 sing1 zik6 gaa1 san1.',
    mandarin: '跳槽是为了升职加薪。',
    words: [
      { text: '跳槽', jyutping: 'tiu1 caau4', mean: '跳槽' },
      { text: '加薪', jyutping: 'gaa1 san1', mean: '加薪' }
    ]
  },
  {
    id: 'L131',
    scene: '工作职场',
    cantonese: '今日放工早，早啲走。',
    jyutping: 'gam1 jat6 fong3 gung1 zou2, zou2 di1 zau2.',
    mandarin: '今天下班早，早点走。',
    words: [
      { text: '放工', jyutping: 'fong3 gung1', mean: '下班' },
      { text: '走', jyutping: 'zau2', mean: '走' }
    ]
  },
  {
    id: 'L132',
    scene: '工作职场',
    cantonese: '份report写完未呀？',
    jyutping: 'fan6 report sei2 jyun4 mei6 aa3?',
    mandarin: '报告写完了没？',
    words: [
      { text: '写完', jyutping: 'sei2 jyun4', mean: '写完' },
      { text: '份', jyutping: 'fan6', mean: '份' }
    ]
  },
  {
    id: 'L133',
    scene: '工作职场',
    cantonese: '打咗成日字，眼都花。',
    jyutping: 'daa2 zo2 seng4 jat6 zi6, ngaan5 dou1 faa1.',
    mandarin: '打了一整天字，眼都花。',
    words: [
      { text: '打字', jyutping: 'daa2 zi6', mean: '打字' },
      { text: '眼花', jyutping: 'ngaan5 faa1', mean: '眼花' }
    ]
  },
  {
    id: 'L134',
    scene: '工作职场',
    cantonese: '今次加薪机会几大。',
    jyutping: 'gam1 ci3 gaa1 san1 gei1 wui6 gei2 daai6.',
    mandarin: '这次加薪机会挺大。',
    words: [
      { text: '机会', jyutping: 'gei1 wui6', mean: '机会' },
      { text: '几大', jyutping: 'gei2 daai6', mean: '挺大' }
    ]
  },
  {
    id: 'L135',
    scene: '工作职场',
    cantonese: '同客户开会要着正装。',
    jyutping: 'tung4 haak3 wui6 hoi1 wui6 jiu3 zyu6 zeng3 zong1.',
    mandarin: '见客户开会要穿正装。',
    words: [
      { text: '客户', jyutping: 'haak3 wui6', mean: '客户' },
      { text: '正装', jyutping: 'zeng3 zong1', mean: '正装' }
    ]
  },
  {
    id: 'L136',
    scene: '工作职场',
    cantonese: '请咗一日假去办证。',
    jyutping: 'cing2 zo2 jat1 jat6 gaa3 heoi3 baan6 zing3.',
    mandarin: '请了一天假去办证。',
    words: [
      { text: '请假', jyutping: 'cing2 gaa3', mean: '请假' },
      { text: '办证', jyutping: 'baan6 zing3', mean: '办证件' }
    ]
  },
  {
    id: 'L137',
    scene: '工作职场',
    cantonese: '做完呢单嘢先走得。',
    jyutping: 'zou6 jyun4 nei1 daan1 je5 sin1 zau2 dak1.',
    mandarin: '做完这单事才能走。',
    words: [
      { text: '做完', jyutping: 'zou6 jyun4', mean: '做完' },
      { text: '单嘢', jyutping: 'daan1 je5', mean: '这件事' }
    ]
  },
  {
    id: 'L138',
    scene: '工作职场',
    cantonese: '新嚟嘅同事几醒目。',
    jyutping: 'san1 lai4 ge3 tung4 si6 gei2 seng2 muk6.',
    mandarin: '新来的同事很机灵。',
    words: [
      { text: '醒目', jyutping: 'seng2 muk6', mean: '机灵' },
      { text: '新嚟', jyutping: 'san1 lai4', mean: '新来的' }
    ]
  },
  {
    id: 'L139',
    scene: '工作职场',
    cantonese: '升职笔试加面试㗎。',
    jyutping: 'sing1 zik6 bat1 si3 gaa1 min6 si3 gaa3.',
    mandarin: '升职要笔试加面试的。',
    words: [
      { text: '笔试', jyutping: 'bat1 si3', mean: '笔试' },
      { text: '面试', jyutping: 'min6 si3', mean: '面试' }
    ]
  },
  {
    id: 'L140',
    scene: '工作职场',
    cantonese: '今日例会讲啲乜呀？',
    jyutping: 'gam1 jat6 lai6 wui6 gong2 di1 mat1 aa3?',
    mandarin: '今天例会讲什么？',
    words: [
      { text: '例会', jyutping: 'lai6 wui6', mean: '例会' },
      { text: '讲', jyutping: 'gong2', mean: '讲' }
    ]
  },
  {
    id: 'L141',
    scene: '工作职场',
    cantonese: '份工做咗三年，有感情。',
    jyutping: 'fan6 gung1 zou6 zo2 saam1 nin4, jau5 gam2 cing4.',
    mandarin: '这工作做了三年，有感情。',
    words: [
      { text: '感情', jyutping: 'gam2 cing4', mean: '感情' },
      { text: '三年', jyutping: 'saam1 nin4', mean: '三年' }
    ]
  },
  {
    id: 'L142',
    scene: '工作职场',
    cantonese: '转做自由职业好自在。',
    jyutping: 'zyun2 zou6 zi6 jau4 zik6 jip6 hou2 zi6 zoi6.',
    mandarin: '转做自由职业很自在。',
    words: [
      { text: '自由职业', jyutping: 'zi6 jau4 zik6 jip6', mean: '自由职业' },
      { text: '自在', jyutping: 'zi6 zoi6', mean: '自在' }
    ]
  },
  {
    id: 'L143',
    scene: '工作职场',
    cantonese: '跟紧进度，唔好拖。',
    jyutping: 'gan1 gan2 zeon3 dou6, m4 hou2 to1.',
    mandarin: '跟紧进度，别拖延。',
    words: [
      { text: '进度', jyutping: 'zeon3 dou6', mean: '进度' },
      { text: '拖', jyutping: 'to1', mean: '拖延' }
    ]
  },
  {
    id: 'L144',
    scene: '工作职场',
    cantonese: '份工费好难收。',
    jyutping: 'fan6 gung1 fai3 hou2 naan4 sau1.',
    mandarin: '这笔工钱很难收。',
    words: [
      { text: '工费', jyutping: 'gung1 fai3', mean: '工钱' },
      { text: '收', jyutping: 'sau1', mean: '收' }
    ]
  },
  {
    id: 'L145',
    scene: '工作职场',
    cantonese: '返工切忌迟到早退。',
    jyutping: 'faan1 gung1 cat3 geoi6 ci4 dou3 zou2 teoi3.',
    mandarin: '上班切忌迟到早退。',
    words: [
      { text: '切忌', jyutping: 'cat3 geoi6', mean: '切忌' },
      { text: '早退', jyutping: 'zou2 teoi3', mean: '早退' }
    ]
  },
  {
    id: 'L146',
    scene: '家庭朋友',
    cantonese: '返到屋企就好放松。',
    jyutping: 'faan1 dou3 uk1 kei2 zau6 hou2 fang3 sung3.',
    mandarin: '回到家就很放松。',
    words: [
      { text: '屋企', jyutping: 'uk1 kei2', mean: '家' },
      { text: '放松', jyutping: 'fang3 sung3', mean: '放松' }
    ]
  },
  {
    id: 'L147',
    scene: '家庭朋友',
    cantonese: '妈妈煲咗汤等你返嚟。',
    jyutping: 'maa4 maa4 bou1 zo2 tong1 dang2 nei5 faan1 lai4.',
    mandarin: '妈妈炖了汤等你回来。',
    words: [
      { text: '煲汤', jyutping: 'bou1 tong1', mean: '炖汤' },
      { text: '返嚟', jyutping: 'faan1 lai4', mean: '回来' }
    ]
  },
  {
    id: 'L148',
    scene: '家庭朋友',
    cantonese: '细佬好叻，次次考第一。',
    jyutping: 'sai3 lou4 hou2 lek1, ci3 ci3 haau2 dai6 jat1.',
    mandarin: '弟弟很棒，次次考第一。',
    words: [
      { text: '细佬', jyutping: 'sai3 lou4', mean: '弟弟' },
      { text: '考第一', jyutping: 'haau2 dai6 jat1', mean: '考第一' }
    ]
  },
  {
    id: 'L149',
    scene: '家庭朋友',
    cantonese: '家姐嫁咗去上海。',
    jyutping: 'gaa1 ze4 gaa3 zo2 heoi3 soeng6 hoi2.',
    mandarin: '姐姐嫁到上海去了。',
    words: [
      { text: '家姐', jyutping: 'gaa1 ze4', mean: '姐姐' },
      { text: '嫁', jyutping: 'gaa3', mean: '嫁' }
    ]
  },
  {
    id: 'L150',
    scene: '家庭朋友',
    cantonese: '阿爷阿嫲好挂住你。',
    jyutping: 'aa3 je4 aa3 maa4 hou2 gwaa3 zyu6 nei5.',
    mandarin: '爷爷奶奶很想你。',
    words: [
      { text: '阿爷阿嫲', jyutping: 'aa3 je4 aa3 maa4', mean: '爷爷奶奶' },
      { text: '挂住', jyutping: 'gwaa3 zyu6', mean: '想念' }
    ]
  },
  {
    id: 'L151',
    scene: '家庭朋友',
    cantonese: '今晚全家去酒楼饮茶。',
    jyutping: 'gam1 man5 cyun4 gaa1 heoi3 zau2 lau4 jam2 caa4.',
    mandarin: '今晚全家去酒楼喝早茶。',
    words: [
      { text: '酒楼', jyutping: 'zau2 lau4', mean: '酒楼' },
      { text: '全家', jyutping: 'cyun4 gaa1', mean: '全家' }
    ]
  },
  {
    id: 'L152',
    scene: '家庭朋友',
    cantonese: '兄弟姊妹要和气。',
    jyutping: 'heng1 dai6 zi2mui6 jiu3 wo4 hei3.',
    mandarin: '兄弟姐妹要和气。',
    words: [
      { text: '兄弟姊妹', jyutping: 'heng1 dai6 zi2 mui6', mean: '兄弟姐妹' },
      { text: '和气', jyutping: 'wo4 hei3', mean: '和气' }
    ]
  },
  {
    id: 'L153',
    scene: '家庭朋友',
    cantonese: '老婆话今晚佢煮饭。',
    jyutping: 'lou5 po4 waa6 gam1 man5 keoi2 zyu2 faan6.',
    mandarin: '老婆说今晚她做饭。',
    words: [
      { text: '老婆', jyutping: 'lou5 po4', mean: '老婆' },
      { text: '煮饭', jyutping: 'zyu2 faan6', mean: '做饭' }
    ]
  },
  {
    id: 'L154',
    scene: '家庭朋友',
    cantonese: '小朋友放假好开心。',
    jyutping: 'siu4 pang4 jau5 fong3 gaa3 hou2 hoi1 sam1.',
    mandarin: '小孩子放假很开心。',
    words: [
      { text: '小朋友', jyutping: 'siu4 pang4 jau5', mean: '小朋友' },
      { text: '放假', jyutping: 'fong3 gaa3', mean: '放假' }
    ]
  },
  {
    id: 'L155',
    scene: '家庭朋友',
    cantonese: '老豆成日教你做人。',
    jyutping: 'lou5 dau6 seng4 jat6 gaau3 nei5 zou6 jan4.',
    mandarin: '爸爸总是教你做人。',
    words: [
      { text: '老豆', jyutping: 'lou5 dau6', mean: '爸爸' },
      { text: '做人', jyutping: 'zou6 jan4', mean: '做人' }
    ]
  },
  {
    id: 'L156',
    scene: '家庭朋友',
    cantonese: '搬嚟搬去，累死屋企人。',
    jyutping: 'bun3 lai4 bun3 heoi3, leoi6 sei2 uk1 kei2 jan4.',
    mandarin: '搬来搬去，累坏家里人。',
    words: [
      { text: '搬屋', jyutping: 'bun3 uk1', mean: '搬家' },
      { text: '累', jyutping: 'leoi6', mean: '累' }
    ]
  },
  {
    id: 'L157',
    scene: '家庭朋友',
    cantonese: '表哥结婚，我去做兄弟团。',
    jyutping: 'biu2 go1 git3 fan1, ngo5 heoi3 zou6 heng1 dai6 tyun4.',
    mandarin: '表哥结婚，我去当伴郎。',
    words: [
      { text: '结婚', jyutping: 'git3 fan1', mean: '结婚' },
      { text: '兄弟团', jyutping: 'heng1 dai6 tyun4', mean: '伴郎团' }
    ]
  },
  {
    id: 'L158',
    scene: '家庭朋友',
    cantonese: '同老友行街睇戏。',
    jyutping: 'tung4 lou5 jau5 haang4 gaai1 tai2 hei3.',
    mandarin: '和老朋友逛街看电影。',
    words: [
      { text: '行街', jyutping: 'haang4 gaai1', mean: '逛街' },
      { text: '睇戏', jyutping: 'tai2 hei3', mean: '看电影' }
    ]
  },
  {
    id: 'L159',
    scene: '家庭朋友',
    cantonese: '佢系我发小，识咗廿年。',
    jyutping: 'keoi2 hai6 ngo5 faat3 siu2, sik6 zo2 jaa6 nin4.',
    mandarin: '他是我发小，认识二十年了。',
    words: [
      { text: '发小', jyutping: 'faat3 siu2', mean: '发小' },
      { text: '廿年', jyutping: 'jaa6 nin4', mean: '二十年' }
    ]
  },
  {
    id: 'L160',
    scene: '家庭朋友',
    cantonese: '朋友有难，一定要帮。',
    jyutping: 'pang4 jau5 jau5 naan4, jat1 ding6 jiu3 bong1.',
    mandarin: '朋友有难，一定要帮。',
    words: [
      { text: '有难', jyutping: 'jau5 naan4', mean: '有难处' },
      { text: '一定', jyutping: 'jat1 ding6', mean: '一定' }
    ]
  },
  {
    id: 'L161',
    scene: '家庭朋友',
    cantonese: '识你唔好彩系讲笑。',
    jyutping: 'sik6 nei5 m4 hou2 coi2 hai6 gong2 siu3.',
    mandarin: '认识你是好运气，开玩笑啦。',
    words: [
      { text: '讲笑', jyutping: 'gong2 siu3', mean: '开玩笑' },
      { text: '彩', jyutping: 'coi2', mean: '运气' }
    ]
  },
  {
    id: 'L162',
    scene: '家庭朋友',
    cantonese: '屋企人唔好吵架。',
    jyutping: 'uk1 kei2 jan4 m4 hou2 caai3 gaa3.',
    mandarin: '家里人不要吵架。',
    words: [
      { text: '吵架', jyutping: 'caai3 gaa3', mean: '吵架' }
    ]
  },
  {
    id: 'L163',
    scene: '家庭朋友',
    cantonese: '侍奉父母要趁早。',
    jyutping: 'si6 fung6 fu6 mou5 jiu3 can6 zou2.',
    mandarin: '孝敬父母要趁早。',
    words: [
      { text: '侍奉', jyutping: 'si6 fung6', mean: '侍奉' },
      { text: '趁早', jyutping: 'can6 zou2', mean: '趁早' }
    ]
  },
  {
    id: 'L164',
    scene: '家庭朋友',
    cantonese: '侄仔考到大学啦！',
    jyutping: 'zat6 zai2 haau2 dou3 daai6 hok6 laa1!',
    mandarin: '侄子考上大学了！',
    words: [
      { text: '侄仔', jyutping: 'zat6 zai2', mean: '侄子' },
      { text: '大学', jyutping: 'daai6 hok6', mean: '大学' }
    ]
  },
  {
    id: 'L165',
    scene: '家庭朋友',
    cantonese: '外婆整嘅点心最正。',
    jyutping: 'ngoi6 po4 zing2 ge3 dim2 sam1 zeoi3 zeng3.',
    mandarin: '外婆做的点心最棒。',
    words: [
      { text: '外婆', jyutping: 'ngoi6 po4', mean: '外婆' },
      { text: '点心', jyutping: 'dim2 sam1', mean: '点心' }
    ]
  },
  {
    id: 'L166',
    scene: '情绪心情',
    cantonese: '今日心情好靓。',
    jyutping: 'gam1 jat6 sam1 cing4 hou2 leng3.',
    mandarin: '今天心情很好。',
    words: [
      { text: '心情', jyutping: 'sam1 cing4', mean: '心情' },
      { text: '靓', jyutping: 'leng3', mean: '好' }
    ]
  },
  {
    id: 'L167',
    scene: '情绪心情',
    cantonese: '唔好咁嬲啦，傾下先。',
    jyutping: 'm4 hou2 gam3 nau1 laa1, king1 haa5 sin1.',
    mandarin: '别这么生气啦，先聊聊。',
    words: [
      { text: '嬲', jyutping: 'nau1', mean: '生气' },
      { text: '倾', jyutping: 'king1', mean: '聊' }
    ]
  },
  {
    id: 'L168',
    scene: '情绪心情',
    cantonese: '佢喊到收唔到声。',
    jyutping: 'keoi2 haam3 dou3 sau1 m4 dou3 seng1.',
    mandarin: '他哭得停不下来。',
    words: [
      { text: '喊', jyutping: 'haam3', mean: '哭' },
      { text: '声', jyutping: 'seng1', mean: '声音' }
    ]
  },
  {
    id: 'L169',
    scene: '情绪心情',
    cantonese: '我而家好开心。',
    jyutping: 'ngo5 ji4 gaa1 hou2 hoi1 sam1.',
    mandarin: '我现在很开心。',
    words: [
      { text: '而家', jyutping: 'ji4 gaa1', mean: '现在' },
      { text: '开心', jyutping: 'hoi1 sam1', mean: '开心' }
    ]
  },
  {
    id: 'L170',
    scene: '情绪心情',
    cantonese: '考试唔及格，好失落。',
    jyutping: 'haau2 si3 m4 kap6 gaak3, hou2 sat1 lok6.',
    mandarin: '考试不及格，很失落。',
    words: [
      { text: '失落', jyutping: 'sat1 lok6', mean: '失落' },
      { text: '及格', jyutping: 'kap6 gaak3', mean: '及格' }
    ]
  },
  {
    id: 'L171',
    scene: '情绪心情',
    cantonese: '唔使惊，有我喺度。',
    jyutping: 'm4 sai2 geng1, jau5 ngo5 hai2 dou6.',
    mandarin: '不用怕，有我在。',
    words: [
      { text: '惊', jyutping: 'geng1', mean: '害怕' },
      { text: '喺度', jyutping: 'hai2 dou6', mean: '在这里' }
    ]
  },
  {
    id: 'L172',
    scene: '情绪心情',
    cantonese: '紧张到心跳加速。',
    jyutping: 'gan2 zoeng3 dou3 sam1 tiu3 gaa1 cuk1.',
    mandarin: '紧张到心跳加速。',
    words: [
      { text: '紧张', jyutping: 'gan2 zoeng3', mean: '紧张' },
      { text: '心跳', jyutping: 'sam1 tiu3', mean: '心跳' }
    ]
  },
  {
    id: 'L173',
    scene: '情绪心情',
    cantonese: '好彩有帮你，安心晒。',
    jyutping: 'hou2 coi2 jau5 bong1 nei5, on1 sam1 saai3.',
    mandarin: '幸好有你帮忙，安心多了。',
    words: [
      { text: '好彩', jyutping: 'hou2 coi2', mean: '幸好' },
      { text: '安心', jyutping: 'on1 sam1', mean: '安心' }
    ]
  },
  {
    id: 'L174',
    scene: '情绪心情',
    cantonese: '佢串到我一句，好唔忿气。',
    jyutping: 'keoi2 cyun3 dou3 ngo5 jat1 geoi3, hou2 m4 fan6 hei3.',
    mandarin: '他怼了我一句，很不服气。',
    words: [
      { text: '唔忿气', jyutping: 'm4 fan6 hei3', mean: '不服气' },
      { text: '串', jyutping: 'cyun3', mean: '呛' }
    ]
  },
  {
    id: 'L175',
    scene: '情绪心情',
    cantonese: '心情烦躁，出去透下气。',
    jyutping: 'sam1 cing4 fan4 zi6, ceot1 heoi3 tau3 haa5 hei3.',
    mandarin: '心情烦躁，出去透透气。',
    words: [
      { text: '烦躁', jyutping: 'fan4 zi6', mean: '烦躁' },
      { text: '透气', jyutping: 'tau3 hei3', mean: '透气' }
    ]
  },
  {
    id: 'L176',
    scene: '情绪心情',
    cantonese: '唔好咁灰，下次再嚟。',
    jyutping: 'm4 hou2 gam3 fui1, haa6 ci3 zoi3 lai4.',
    mandarin: '别这么沮丧，下次再来。',
    words: [
      { text: '灰', jyutping: 'fui1', mean: '沮丧' },
      { text: '再嚟', jyutping: 'zoi3 lai4', mean: '再来' }
    ]
  },
  {
    id: 'L177',
    scene: '情绪心情',
    cantonese: '激动到眼湿湿。',
    jyutping: 'gik5 dung6 dou3 ngaan5 sap1 sap1.',
    mandarin: '激动得眼眶湿润。',
    words: [
      { text: '激动', jyutping: 'gik5 dung6', mean: '激动' },
      { text: '眼湿湿', jyutping: 'ngaan5 sap1 sap1', mean: '含泪' }
    ]
  },
  {
    id: 'L178',
    scene: '情绪心情',
    cantonese: '佢好孤寒，一毛不拔。',
    jyutping: 'keoi2 hou2 gu1 hon3, jat1 mou4 bat1 paat6.',
    mandarin: '他很吝啬，一毛不拔。',
    words: [
      { text: '孤寒', jyutping: 'gu1 hon3', mean: '吝啬' }
    ]
  },
  {
    id: 'L179',
    scene: '情绪心情',
    cantonese: '呢排好燥底，容易发脾气。',
    jyutping: 'nei1 paai4 hou2 cou3 dai2, jung4 ji6 faat3 pei4 hei3.',
    mandarin: '最近脾气暴躁，容易发火。',
    words: [
      { text: '燥底', jyutping: 'cou3 dai2', mean: '暴躁' },
      { text: '发脾气', jyutping: 'faat3 pei4 hei3', mean: '发脾气' }
    ]
  },
  {
    id: 'L180',
    scene: '情绪心情',
    cantonese: '收到offer开心到跳起。',
    jyutping: 'sau1 dou3 offer hoi1 sam1 dou3 tiu3 hei2.',
    mandarin: '收到录取通知开心得跳起来。',
    words: [
      { text: '跳起', jyutping: 'tiu3 hei2', mean: '跳起来' }
    ]
  },
  {
    id: 'L181',
    scene: '情绪心情',
    cantonese: '挂住屋企，有点想屋企饭餸。',
    jyutping: 'gwaa3 zyu6 uk1 kei2, jau5 dim2 soeng2 uk1 kei2 faan6 sung3.',
    mandarin: '想家了，有点想家里的饭菜。',
    words: [
      { text: '挂住', jyutping: 'gwaa3 zyu6', mean: '想念' },
      { text: '饭餸', jyutping: 'faan6 sung3', mean: '饭菜' }
    ]
  },
  {
    id: 'L182',
    scene: '情绪心情',
    cantonese: '唔好咁妒忌人哋啦。',
    jyutping: 'm4 hou2 gam3 dou3 zi6 jan4 dei2 laa1.',
    mandarin: '别这么嫉妒别人啦。',
    words: [
      { text: '妒忌', jyutping: 'dou3 zi6', mean: '嫉妒' },
      { text: '人哋', jyutping: 'jan4 dei2', mean: '别人' }
    ]
  },
  {
    id: 'L183',
    scene: '情绪心情',
    cantonese: '佢好肉酸，睇到都惊。',
    jyutping: 'keoi2 hou2 juk6 syun1, tai2 dou3 dou1 geng1.',
    mandarin: '他很丑，看着都害怕。',
    words: [
      { text: '肉酸', jyutping: 'juk6 syun1', mean: '难看' },
      { text: '惊', jyutping: 'geng1', mean: '害怕' }
    ]
  },
  {
    id: 'L184',
    scene: '情绪心情',
    cantonese: '畀人笑，好失礼。',
    jyutping: 'bei2 jan4 siu3, hou2 sat1 lai5.',
    mandarin: '被人笑话，很失礼。',
    words: [
      { text: '失礼', jyutping: 'sat1 lai5', mean: '失礼' },
      { text: '笑', jyutping: 'siu3', mean: '笑话' }
    ]
  },
  {
    id: 'L185',
    scene: '情绪心情',
    cantonese: '今日唔开心，倾下啦。',
    jyutping: 'gam1 jat6 m4 hoi1 sam1, king1 haa5 laa1.',
    mandarin: '今天不开心，聊聊吧。',
    words: [
      { text: '倾', jyutping: 'king1', mean: '聊' },
      { text: '不开心', jyutping: 'm4 hoi1 sam1', mean: '不开心' }
    ]
  },
  {
    id: 'L186',
    scene: '情绪心情',
    cantonese: '揾到心头好，满足晒。',
    jyutping: 'wan2 dou3 sam1 tau4 hou2, mun1 zuk1 saai3.',
    mandarin: '找到心头好，太满足了。',
    words: [
      { text: '心头好', jyutping: 'sam1 tau4 hou2', mean: '心爱之物' },
      { text: '满足', jyutping: 'mun1 zuk1', mean: '满足' }
    ]
  },
  {
    id: 'L187',
    scene: '时间安排',
    cantonese: '而家几点呀？',
    jyutping: 'ji4 gaa1 gei2 dim2 aa3?',
    mandarin: '现在几点？',
    words: [
      { text: '而家', jyutping: 'ji4 gaa1', mean: '现在' },
      { text: '几点', jyutping: 'gei2 dim2', mean: '几点' }
    ]
  },
  {
    id: 'L188',
    scene: '时间安排',
    cantonese: '听日朝早八点开会。',
    jyutping: 'ting1 jat6 ziu1 zou2 baat3 dim2 hoi1 wui6.',
    mandarin: '明天早上八点开会。',
    words: [
      { text: '朝早', jyutping: 'ziu1 zou2', mean: '早上' },
      { text: '开会', jyutping: 'hoi1 wui6', mean: '开会' }
    ]
  },
  {
    id: 'L189',
    scene: '时间安排',
    cantonese: '晏昼十二点食饭。',
    jyutping: 'aan3 zau3 sap1 ji6 dim2 sik6 faan6.',
    mandarin: '中午十二点吃饭。',
    words: [
      { text: '晏昼', jyutping: 'aan3 zau3', mean: '中午' },
      { text: '食饭', jyutping: 'sik6 faan6', mean: '吃饭' }
    ]
  },
  {
    id: 'L190',
    scene: '时间安排',
    cantonese: '夜晚十点几先瞓。',
    jyutping: 'je6 maan6 sap6 dim2 gei2 sin1 fan3.',
    mandarin: '晚上十点多才睡。',
    words: [
      { text: '夜晚', jyutping: 'je6 maan6', mean: '晚上' },
      { text: '瞓', jyutping: 'fan3', mean: '睡' }
    ]
  },
  {
    id: 'L191',
    scene: '时间安排',
    cantonese: '迟啲再倾，而家忙紧。',
    jyutping: 'ci4 di1 zoi3 king1, ji4 gaa1 mong4 gan2.',
    mandarin: '晚点再聊，现在正忙。',
    words: [
      { text: '迟啲', jyutping: 'ci4 di1', mean: '晚点' },
      { text: '忙紧', jyutping: 'mong4 gan2', mean: '正忙' }
    ]
  },
  {
    id: 'L192',
    scene: '时间安排',
    cantonese: '赶得上头班车吗？',
    jyutping: 'gon2 dak1 soeng5 tau4 baan6 ce1 maa3?',
    mandarin: '赶得上首班车吗？',
    words: [
      { text: '赶', jyutping: 'gon2', mean: '赶' },
      { text: '头班车', jyutping: 'tau4 baan6 ce1', mean: '首班车' }
    ]
  },
  {
    id: 'L193',
    scene: '时间安排',
    cantonese: '预约咗三点半睇医生。',
    jyutping: 'jue6 jok3 zo2 saam1 dim2 bun3 tai2 ji1 sang1.',
    mandarin: '预约了三点半看医生。',
    words: [
      { text: '预约', jyutping: 'jue6 jok3', mean: '预约' },
      { text: '睇医生', jyutping: 'tai2 ji1 sang1', mean: '看医生' }
    ]
  },
  {
    id: 'L194',
    scene: '时间安排',
    cantonese: '截咗止限期係礼拜五。',
    jyutping: 'zit6 zo2 zi2 han4 kei4 hai6 lai5 baai3 ng5.',
    mandarin: '截止期限是星期五。',
    words: [
      { text: '截止', jyutping: 'zit6 zi2', mean: '截止' },
      { text: '礼拜五', jyutping: 'lai5 baai3 ng5', mean: '星期五' }
    ]
  },
  {
    id: 'L195',
    scene: '时间安排',
    cantonese: '准時到，唔好遲到。',
    jyutping: 'zeon2 si4 dou3, m4 hou2 ci4 dou3.',
    mandarin: '准时到，别迟到。',
    words: [
      { text: '准时', jyutping: 'zeon2 si4', mean: '准时' },
      { text: '迟到', jyutping: 'ci4 dou3', mean: '迟到' }
    ]
  },
  {
    id: 'L196',
    scene: '时间安排',
    cantonese: '下个月要交租啦。',
    jyutping: 'haa6 go3 jyut6 jiu3 gaau1 zou1 laa1.',
    mandarin: '下个月要交房租了。',
    words: [
      { text: '交租', jyutping: 'gaau1 zou1', mean: '交房租' },
      { text: '下个月', jyutping: 'haa6 go3 jyut6', mean: '下个月' }
    ]
  },
  {
    id: 'L197',
    scene: '时间安排',
    cantonese: '后日系公众假期。',
    jyutping: 'hau6 jat6 hai6 gung1 zung3 gaa3 kei4.',
    mandarin: '后天是公众假期。',
    words: [
      { text: '后日', jyutping: 'hau6 jat6', mean: '后天' },
      { text: '公众假期', jyutping: 'gung1 zung3 gaa3 kei4', mean: '公众假期' }
    ]
  },
  {
    id: 'L198',
    scene: '时间安排',
    cantonese: '最近忙到飞起。',
    jyutping: 'zeoi3 gan6 mong4 dou3 fei1 hei2.',
    mandarin: '最近忙得不可开交。',
    words: [
      { text: '忙到飞起', jyutping: 'mong4 dou3 fei1 hei2', mean: '忙翻天' }
    ]
  },
  {
    id: 'L199',
    scene: '时间安排',
    cantonese: '约咗礼拜六行山。',
    jyutping: 'joek3 zo2 lai5 baai3 luk6 haang4 saan1.',
    mandarin: '约了星期六爬山。',
    words: [
      { text: '约', jyutping: 'joek3', mean: '约定' },
      { text: '礼拜六', jyutping: 'lai5 baai3 luk6', mean: '星期六' }
    ]
  },
  {
    id: 'L200',
    scene: '时间安排',
    cantonese: '一年容易又中秋。',
    jyutping: 'jat1 nin4 jung4 ji6 jau6 zung1 cau1.',
    mandarin: '一年容易又到中秋。',
    words: [
      { text: '中秋', jyutping: 'zung1 cau1', mean: '中秋' },
      { text: '容易', jyutping: 'jung4 ji6', mean: '容易' }
    ]
  },
  {
    id: 'L201',
    scene: '时间安排',
    cantonese: '过咗廿分钟啦，快啲。',
    jyutping: 'gwo3 zo2 jaa6 fan1 zung1 laa1, faai3 di1.',
    mandarin: '过了二十分钟啦，快点。',
    words: [
      { text: '分钟', jyutping: 'fan1 zung1', mean: '分钟' },
      { text: '快啲', jyutping: 'faai3 di1', mean: '快点' }
    ]
  },
  {
    id: 'L202',
    scene: '时间安排',
    cantonese: '今晚通宵赶工。',
    jyutping: 'gam1 man5 tung1 siu1 gon2 gung1.',
    mandarin: '今晚通宵赶工。',
    words: [
      { text: '通宵', jyutping: 'tung1 siu1', mean: '通宵' },
      { text: '赶工', jyutping: 'gon2 gung1', mean: '赶工' }
    ]
  },
  {
    id: 'L203',
    scene: '时间安排',
    cantonese: '开工大吉，今日头一日。',
    jyutping: 'hoi1 gung1 daai6 gat1, gam1 jat6 tau4 jat1 jat6.',
    mandarin: '开工大吉，今天第一天。',
    words: [
      { text: '开工', jyutping: 'hoi1 gung1', mean: '开工' },
      { text: '大吉', jyutping: 'daai6 gat1', mean: '大吉' }
    ]
  },
  {
    id: 'L204',
    scene: '时间安排',
    cantonese: '收工啦，今日做完啦。',
    jyutping: 'sau1 gung1 laa1, gam1 jat6 zou6 jyun4 laa1.',
    mandarin: '收工了，今天做完了。',
    words: [
      { text: '收工', jyutping: 'sau1 gung1', mean: '收工' },
      { text: '做完', jyutping: 'zou6 jyun4', mean: '做完' }
    ]
  },
  {
    id: 'L205',
    scene: '时间安排',
    cantonese: '晏觉瞓到三点。',
    jyutping: 'aan3 gaau3 fan3 dou3 saam1 dim2.',
    mandarin: '午觉睡到三点。',
    words: [
      { text: '晏觉', jyutping: 'aan3 gaau3', mean: '午觉' },
      { text: '瞓', jyutping: 'fan3', mean: '睡' }
    ]
  },
  {
    id: 'L206',
    scene: '时间安排',
    cantonese: '拖延症又发作啦。',
    jyutping: 'to1 jin4 zeng3 jau6 faat3 zok3 laa1.',
    mandarin: '拖延症又发作了。',
    words: [
      { text: '拖延症', jyutping: 'to1 jin4 zeng3', mean: '拖延症' },
      { text: '发作', jyutping: 'faat3 zok3', mean: '发作' }
    ]
  },
  {
    id: 'L207',
    scene: '时间安排',
    cantonese: '时间过得好快，转眼半年。',
    jyutping: 'si4 gaam1 gwo3 dak1 hou2 faai3, zyun2 ngaan5 bun3 nin4.',
    mandarin: '时间过得真快，转眼半年。',
    words: [
      { text: '转眼', jyutping: 'zyun2 ngaan5', mean: '转眼' },
      { text: '半年', jyutping: 'bun3 nin4', mean: '半年' }
    ]
  },
  {
    id: 'L208',
    scene: '时间安排',
    cantonese: '定咗闹钟，唔怕迟。',
    jyutping: 'ding6 zo2 naau6 zung1, m4 paa3 ci4.',
    mandarin: '定了闹钟，不怕迟到。',
    words: [
      { text: '闹钟', jyutping: 'naau6 zung1', mean: '闹钟' },
      { text: '怕', jyutping: 'paa3', mean: '怕' }
    ]
  },
  {
    id: 'L209',
    scene: '时间安排',
    cantonese: '今日日子几好，宜嫁娶。',
    jyutping: 'gam1 jat6 jat6 zi2 gei2 hou2, ji4 gaa3 ceoi2.',
    mandarin: '今天日子挺好，宜嫁娶。',
    words: [
      { text: '日子', jyutping: 'jat6 zi2', mean: '日子' },
      { text: '宜', jyutping: 'ji4', mean: '适宜' }
    ]
  },
  {
    id: 'L210',
    scene: '时间安排',
    cantonese: '等埋一齐走啦，唔使急。',
    jyutping: 'dang2 maai4 jat1 cai4 zau2 laa1, m4 sai2 gap1.',
    mandarin: '等一起走啦，不用急。',
    words: [
      { text: '一齐', jyutping: 'jat1 cai4', mean: '一起' },
      { text: '急', jyutping: 'gap1', mean: '急' }
    ]
  },
  {
    id: 'L211',
    scene: '时间安排',
    cantonese: '留多十分钟俾你。',
    jyutping: 'lau4 do1 sap6 fan1 zung1 bei2 nei5.',
    mandarin: '多留十分钟给你。',
    words: [
      { text: '留', jyutping: 'lau4', mean: '留' },
      { text: '俾', jyutping: 'bei2', mean: '给' }
    ]
  },
  {
    id: 'L212',
    scene: '健康身体',
    cantonese: '呢排唔舒服，想请假。',
    jyutping: 'nei1 paai4 m4 syu1 fuk6, soeng2 cing2 gaa3.',
    mandarin: '最近不舒服，想请假。',
    words: [
      { text: '唔舒服', jyutping: 'm4 syu1 fuk6', mean: '不舒服' },
      { text: '请假', jyutping: 'cing2 gaa3', mean: '请假' }
    ]
  },
  {
    id: 'L213',
    scene: '健康身体',
    cantonese: '早唞啦，早睡早起身体好。',
    jyutping: 'zou2 tau2 laa1, zou2 fan3 zou2 hei2 san1 tai2 hou2.',
    mandarin: '晚安啦，早睡早起身体好。',
    words: [
      { text: '早唞', jyutping: 'zou2 tau2', mean: '晚安' },
      { text: '早睡早起', jyutping: 'zou2 fan3 zou2 hei2', mean: '早睡早起' }
    ]
  },
  {
    id: 'L214',
    scene: '健康身体',
    cantonese: '觉得头晕，想坐低。',
    jyutping: 'gok3 dak1 tau4 wan4, soeng2 co5 dai1.',
    mandarin: '觉得头晕，想坐下。',
    words: [
      { text: '头晕', jyutping: 'tau4 wan4', mean: '头晕' },
      { text: '坐低', jyutping: 'co5 dai1', mean: '坐下' }
    ]
  },
  {
    id: 'L215',
    scene: '健康身体',
    cantonese: '肚疴咗两日，要去睇医生。',
    jyutping: 'tou5 o1 zo2 loeng5 jat6, jiu3 heoi3 tai2 ji1 sang1.',
    mandarin: '拉了两天肚子，要去看医生。',
    words: [
      { text: '肚疴', jyutping: 'tou5 o1', mean: '腹泻' },
      { text: '睇医生', jyutping: 'tai2 ji1 sang1', mean: '看医生' }
    ]
  },
  {
    id: 'L216',
    scene: '健康身体',
    cantonese: '记得食药，一日三次。',
    jyutping: 'gei3 dak1 sik6 joek3, jat1 jat6 saam1 ci3.',
    mandarin: '记得吃药，一天三次。',
    words: [
      { text: '食药', jyutping: 'sik6 joek3', mean: '吃药' },
      { text: '一日三次', jyutping: 'jat1 jat6 saam1 ci3', mean: '一天三次' }
    ]
  },
  {
    id: 'L217',
    scene: '健康身体',
    cantonese: '扭亲脚踝，要冰敷。',
    jyutping: 'nau2 can1 goek3 waai4, jiu3 bing1 fu1.',
    mandarin: '扭伤了脚踝，要冰敷。',
    words: [
      { text: '扭亲', jyutping: 'nau2 can1', mean: '扭伤' },
      { text: '冰敷', jyutping: 'bing1 fu1', mean: '冰敷' }
    ]
  },
  {
    id: 'L218',
    scene: '健康身体',
    cantonese: '日日运动半个钟。',
    jyutping: 'jat6 jat6 wan6 dung6 bun3 go3 zung1.',
    mandarin: '每天运动半小时。',
    words: [
      { text: '运动', jyutping: 'wan6 dung6', mean: '运动' },
      { text: '半个钟', jyutping: 'bun3 go3 zung1', mean: '半小时' }
    ]
  },
  {
    id: 'L219',
    scene: '健康身体',
    cantonese: '少熬夜，多饮水。',
    jyutping: 'siu2 ng4 je6, do1 jam2 seoi2.',
    mandarin: '少熬夜，多喝水。',
    words: [
      { text: '熬夜', jyutping: 'ng4 je6', mean: '熬夜' },
      { text: '饮水', jyutping: 'jam2 seoi2', mean: '喝水' }
    ]
  },
  {
    id: 'L220',
    scene: '健康身体',
    cantonese: '体检报告冇大问题。',
    jyutping: 'tai2 gim2 bou3 gou3 mou5 daai6 man6 tai4.',
    mandarin: '体检报告没有大问题。',
    words: [
      { text: '体检', jyutping: 'tai2 gim2', mean: '体检' },
      { text: '报告', jyutping: 'bou3 gou3', mean: '报告' }
    ]
  },
  {
    id: 'L221',
    scene: '健康身体',
    cantonese: '对眼好攰，滴下眼药水。',
    jyutping: 'deoi3 ngaan5 hou2 ngui6, dik1 haa5 ngaan5 joek3 seoi2.',
    mandarin: '眼睛很累，滴点眼药水。',
    words: [
      { text: '眼药水', jyutping: 'ngaan5 joek3 seoi2', mean: '眼药水' },
      { text: '攰', jyutping: 'ngui6', mean: '累' }
    ]
  },
  {
    id: 'L222',
    scene: '健康身体',
    cantonese: '伤风感冒，好多痰。',
    jyutping: 'soeng1 fung1 gam2 mou6, hou2 do1 taam4.',
    mandarin: '伤风感冒，痰很多。',
    words: [
      { text: '感冒', jyutping: 'gam2 mou6', mean: '感冒' },
      { text: '痰', jyutping: 'taam4', mean: '痰' }
    ]
  },
  {
    id: 'L223',
    scene: '健康身体',
    cantonese: '打过疫苗未呀？',
    jyutping: 'daa2 gwo3 jik6 miu2 mei6 aa3?',
    mandarin: '打过疫苗没有？',
    words: [
      { text: '疫苗', jyutping: 'jik6 miu2', mean: '疫苗' },
      { text: '打', jyutping: 'daa2', mean: '打' }
    ]
  },
  {
    id: 'L224',
    scene: '健康身体',
    cantonese: '着衫要睇天气，唔好冻亲。',
    jyutping: 'zyu6 saam1 jiu3 tai2 tin1 hei3, m4 hou2 dung3 can1.',
    mandarin: '穿衣要看天气，别着凉。',
    words: [
      { text: '冻亲', jyutping: 'dung3 can1', mean: '着凉' },
      { text: '着衫', jyutping: 'zyu6 saam1', mean: '穿衣' }
    ]
  },
  {
    id: 'L225',
    scene: '健康身体',
    cantonese: '食得清淡啲，对肠胃好。',
    jyutping: 'sik6 dak1 cing1 haam6 di1, deoi3 cong2 wai6 hou2.',
    mandarin: '吃得清淡点，对肠胃好。',
    words: [
      { text: '清淡', jyutping: 'cing1 haam6', mean: '清淡' },
      { text: '肠胃', jyutping: 'cong2 wai6', mean: '肠胃' }
    ]
  },
  {
    id: 'L226',
    scene: '健康身体',
    cantonese: '腰骨痛，要去正骨。',
    jyutping: 'jiu1 gwat1 tung3, jiu3 heoi3 zeng3 gwat1.',
    mandarin: '腰疼，要去做正骨。',
    words: [
      { text: '腰骨', jyutping: 'jiu1 gwat1', mean: '腰' },
      { text: '正骨', jyutping: 'zeng3 gwat1', mean: '正骨' }
    ]
  },
  {
    id: 'L227',
    scene: '健康身体',
    cantonese: '失眠两晚，好辛苦。',
    jyutping: 'sat1 maan4 loeng5 maan5, hou2 san1 fu2.',
    mandarin: '失眠两晚，很难受。',
    words: [
      { text: '失眠', jyutping: 'sat1 maan4', mean: '失眠' },
      { text: '辛苦', jyutping: 'san1 fu2', mean: '难受' }
    ]
  },
  {
    id: 'L228',
    scene: '健康身体',
    cantonese: '戒咗烟之后精神好咗。',
    jyutping: 'gaai3 zo2 jin1 zi1 hau6 zing1 san4 hou2 zo2.',
    mandarin: '戒烟之后精神好了。',
    words: [
      { text: '戒烟', jyutping: 'gaai3 jin1', mean: '戒烟' },
      { text: '精神', jyutping: 'zing1 san4', mean: '精神' }
    ]
  },
  {
    id: 'L229',
    scene: '健康身体',
    cantonese: '量下血压先。',
    jyutping: 'loeng4 haa5 hyut3 aat3 sin1.',
    mandarin: '先量一下血压。',
    words: [
      { text: '血压', jyutping: 'hyut3 aat3', mean: '血压' },
      { text: '量', jyutping: 'loeng4', mean: '量' }
    ]
  },
  {
    id: 'L230',
    scene: '健康身体',
    cantonese: '生病唔好拖，趁早医治。',
    jyutping: 'sang6 bing6 m4 hou2 to1, can6 zou2 ji1 zi6.',
    mandarin: '生病别拖，趁早医治。',
    words: [
      { text: '医治', jyutping: 'ji1 zi6', mean: '医治' },
      { text: '趁早', jyutping: 'can6 zou2', mean: '趁早' }
    ]
  },
  {
    id: 'L231',
    scene: '健康身体',
    cantonese: '呢排瘦咗，多吃啲。',
    jyutping: 'nei1 paai4 sau3 zo2, do1 sik6 di1.',
    mandarin: '最近瘦了，多吃点。',
    words: [
      { text: '瘦', jyutping: 'sau3', mean: '瘦' },
      { text: '多吃啲', jyutping: 'do1 sik6 di1', mean: '多吃点' }
    ]
  },
  {
    id: 'L232',
    scene: '学习爱好',
    cantonese: '每日学一句粤语，积少成多。',
    jyutping: 'mui5 jat6 hok6 jat1 geoi3 jyut6 jyu5, zik1 siu2 sing4 do1.',
    mandarin: '每天学一句粤语，积少成多。',
    words: [
      { text: '积少成多', jyutping: 'zik1 siu2 sing4 do1', mean: '积少成多' },
      { text: '粤语', jyutping: 'jyut6 jyu5', mean: '粤语' }
    ]
  },
  {
    id: 'L233',
    scene: '学习爱好',
    cantonese: '我跟APP练习发音。',
    jyutping: 'ngo5 gang1 APP lin6 zaap6 faat3 jam1.',
    mandarin: '我用APP练习发音。',
    words: [
      { text: '练习', jyutping: 'lin6 zaap6', mean: '练习' },
      { text: '发音', jyutping: 'faat3 jam1', mean: '发音' }
    ]
  },
  {
    id: 'L234',
    scene: '学习爱好',
    cantonese: '弹琴系我嘅兴趣。',
    jyutping: 'taan4 kam4 hai6 ngo5 ge3 hing3 ceoi3.',
    mandarin: '弹琴是我的兴趣。',
    words: [
      { text: '弹琴', jyutping: 'taan4 kam4', mean: '弹琴' },
      { text: '兴趣', jyutping: 'hing3 ceoi3', mean: '兴趣' }
    ]
  },
  {
    id: 'L235',
    scene: '学习爱好',
    cantonese: '周未去睇画展。',
    jyutping: 'zau1 mut6 heoi3 tai2 waa6 zin2.',
    mandarin: '周末去看画展。',
    words: [
      { text: '画展', jyutping: 'waa6 zin2', mean: '画展' },
      { text: '睇', jyutping: 'tai2', mean: '看' }
    ]
  },
  {
    id: 'L236',
    scene: '学习爱好',
    cantonese: '呢本书好好睇，推介俾你。',
    jyutping: 'nei1 bun2 syu1 hou2 hou2 tai2, teoi1 gaai3 bei2 nei5.',
    mandarin: '这本书很好看，推荐给你。',
    words: [
      { text: '推介', jyutping: 'teoi1 gaai3', mean: '推荐' },
      { text: '好睇', jyutping: 'hou2 tai2', mean: '好看' }
    ]
  },
  {
    id: 'L237',
    scene: '学习爱好',
    cantonese: '学外语要日日练。',
    jyutping: 'hok6 ngoi6 jyu5 jiu3 jat6 jat6 lin6.',
    mandarin: '学外语要天天练。',
    words: [
      { text: '外语', jyutping: 'ngoi6 jyu5', mean: '外语' },
      { text: '日日练', jyutping: 'jat6 jat6 lin6', mean: '天天练' }
    ]
  },
  {
    id: 'L238',
    scene: '学习爱好',
    cantonese: '影相影到好靓。',
    jyutping: 'jing2 soeng2 jing2 dou3 hou2 leng3.',
    mandarin: '照片拍得很美。',
    words: [
      { text: '影相', jyutping: 'jing2 soeng2', mean: '拍照' },
      { text: '靓', jyutping: 'leng3', mean: '美' }
    ]
  },
  {
    id: 'L239',
    scene: '学习爱好',
    cantonese: '跳得好好，继续努力。',
    jyutping: 'tiu3 dak1 hou2 hou2, gai3 zuk6 nou5 lik6.',
    mandarin: '跳得很好，继续努力。',
    words: [
      { text: '继续', jyutping: 'gai3 zuk6', mean: '继续' },
      { text: '努力', jyutping: 'nou5 lik6', mean: '努力' }
    ]
  },
  {
    id: 'L240',
    scene: '学习爱好',
    cantonese: '练字可以静心。',
    jyutping: 'lin6 zi6 ho2 ji5 zing6 sam1.',
    mandarin: '练字可以静心。',
    words: [
      { text: '练字', jyutping: 'lin6 zi6', mean: '练字' },
      { text: '静心', jyutping: 'zing6 sam1', mean: '静心' }
    ]
  },
  {
    id: 'L241',
    scene: '学习爱好',
    cantonese: '考牌试唔容易，要勤力。',
    jyutping: 'haau2 paai4 si3 m4 jung4 ji6, jiu3 kan4 lik6.',
    mandarin: '资格考试不容易，要勤奋。',
    words: [
      { text: '勤力', jyutping: 'kan4 lik6', mean: '勤奋' },
      { text: '考牌', jyutping: 'haau2 paai4', mean: '考资格证' }
    ]
  },
  {
    id: 'L242',
    scene: '学习爱好',
    cantonese: '呢首歌唱得好好听。',
    jyutping: 'nei1 sau2 go1 coeng3 dak1 hou2 hou2 ting1.',
    mandarin: '这首歌唱得很好听。',
    words: [
      { text: '唱歌', jyutping: 'coeng3 go1', mean: '唱歌' },
      { text: '好听', jyutping: 'hou2 ting1', mean: '好听' }
    ]
  },
  {
    id: 'L243',
    scene: '学习爱好',
    cantonese: '学跪低不如学识行。',
    jyutping: 'hok6 gwai1 dai1 bat1 jyu4 hok6 sik6 haang4.',
    mandarin: '学会低头不如学会走。',
    words: [
      { text: '学识', jyutping: 'hok6 sik6', mean: '学会' }
    ]
  },
  {
    id: 'L244',
    scene: '学习爱好',
    cantonese: '假期学冲咖啡。',
    jyutping: 'gaa3 kei4 hok6 cung1 kaa1 fe1.',
    mandarin: '假期学冲咖啡。',
    words: [
      { text: '咖啡', jyutping: 'kaa1 fe1', mean: '咖啡' },
      { text: '冲', jyutping: 'cung1', mean: '冲泡' }
    ]
  },
  {
    id: 'L245',
    scene: '学习爱好',
    cantonese: '落棋落咗成晚。',
    jyutping: 'lok6 kei4 lok6 zo2 seng4 maan5.',
    mandarin: '下棋下了整晚。',
    words: [
      { text: '落棋', jyutping: 'lok6 kei4', mean: '下棋' },
      { text: '成晚', jyutping: 'seng4 maan5', mean: '整晚' }
    ]
  },
  {
    id: 'L246',
    scene: '学习爱好',
    cantonese: '交个笔友练习写作。',
    jyutping: 'gaau1 go3 bat1 jau5 lin6 zaap6 se2 zok3.',
    mandarin: '交个笔友练习写作。',
    words: [
      { text: '笔友', jyutping: 'bat1 jau5', mean: '笔友' },
      { text: '写作', jyutping: 'se2 zok3', mean: '写作' }
    ]
  },
  {
    id: 'L247',
    scene: '学习爱好',
    cantonese: '慢慢嚟，唔使急。',
    jyutping: 'maan6 maan6 lai4, m4 sai2 gap1.',
    mandarin: '慢慢来，不用急。',
    words: [
      { text: '慢慢嚟', jyutping: 'maan6 maan6 lai4', mean: '慢慢来' },
      { text: '急', jyutping: 'gap1', mean: '急' }
    ]
  },
  {
    id: 'L248',
    scene: '学习爱好',
    cantonese: '识多几国语言好着数。',
    jyutping: 'sik6 do1 gei2 gwok3 jyu5 jin4 hou2 zoek3 sou3.',
    mandarin: '会几国语言很占优势。',
    words: [
      { text: '着数', jyutping: 'zoek3 sou3', mean: '好处' },
      { text: '语言', jyutping: 'jyu5 jin4', mean: '语言' }
    ]
  },
  {
    id: 'L249',
    scene: '学习爱好',
    cantonese: '补习班费用好贵。',
    jyutping: 'bou2 zaap6 baan1 fai3 jung3 hou2 gwai3.',
    mandarin: '补习班费用很贵。',
    words: [
      { text: '补习班', jyutping: 'bou2 zaap6 baan1', mean: '补习班' },
      { text: '费用', jyutping: 'fai3 jung3', mean: '费用' }
    ]
  },
  {
    id: 'L250',
    scene: '学习爱好',
    cantonese: '今次考试进步咗好多。',
    jyutping: 'gam1 ci3 haau2 si3 zeon3 bou6 zo2 hou2 do1.',
    mandarin: '这次考试进步了很多。',
    words: [
      { text: '进步', jyutping: 'zeon3 bou6', mean: '进步' },
      { text: '考试', jyutping: 'haau2 si3', mean: '考试' }
    ]
  },
  {
    id: 'L251',
    scene: '学习爱好',
    cantonese: '读书要好专心。',
    jyutping: 'duk6 syu1 jiu3 hou2 zyun1 sam1.',
    mandarin: '读书要专心。',
    words: [
      { text: '专心', jyutping: 'zyun1 sam1', mean: '专心' },
      { text: '读书', jyutping: 'duk6 syu1', mean: '读书' }
    ]
  },
  {
    id: 'L252',
    scene: '电话网络',
    cantonese: '听电话啦，搵你嘅。',
    jyutping: 'teng1 din6 waa2 laa1, wan2 nei5 ge3.',
    mandarin: '接电话吧，找你的。',
    words: [
      { text: '听电话', jyutping: 'teng1 din6 waa2', mean: '接电话' },
      { text: '搵', jyutping: 'wan2', mean: '找' }
    ]
  },
  {
    id: 'L253',
    scene: '电话网络',
    cantonese: '讯息收到咗，唔该。',
    jyutping: 'seon3 sik1 sau1 dou3 zo2, m4 goi1.',
    mandarin: '消息收到了，谢谢。',
    words: [
      { text: '讯息', jyutping: 'seon3 sik1', mean: '消息' },
      { text: '收到', jyutping: 'sau1 dou3', mean: '收到' }
    ]
  },
  {
    id: 'L254',
    scene: '电话网络',
    cantonese: '网络几快，睇片唔卡。',
    jyutping: 'jung5 lou5 gei2 faai3, tai2 pin2 m4 kaa1.',
    mandarin: '网络挺快，看视频不卡。',
    words: [
      { text: '网络', jyutping: 'jung5 lou5', mean: '网络' },
      { text: '睇片', jyutping: 'tai2 pin2', mean: '看视频' }
    ]
  },
  {
    id: 'L255',
    scene: '电话网络',
    cantonese: '打个电话畀妈妈啦。',
    jyutping: 'daa2 go3 din6 waa2 bei2 maa4 maa4 laa1.',
    mandarin: '给妈妈打个电话吧。',
    words: [
      { text: '打电话', jyutping: 'daa2 din6 waa2', mean: '打电话' }
    ]
  },
  {
    id: 'L256',
    scene: '电话网络',
    cantonese: '微信传咗个文件畀你。',
    jyutping: 'wai5 seon3 cyun4 zo2 go3 man6 gin2 bei2 nei5.',
    mandarin: '微信传了个文件给你。',
    words: [
      { text: '文件', jyutping: 'man6 gin2', mean: '文件' },
      { text: '传', jyutping: 'cyun4', mean: '传' }
    ]
  },
  {
    id: 'L257',
    scene: '电话网络',
    cantonese: '讯号好弱，听唔清。',
    jyutping: 'seon3 hou6 hou2 joek6, teng1 m4 cing1.',
    mandarin: '信号很弱，听不清。',
    words: [
      { text: '讯号', jyutping: 'seon3 hou6', mean: '信号' },
      { text: '弱', jyutping: 'joek6', mean: '弱' }
    ]
  },
  {
    id: 'L258',
    scene: '电话网络',
    cantonese: '开紧视频会议。',
    jyutping: 'hoi1 gan2 si6 pin2 wui6 ji5.',
    mandarin: '正在开视频会议。',
    words: [
      { text: '视频会议', jyutping: 'si6 pin2 wui6 ji5', mean: '视频会议' },
      { text: '开紧', jyutping: 'hoi1 gan2', mean: '正在' }
    ]
  },
  {
    id: 'L259',
    scene: '电话网络',
    cantonese: '部机冇电，帮我搵充电器。',
    jyutping: 'bou6 gei1 mou5 din6, bong1 ngo5 wan2 cyu1 din6 hei3.',
    mandarin: '手机没电，帮我找充电器。',
    words: [
      { text: '冇电', jyutping: 'mou5 din6', mean: '没电' },
      { text: '充电器', jyutping: 'cyu1 din6 hei3', mean: '充电器' }
    ]
  },
  {
    id: 'L260',
    scene: '电话网络',
    cantonese: '加个微信啦，方便联络。',
    jyutping: 'gaa1 go3 wai5 seon3 laa1, fong1 bin6 lyun4 lok6.',
    mandarin: '加个微信吧，方便联系。',
    words: [
      { text: '加微信', jyutping: 'gaa1 wai5 seon3', mean: '加微信' },
      { text: '联络', jyutping: 'lyun4 lok6', mean: '联系' }
    ]
  },
  {
    id: 'L261',
    scene: '电话网络',
    cantonese: 'far电话费月结几多？',
    jyutping: 'faan3 din6 waa2 fai3 jyut6 git3 gei2 do1?',
    mandarin: '话费月结多少？',
    words: [
      { text: '电话费', jyutping: 'din6 waa2 fai3', mean: '话费' },
      { text: '月结', jyutping: 'jyut6 git3', mean: '月结' }
    ]
  },
  {
    id: 'L262',
    scene: '电话网络',
    cantonese: '你打嚟嗰阵我冲紧凉。',
    jyutping: 'nei5 daa2 lai4 go2 zan6 ngo5 cung1 gan2 loeng4.',
    mandarin: '你打来那时我在洗澡。',
    words: [
      { text: '冲凉', jyutping: 'cung1 loeng4', mean: '洗澡' },
      { text: '嗰阵', jyutping: 'go2 zan6', mean: '那时' }
    ]
  },
  {
    id: 'L263',
    scene: '电话网络',
    cantonese: '唔通，讯息发唔出去。',
    jyutping: 'm4 tung1, seon3 sik1 faat3 m4 ceot1 heoi3.',
    mandarin: '不通，消息发不出去。',
    words: [
      { text: '发出', jyutping: 'faat3 ceot1', mean: '发出' }
    ]
  },
  {
    id: 'L264',
    scene: '电话网络',
    cantonese: '好耐冇update朋友圈。',
    jyutping: 'hou2 noi6 mou5 update pang4 jau5 cyun1.',
    mandarin: '很久没更新朋友圈了。',
    words: [
      { text: '朋友圈', jyutping: 'pang4 jau5 cyun1', mean: '朋友圈' }
    ]
  },
  {
    id: 'L265',
    scene: '电话网络',
    cantonese: '密码唔记得咗，要重设。',
    jyutping: 'mat6 gaa3 m4 gei3 dak1 zo2, jiu3 cung4 cit3.',
    mandarin: '密码忘了，要重设。',
    words: [
      { text: '密码', jyutping: 'mat6 gaa3', mean: '密码' },
      { text: '重设', jyutping: 'cung4 cit3', mean: '重设' }
    ]
  },
  {
    id: 'L266',
    scene: '电话网络',
    cantonese: '开住飞行模式。',
    jyutping: 'hoi1 zyu6 fei1 hang4 mou4 sik1.',
    mandarin: '开着飞行模式。',
    words: [
      { text: '飞行模式', jyutping: 'fei1 hang4 mou4 sik1', mean: '飞行模式' }
    ]
  },
  {
    id: 'L267',
    scene: '电话网络',
    cantonese: '上网买嘢要小心诈骗。',
    jyutping: 'soeng5 moung5 maai5 je5 jiu3 siu2 sam1 zaap6 ngaam6.',
    mandarin: '网上购物要小心诈骗。',
    words: [
      { text: '诈骗', jyutping: 'zaap6 ngaam6', mean: '诈骗' },
      { text: '上网', jyutping: 'soeng5 moung5', mean: '上网' }
    ]
  },
  {
    id: 'L268',
    scene: '请求帮忙',
    cantonese: '唔该帮我开下窗。',
    jyutping: 'm4 goi1 bong1 ngo5 hoi1 haa5 coeng1.',
    mandarin: '麻烦帮我开下窗。',
    words: [
      { text: '唔该', jyutping: 'm4 goi1', mean: '劳驾' },
      { text: '开窗', jyutping: 'hoi1 coeng1', mean: '开窗' }
    ]
  },
  {
    id: 'L269',
    scene: '请求帮忙',
    cantonese: '可以帮个忙吗？',
    jyutping: 'ho2 ji5 bong1 go3 mong4 maa3?',
    mandarin: '可以帮个忙吗？',
    words: [
      { text: '帮忙', jyutping: 'bong1 mong4', mean: '帮忙' }
    ]
  },
  {
    id: 'L270',
    scene: '请求帮忙',
    cantonese: '借啲钱我，下个月还。',
    jyutping: 'ze3 di1 cin2 ngo5, haa6 go3 jyut6 waan4.',
    mandarin: '借点钱给我，下个月还。',
    words: [
      { text: '借', jyutping: 'ze3', mean: '借' },
      { text: '还', jyutping: 'waan4', mean: '还' }
    ]
  },
  {
    id: 'L271',
    scene: '请求帮忙',
    cantonese: '帮我睇住个仔一阵。',
    jyutping: 'bong1 ngo5 tai2 zyu6 go3 zai2 jat1 zan6.',
    mandarin: '帮我照看下孩子一会儿。',
    words: [
      { text: '睇住', jyutping: 'tai2 zyu6', mean: '照看' },
      { text: '一阵', jyutping: 'jat1 zan6', mean: '一会儿' }
    ]
  },
  {
    id: 'L272',
    scene: '请求帮忙',
    cantonese: '唔好意思，借过一落。',
    jyutping: 'm4 hou2 ji3 si3, ze3 gwo3 jat1 lok6.',
    mandarin: '不好意思，借过一下。',
    words: [
      { text: '借过', jyutping: 'ze3 gwo3', mean: '借过' }
    ]
  },
  {
    id: 'L273',
    scene: '请求帮忙',
    cantonese: '可以教我点做吗？',
    jyutping: 'ho2 ji5 gaau3 ngo5 dim2 zou6 maa3?',
    mandarin: '可以教我怎么做吗？',
    words: [
      { text: '教', jyutping: 'gaau3', mean: '教' },
      { text: '点做', jyutping: 'dim2 zou6', mean: '怎么做' }
    ]
  },
  {
    id: 'L274',
    scene: '请求帮忙',
    cantonese: '帮我影张相啦。',
    jyutping: 'bong1 ngo5 jing2 zoeng1 soeng2 laa1.',
    mandarin: '帮我拍张照吧。',
    words: [
      { text: '影相', jyutping: 'jing2 soeng2', mean: '拍照' }
    ]
  },
  {
    id: 'L275',
    scene: '请求帮忙',
    cantonese: '唔该让一让，我赶住过。',
    jyutping: 'm4 goi1 joeng6 jat1 joeng6, ngo5 gon2 zyu6 gwo3.',
    mandarin: '麻烦让一让，我赶着过。',
    words: [
      { text: '让', jyutping: 'joeng6', mean: '让' },
      { text: '赶住', jyutping: 'gon2 zyu6', mean: '赶着' }
    ]
  },
  {
    id: 'L276',
    scene: '请求帮忙',
    cantonese: '可唔可以斟杯水？',
    jyutping: 'ho2 m4 ho2 ji5 zam1 bui1 seoi2?',
    mandarin: '可不可以倒杯水？',
    words: [
      { text: '斟', jyutping: 'zam1', mean: '倒' },
      { text: '水', jyutping: 'seoi2', mean: '水' }
    ]
  },
  {
    id: 'L277',
    scene: '请求帮忙',
    cantonese: '搭你车顺路送我一程。',
    jyutping: 'daap3 nei5 ce1 seon6 lou6 sung3 ngo5 jat1 cing4.',
    mandarin: '搭你的车顺路送我一程。',
    words: [
      { text: '顺路', jyutping: 'seon6 lou6', mean: '顺路' },
      { text: '一程', jyutping: 'jat1 cing4', mean: '一程' }
    ]
  },
  {
    id: 'L278',
    scene: '请求帮忙',
    cantonese: '帮我攞个快递。',
    jyutping: 'bong1 ngo5 lo2 go3 faai3 dei6.',
    mandarin: '帮我拿个快递。',
    words: [
      { text: '攞', jyutping: 'lo2', mean: '拿' },
      { text: '快递', jyutping: 'faai3 dei6', mean: '快递' }
    ]
  },
  {
    id: 'L279',
    scene: '请求帮忙',
    cantonese: '呢个字点写呀？',
    jyutping: 'nei1 go3 zi6 dim2 se2 aa3?',
    mandarin: '这个字怎么写？',
    words: [
      { text: '点写', jyutping: 'dim2 se2', mean: '怎么写' },
      { text: '字', jyutping: 'zi6', mean: '字' }
    ]
  },
  {
    id: 'L280',
    scene: '请求帮忙',
    cantonese: '讲慢啲，我听唔明。',
    jyutping: 'gong2 maan6 di1, ngo5 teng1 m4 ming4.',
    mandarin: '讲慢点，我听不懂。',
    words: [
      { text: '听唔明', jyutping: 'teng1 m4 ming4', mean: '听不懂' },
      { text: '慢啲', jyutping: 'maan6 di1', mean: '慢点' }
    ]
  },
  {
    id: 'L281',
    scene: '请求帮忙',
    cantonese: '可唔可以再讲一次？',
    jyutping: 'ho2 m4 ho2 ji5 zoi3 gong2 jat1 ci3?',
    mandarin: '可不可以再说一次？',
    words: [
      { text: '一次', jyutping: 'jat1 ci3', mean: '一次' },
      { text: '再', jyutping: 'zoi3', mean: '再' }
    ]
  },
  {
    id: 'L282',
    scene: '请求帮忙',
    cantonese: '陪我去一趟医院啦。',
    jyutping: 'pui4 ngo5 heoi3 jat1 tong3 ji1 jyun2 laa1.',
    mandarin: '陪我去一趟医院吧。',
    words: [
      { text: '陪', jyutping: 'pui4', mean: '陪' },
      { text: '医院', jyutping: 'ji1 jyun2', mean: '医院' }
    ]
  },
  {
    id: 'L283',
    scene: '请求帮忙',
    cantonese: '帮我翻译呢段话。',
    jyutping: 'bong1 ngo5 faan1 jik6 nei1 dyun6 waa6.',
    mandarin: '帮我翻译这段话。',
    words: [
      { text: '翻译', jyutping: 'faan1 jik6', mean: '翻译' },
      { text: '段话', jyutping: 'dyun6 waa6', mean: '这段话' }
    ]
  },
  {
    id: 'L284',
    scene: '请求帮忙',
    cantonese: '唔该借支笔我。',
    jyutping: 'm4 goi1 ze3 zi1 bat1 ngo5.',
    mandarin: '麻烦借支笔给我。',
    words: [
      { text: '笔', jyutping: 'bat1', mean: '笔' },
      { text: '借', jyutping: 'ze3', mean: '借' }
    ]
  },
  {
    id: 'L285',
    scene: '请求帮忙',
    cantonese: '可以留低电话吗？',
    jyutping: 'ho2 ji5 lau4 dai1 din6 waa2 maa3?',
    mandarin: '可以留下电话吗？',
    words: [
      { text: '留低', jyutping: 'lau4 dai1', mean: '留下' },
      { text: '电话', jyutping: 'din6 waa2', mean: '电话' }
    ]
  },
  {
    id: 'L286',
    scene: '请求帮忙',
    cantonese: '帮我check下份文件。',
    jyutping: 'bong1 ngo5 check haa5 fan6 man6 gin2.',
    mandarin: '帮我检查下这份文件。',
    words: [
      { text: '检查', jyutping: 'gim2 caa4', mean: '检查' },
      { text: '文件', jyutping: 'man6 gin2', mean: '文件' }
    ]
  },
  {
    id: 'L287',
    scene: '请求帮忙',
    cantonese: '唔该畀个位我坐。',
    jyutping: 'm4 goi1 bei2 go3 wai2 ngo5 co5.',
    mandarin: '麻烦给个位置我坐。',
    words: [
      { text: '位', jyutping: 'wai2', mean: '位置' },
      { text: '坐', jyutping: 'co5', mean: '坐' }
    ]
  },
  {
    id: 'L288',
    scene: '感谢道歉',
    cantonese: '多谢你嘅帮忙。',
    jyutping: 'do1 ze6 nei5 ge3 bong1 mong4.',
    mandarin: '谢谢你的帮忙。',
    words: [
      { text: '多谢', jyutping: 'do1 ze6', mean: '谢谢' },
      { text: '帮忙', jyutping: 'bong1 mong4', mean: '帮忙' }
    ]
  },
  {
    id: 'L289',
    scene: '感谢道歉',
    cantonese: '唔该晒，真系帮大忙。',
    jyutping: 'm4 goi1 saai3, zan1 hai6 bong1 daai6 mong4.',
    mandarin: '太谢谢了，真是帮大忙。',
    words: [
      { text: '唔该晒', jyutping: 'm4 goi1 saai3', mean: '太劳驾了' },
      { text: '大忙', jyutping: 'daai6 mong4', mean: '大忙' }
    ]
  },
  {
    id: 'L290',
    scene: '感谢道歉',
    cantonese: '唔好意思，我迟咗。',
    jyutping: 'm4 hou2 ji3 si3, ngo5 ci4 zo2.',
    mandarin: '不好意思，我迟到了。',
    words: [
      { text: '唔好意思', jyutping: 'm4 hou2 ji3 si3', mean: '不好意思' },
      { text: '迟到', jyutping: 'ci4 dou3', mean: '迟到' }
    ]
  },
  {
    id: 'L291',
    scene: '感谢道歉',
    cantonese: '对唔住，唔系故意嘅。',
    jyutping: 'deoi3 m4 zyu6, m4 hai6 gu3 ji3 ge3.',
    mandarin: '对不起，不是故意的。',
    words: [
      { text: '对唔住', jyutping: 'deoi3 m4 zyu6', mean: '对不起' },
      { text: '故意', jyutping: 'gu3 ji3', mean: '故意' }
    ]
  },
  {
    id: 'L292',
    scene: '感谢道歉',
    cantonese: '谢谢你嘅体谅。',
    jyutping: 'ze6 ze6 nei5 ge3 tai2 loeng6.',
    mandarin: '谢谢你的体谅。',
    words: [
      { text: '体谅', jyutping: 'tai2 loeng6', mean: '体谅' }
    ]
  },
  {
    id: 'L293',
    scene: '感谢道歉',
    cantonese: '仲有咩要我帮忙？',
    jyutping: 'zung6 jau5 me1 jiu3 ngo5 bong1 mong4?',
    mandarin: '还有什么要我帮忙？',
    words: [
      { text: '仲有', jyutping: 'zung6 jau5', mean: '还有' },
      { text: '咩', jyutping: 'me1', mean: '什么' }
    ]
  },
  {
    id: 'L294',
    scene: '感谢道歉',
    cantonese: '错咗就认，赔返俾你。',
    jyutping: 'co3 zo2 zau6 jing6, pui4 faan1 bei2 nei5.',
    mandarin: '错了就认，赔给你。',
    words: [
      { text: '赔', jyutping: 'pui4', mean: '赔偿' },
      { text: '认', jyutping: 'jing6', mean: '承认' }
    ]
  },
  {
    id: 'L295',
    scene: '感谢道歉',
    cantonese: '真系唔好意思，讲错咗。',
    jyutping: 'zan1 hai6 m4 hou2 ji3 si3, gong2 co3 zo2.',
    mandarin: '真是不好意思，说错了。',
    words: [
      { text: '讲错', jyutping: 'gong2 co3', mean: '说错' }
    ]
  },
  {
    id: 'L296',
    scene: '感谢道歉',
    cantonese: '感激不尽，永远记住。',
    jyutping: 'gam2 gik5 bat2 zeon6, wing5 jyun5 gei3 zyu6.',
    mandarin: '感激不尽，永远记住。',
    words: [
      { text: '感激', jyutping: 'gam2 gik5', mean: '感激' },
      { text: '永远', jyutping: 'wing5 jyun5', mean: '永远' }
    ]
  },
  {
    id: 'L297',
    scene: '感谢道歉',
    cantonese: '小事一桩，唔使客气。',
    jyutping: 'siu2 si6 jat1 zong1, m4 sai2 haak3 hei3.',
    mandarin: '小事一桩，不用客气。',
    words: [
      { text: '一桩', jyutping: 'jat1 zong1', mean: '一桩' },
      { text: '客气', jyutping: 'haak3 hei3', mean: '客气' }
    ]
  },
  {
    id: 'L298',
    scene: '感谢道歉',
    cantonese: '请你食饭当道歉啦。',
    jyutping: 'cing2 nei5 sik6 faan6 dong3 dou6 sin3 laa1.',
    mandarin: '请你吃饭当道歉吧。',
    words: [
      { text: '当', jyutping: 'dong3', mean: '当作' },
      { text: '道歉', jyutping: 'dou6 sin3', mean: '道歉' }
    ]
  },
  {
    id: 'L299',
    scene: '感谢道歉',
    cantonese: '下次注意，保证唔会再犯。',
    jyutping: 'haa6 ci3 zyu3 ji3, bou2 zing3 m4 wui6 zoi3 faan6.',
    mandarin: '下次注意，保证不会再犯。',
    words: [
      { text: '保证', jyutping: 'bou2 zing3', mean: '保证' },
      { text: '注意', jyutping: 'zyu3 ji3', mean: '注意' }
    ]
  },
  {
    id: 'L300',
    scene: '感谢道歉',
    cantonese: '多谢提点，我知错啦。',
    jyutping: 'do1 ze6 tai4 dim2, ngo5 zi1 co3 laa1.',
    mandarin: '谢谢提醒，我知道错了。',
    words: [
      { text: '提点', jyutping: 'tai4 dim2', mean: '提点' },
      { text: '知错', jyutping: 'zi1 co3', mean: '知错' }
    ]
  },
  {
    id: 'L301',
    scene: '感谢道歉',
    cantonese: '记你一功，好嘢！',
    jyutping: 'gei3 nei5 jat1 gung1, hou2 je5!',
    mandarin: '记你一功，好样的！',
    words: [
      { text: '一功', jyutping: 'jat1 gung1', mean: '一功' },
      { text: '好嘢', jyutping: 'hou2 je5', mean: '好样的' }
    ]
  },
  {
    id: 'L302',
    scene: '感谢道歉',
    cantonese: '唔该借借，借个火。',
    jyutping: 'm4 goi1 ze3 ze3, ze3 go3 fo2.',
    mandarin: '麻烦借借，借个火。',
    words: [
      { text: '借火', jyutping: 'ze3 fo2', mean: '借火' }
    ]
  },
  {
    id: 'L303',
    scene: '节日祝贺',
    cantonese: '祝你生日快乐！',
    jyutping: 'zuk1 nei5 sang1 jat6 faai3 lok6!',
    mandarin: '祝你生日快乐！',
    words: [
      { text: '生日', jyutping: 'sang1 jat6', mean: '生日' },
      { text: '快乐', jyutping: 'faai3 lok6', mean: '快乐' }
    ]
  },
  {
    id: 'L304',
    scene: '节日祝贺',
    cantonese: '新年快乐，恭喜发财！',
    jyutping: 'san1 nin4 faai3 lok6, gung1 hei2 faat3 coi4!',
    mandarin: '新年快乐，恭喜发财！',
    words: [
      { text: '恭喜发财', jyutping: 'gung1 hei2 faat3 coi4', mean: '恭喜发财' }
    ]
  },
  {
    id: 'L305',
    scene: '节日祝贺',
    cantonese: '圣诞快乐，圣诞老人嚟啦。',
    jyutping: 'sing3 daan6 faai3 lok6, sing3 daan6 lou5 jan4 lai4 laa1.',
    mandarin: '圣诞快乐，圣诞老人来了。',
    words: [
      { text: '圣诞', jyutping: 'sing3 daan6', mean: '圣诞' }
    ]
  },
  {
    id: 'L306',
    scene: '节日祝贺',
    cantonese: '中秋快乐，食月饼啦。',
    jyutping: 'zung1 cau1 faai3 lok6, sik6 jyut6 beng2 laa1.',
    mandarin: '中秋快乐，吃月饼吧。',
    words: [
      { text: '月饼', jyutping: 'jyut6 beng2', mean: '月饼' }
    ]
  },
  {
    id: 'L307',
    scene: '节日祝贺',
    cantonese: '端午食粽，龙舟竞赛。',
    jyutping: 'dyun5 zou2 sik6 zung3, lung4 zau4 zing3 soi3.',
    mandarin: '端午吃粽子，看龙舟赛。',
    words: [
      { text: '粽子', jyutping: 'zung3', mean: '粽子' },
      { text: '龙舟', jyutping: 'lung4 zau4', mean: '龙舟' }
    ]
  },
  {
    id: 'L308',
    scene: '节日祝贺',
    cantonese: '祝你生意兴隆！',
    jyutping: 'zuk1 nei5 sang1 ji3 hing1 lung4!',
    mandarin: '祝你生意兴隆！',
    words: [
      { text: '生意', jyutping: 'sang1 ji3', mean: '生意' },
      { text: '兴隆', jyutping: 'hing1 lung4', mean: '兴隆' }
    ]
  },
  {
    id: 'L309',
    scene: '节日祝贺',
    cantonese: '新婚快乐，白头到老。',
    jyutping: 'san1 fan1 faai3 lok6, baak6 tau4 dou3 lou5.',
    mandarin: '新婚快乐，白头到老。',
    words: [
      { text: '新婚', jyutping: 'san1 fan1', mean: '新婚' }
    ]
  },
  {
    id: 'L310',
    scene: '节日祝贺',
    cantonese: '升职加薪，前程似锦！',
    jyutping: 'sing1 zik6 gaa1 san1, cin4 cing4 ci5 gam2!',
    mandarin: '升职加薪，前程似锦！',
    words: [
      { text: '前程', jyutping: 'cin4 cing4', mean: '前程' }
    ]
  },
  {
    id: 'L311',
    scene: '节日祝贺',
    cantonese: '出入平安，身体健康。',
    jyutping: 'ceot1 jap6 ping4 on1, san1 tai2 gin6 hong1.',
    mandarin: '出入平安，身体健康。',
    words: [
      { text: '平安', jyutping: 'ping4 on1', mean: '平安' },
      { text: '健康', jyutping: 'gin6 hong1', mean: '健康' }
    ]
  },
  {
    id: 'L312',
    scene: '节日祝贺',
    cantonese: '情人节快乐！送你玫瑰花。',
    jyutping: 'cing3 jin4 zit3 faai3 lok6! sung3 nei5 wui4 gwai3 faa1.',
    mandarin: '情人节快乐！送你玫瑰花。',
    words: [
      { text: '情人节', jyutping: 'cing3 jin4 zit3', mean: '情人节' },
      { text: '玫瑰', jyutping: 'wui4 gwai3', mean: '玫瑰' }
    ]
  },
  {
    id: 'L313',
    scene: '节日祝贺',
    cantonese: '恭喜你毕业！',
    jyutping: 'gung1 hei2 nei5 bat6 jip6!',
    mandarin: '恭喜你毕业！',
    words: [
      { text: '毕业', jyutping: 'bat6 jip6', mean: '毕业' }
    ]
  },
  {
    id: 'L314',
    scene: '节日祝贺',
    cantonese: '母亲节快乐，妈妈辛苦啦。',
    jyutping: 'mou5 can1 zit3 faai3 lok6, maa4 maa4 san1 fu2 laa1.',
    mandarin: '母亲节快乐，妈妈辛苦了。',
    words: [
      { text: '母亲节', jyutping: 'mou5 can1 zit3', mean: '母亲节' },
      { text: '辛苦', jyutping: 'san1 fu2', mean: '辛苦' }
    ]
  },
  {
    id: 'L315',
    scene: '节日祝贺',
    cantonese: '父亲节快乐，老豆万岁。',
    jyutping: 'fu6 can1 zit3 faai3 lok6, lou5 dau6 maan6 sei3.',
    mandarin: '父亲节快乐，爸爸万岁。',
    words: [
      { text: '父亲节', jyutping: 'fu6 can1 zit3', mean: '父亲节' },
      { text: '万岁', jyutping: 'maan6 sei3', mean: '万岁' }
    ]
  },
  {
    id: 'L316',
    scene: '节日祝贺',
    cantonese: '新年新气象，万事如意。',
    jyutping: 'san1 nin4 san1 hei3 zoeng6, maan6 si6 jyu4 ji3.',
    mandarin: '新年新气象，万事如意。',
    words: [
      { text: '气象', jyutping: 'hei3 zoeng6', mean: '气象' },
      { text: '如意', jyutping: 'jyu4 ji3', mean: '如意' }
    ]
  },
  {
    id: 'L317',
    scene: '节日祝贺',
    cantonese: '元宵食汤圆，团团圆圆。',
    jyutping: 'jyun4 siu1 sik6 tong1 jyun4, tyun4 tyun4 jyun4 jyun4.',
    mandarin: '元宵吃汤圆，团团圆圆。',
    words: [
      { text: '元宵', jyutping: 'jyun4 siu1', mean: '元宵' },
      { text: '汤圆', jyutping: 'tong1 jyun4', mean: '汤圆' }
    ]
  },
  {
    id: 'L318',
    scene: '节日祝贺',
    cantonese: '重阳登高，饮菊花酒。',
    jyutping: 'cung4 joeng4 dang1 gou1, jam2 guk1 faa1 zau2.',
    mandarin: '重阳登高，喝菊花酒。',
    words: [
      { text: '重阳', jyutping: 'cung4 joeng4', mean: '重阳' },
      { text: '登高', jyutping: 'dang1 gou1', mean: '登高' }
    ]
  },
  {
    id: 'L319',
    scene: '节日祝贺',
    cantonese: '国庆假期去边度玩？',
    jyutping: 'gwok3 ging3 gaa3 kei4 heoi3 bin1 dou6 waan2?',
    mandarin: '国庆假期去哪玩？',
    words: [
      { text: '国庆', jyutping: 'gwok3 ging3', mean: '国庆' },
      { text: '假期', jyutping: 'gaa3 kei4', mean: '假期' }
    ]
  },
  {
    id: 'L320',
    scene: '节日祝贺',
    cantonese: '除夕团圆饭好丰盛。',
    jyutping: 'ceoi4 zi6 tyun4 jyun4 faan6 hou2 fung1 sing6.',
    mandarin: '除夕团圆饭很丰盛。',
    words: [
      { text: '除夕', jyutping: 'ceoi4 zi6', mean: '除夕' },
      { text: '丰盛', jyutping: 'fung1 sing6', mean: '丰盛' }
    ]
  },
  {
    id: 'L321',
    scene: '节日祝贺',
    cantonese: '祝你龙马精神！',
    jyutping: 'zuk1 nei5 lung4 maa5 zing1 san4!',
    mandarin: '祝你精神饱满！',
    words: [
      { text: '龙马精神', jyutping: 'lung4 maa5 zing1 san4', mean: '精神饱满' }
    ]
  },
  {
    id: 'L322',
    scene: '节日祝贺',
    cantonese: '一帆风顺，心想事成。',
    jyutping: 'jat1 faan4 fung1 seon6, sam1 soeng2 si6 sing4.',
    mandarin: '一帆风顺，心想事成。',
    words: [
      { text: '一帆风顺', jyutping: 'jat1 faan4 fung1 seon6', mean: '一帆风顺' }
    ]
  },
  {
    id: 'L323',
    scene: '闲聊杂谈',
    cantonese: '讲真，呢套戏好好睇。',
    jyutping: 'gong2 zan1, nei1 tou3 hei3 hou2 hou2 tai2.',
    mandarin: '说真的，这部电影很好看。',
    words: [
      { text: '讲真', jyutping: 'gong2 zan1', mean: '说真的' },
      { text: '套戏', jyutping: 'tou3 hei3', mean: '电影' }
    ]
  },
  {
    id: 'L324',
    scene: '闲聊杂谈',
    cantonese: '哗，你咁犀利嘅！',
    jyutping: 'waa4, nei5 gam3 sai1 lei6 ge3!',
    mandarin: '哇，你这么厉害的！',
    words: [
      { text: '哗', jyutping: 'waa4', mean: '哇' },
      { text: '犀利', jyutping: 'sai1 lei6', mean: '厉害' }
    ]
  },
  {
    id: 'L325',
    scene: '闲聊杂谈',
    cantonese: '唔系呀，你讲笑啦。',
    jyutping: 'm4 hai6 aa3, nei5 gong2 siu3 laa1.',
    mandarin: '不会吧，你开玩笑吧。',
    words: [
      { text: '讲笑', jyutping: 'gong2 siu3', mean: '开玩笑' }
    ]
  },
  {
    id: 'L326',
    scene: '闲聊杂谈',
    cantonese: '好啦好啦，我知错啦。',
    jyutping: 'hou2 laa1 hou2 laa1, ngo5 zi1 co3 laa1.',
    mandarin: '好啦好啦，我知道错了。',
    words: [
      { text: '好啦', jyutping: 'hou2 laa1', mean: '好啦' },
      { text: '知错', jyutping: 'zi1 co3', mean: '知错' }
    ]
  },
  {
    id: 'L327',
    scene: '闲聊杂谈',
    cantonese: '随便你啦，我无所谓。',
    jyutping: 'ceoi4 bin6 nei5 laa1, ngo5 mou5 so2 wai6.',
    mandarin: '随便你吧，我无所谓。',
    words: [
      { text: '随便', jyutping: 'ceoi4 bin6', mean: '随便' },
      { text: '无所谓', jyutping: 'mou5 so2 wai6', mean: '无所谓' }
    ]
  },
  {
    id: 'L328',
    scene: '闲聊杂谈',
    cantonese: '呢个主意好正！',
    jyutping: 'nei1 go3 zyu2 ji3 hou2 zeng3!',
    mandarin: '这个主意很棒！',
    words: [
      { text: '主意', jyutping: 'zyu2 ji3', mean: '主意' },
      { text: '正', jyutping: 'zeng3', mean: '很棒' }
    ]
  },
  {
    id: 'L329',
    scene: '闲聊杂谈',
    cantonese: '我谂谂先，唔回答你。',
    jyutping: 'ngo5 nam2 nam2 sin1, m4 faan1 daap3 nei5.',
    mandarin: '我想想先，不回答你。',
    words: [
      { text: '谂', jyutping: 'nam2', mean: '想' },
      { text: '回答', jyutping: 'faan1 daap3', mean: '回答' }
    ]
  },
  {
    id: 'L330',
    scene: '闲聊杂谈',
    cantonese: '呢啲嘢你识条铁咩。',
    jyutping: 'nei1 di1 je5 nei5 sik6 tiu4 tit3 me1.',
    mandarin: '这些东西你懂什么。',
    words: [
      { text: '识条铁', jyutping: 'sik6 tiu4 tit3', mean: '懂什么' }
    ]
  },
  {
    id: 'L331',
    scene: '闲聊杂谈',
    cantonese: '搭错线喇，你讲边度呀？',
    jyutping: 'daap3 co3 sin3 laa3, nei5 gong2 bin1 dou6 aa3?',
    mandarin: '理解错了，你说哪里呀？',
    words: [
      { text: '搭错线', jyutping: 'daap3 co3 sin3', mean: '理解错' },
      { text: '边度', jyutping: 'bin1 dou6', mean: '哪里' }
    ]
  },
  {
    id: 'L332',
    scene: '闲聊杂谈',
    cantonese: '唔怕生性，最怕无味。',
    jyutping: 'm4 paa3 sang1 sing3, zeoi3 paa3 mou4 mei6.',
    mandarin: '不怕没天赋，就怕无趣。',
    words: [
      { text: '生性', jyutping: 'sang1 sing3', mean: '聪明' }
    ]
  },
  {
    id: 'L333',
    scene: '闲聊杂谈',
    cantonese: '讲咗咁多次，你仲唔明。',
    jyutping: 'gong2 zo2 gam3 do1 ci3, nei5 zung6 m4 ming4.',
    mandarin: '讲了这么多次，你还不明白。',
    words: [
      { text: '明白', jyutping: 'ming4 baak6', mean: '明白' }
    ]
  },
  {
    id: 'L334',
    scene: '闲聊杂谈',
    cantonese: '听日有冇空呀？',
    jyutping: 'ting1 jat6 jau5 mou5 hung1 aa3?',
    mandarin: '明天有空吗？',
    words: [
      { text: '听日', jyutping: 'ting1 jat6', mean: '明天' },
      { text: '空', jyutping: 'hung1', mean: '空闲' }
    ]
  },
  {
    id: 'L335',
    scene: '闲聊杂谈',
    cantonese: '今日真系好运气。',
    jyutping: 'gam1 jat6 zan1 hai6 hou2 wan6 hei3.',
    mandarin: '今天真是好运气。',
    words: [
      { text: '运气', jyutping: 'wan6 hei3', mean: '运气' }
    ]
  },
  {
    id: 'L336',
    scene: '闲聊杂谈',
    cantonese: '呢件事好诡异。',
    jyutping: 'nei1 gin6 si6 hou2 gwai2 jau6.',
    mandarin: '这件事很诡异。',
    words: [
      { text: '诡异', jyutping: 'gwai2 jau6', mean: '诡异' },
      { text: '件事', jyutping: 'gin6 si6', mean: '这件事' }
    ]
  },
  {
    id: 'L337',
    scene: '闲聊杂谈',
    cantonese: '话晒系老友，帮一帮啦。',
    jyutping: 'waa6 saai3 hai6 lou5 jau5, bong1 jat1 bong1 laa1.',
    mandarin: '毕竟是老朋友，帮一帮吧。',
    words: [
      { text: '话晒', jyutping: 'waa6 saai3', mean: '毕竟' },
      { text: '老友', jyutping: 'lou5 jau5', mean: '老朋友' }
    ]
  },
  {
    id: 'L338',
    scene: '闲聊杂谈',
    cantonese: '你话呢，边个有道理？',
    jyutping: 'nei5 waa6 ni1, bin1 go3 jau5 dou6 lei5?',
    mandarin: '你说呢，谁有道理？',
    words: [
      { text: '道理', jyutping: 'dou6 lei5', mean: '道理' },
      { text: '边个', jyutping: 'bin1 go3', mean: '谁' }
    ]
  },
  {
    id: 'L339',
    scene: '闲聊杂谈',
    cantonese: '讲古都唔使本。',
    jyutping: 'gong2 gu2 dou1 m4 sai2 bun2.',
    mandarin: '讲故事都不用打草稿。',
    words: [
      { text: '讲古', jyutping: 'gong2 gu2', mean: '讲故事' },
      { text: '本', jyutping: 'bun2', mean: '草稿' }
    ]
  },
  {
    id: 'L340',
    scene: '闲聊杂谈',
    cantonese: '真系闻所未闻。',
    jyutping: 'zan1 hai6 man4 so2 mei6 man4.',
    mandarin: '真是闻所未闻。',
    words: [
      { text: '闻所未闻', jyutping: 'man4 so2 mei6 man4', mean: '闻所未闻' }
    ]
  },
  {
    id: 'L341',
    scene: '闲聊杂谈',
    cantonese: '唔使问阿贵，一定系佢。',
    jyutping: 'm4 sai2 man6 aa3 gwai3, jat1 ding6 hai6 keoi2.',
    mandarin: '不用问也知道，一定是他。',
    words: [
      { text: '唔使问阿贵', jyutping: 'm4 sai2 man6 aa3 gwai3', mean: '不用问就知道' }
    ]
  },
  {
    id: 'L342',
    scene: '闲聊杂谈',
    cantonese: '呢排做乜去咗边呀？',
    jyutping: 'nei1 paai4 zou6 mat1 heoi3 zo2 bin1 aa3?',
    mandarin: '最近做什么去了呀？',
    words: [
      { text: '呢排', jyutping: 'nei1 paai4', mean: '最近' },
      { text: '乜', jyutping: 'mat1', mean: '什么' }
    ]
  },
  {
    id: 'L343',
    scene: '闲聊杂谈',
    cantonese: '食咗饭未呀？倾下偈。',
    jyutping: 'sik6 zo2 faan6 mei6 aa3? king1 haa5 kai2.',
    mandarin: '吃饭了没？聊聊天。',
    words: [
      { text: '倾偈', jyutping: 'king1 kai2', mean: '聊天' }
    ]
  },
  {
    id: 'L344',
    scene: '闲聊杂谈',
    cantonese: '够皮啦，唔好再玩。',
    jyutping: 'gau3 pei4 laa1, m4 hou2 zoi3 waan2.',
    mandarin: '适可而止，别再玩了。',
    words: [
      { text: '够皮', jyutping: 'gau3 pei4', mean: '够了' },
      { text: '玩', jyutping: 'waan2', mean: '玩' }
    ]
  },
  {
    id: 'L345',
    scene: '闲聊杂谈',
    cantonese: '白撞呀你，入咗嚟先敲门。',
    jyutping: 'baak6 zong3 aa3 nei5, jap6 zo2 lai4 sin1 kaam3 mun4.',
    mandarin: '你擅闯呀，进来了才敲门。',
    words: [
      { text: '白撞', jyutping: 'baak6 zong3', mean: '擅自闯入' },
      { text: '敲门', jyutping: 'kaam3 mun4', mean: '敲门' }
    ]
  },
  {
    id: 'L346',
    scene: '闲聊杂谈',
    cantonese: '唔啱数，下次再说。',
    jyutping: 'm4 ngaam1 sou3, haa6 ci3 zoi3 gong2.',
    mandarin: '不划算，下次再说。',
    words: [
      { text: '啱数', jyutping: 'ngaam1 sou3', mean: '划算' },
      { text: '再说', jyutping: 'zoi3 gong2', mean: '再说' }
    ]
  },
  {
    id: 'L347',
    scene: '闲聊杂谈',
    cantonese: '睇吓点样先至好。',
    jyutping: 'tai2 haam5 dim2 joeng2 sin1 zi3 hou2.',
    mandarin: '看看怎样才好。',
    words: [
      { text: '点样', jyutping: 'dim2 joeng2', mean: '怎么样' }
    ]
  },
  {
    id: 'L348',
    scene: '闲聊杂谈',
    cantonese: '讲起都好笑。',
    jyutping: 'gong2 hei2 dou1 hou2 siu3.',
    mandarin: '说起来都好笑。',
    words: [
      { text: '好笑', jyutping: 'hou2 siu3', mean: '好笑' }
    ]
  },
  {
    id: 'L349',
    scene: '闲聊杂谈',
    cantonese: '唔好咁认真啦，玩下咋。',
    jyutping: 'm4 hou2 gam3 jing6 zam1 laa1, waan2 haa5 zaa3.',
    mandarin: '别这么认真啦，玩玩而已。',
    words: [
      { text: '认真', jyutping: 'jing6 zam1', mean: '认真' },
      { text: '咋', jyutping: 'zaa3', mean: '而已' }
    ]
  },
  {
    id: 'L350',
    scene: '闲聊杂谈',
    cantonese: '话唔定听日会落雨。',
    jyutping: 'waa6 m4 ding6 ting1 jat6 wui6 lok6 jyu5.',
    mandarin: '说不定明天会下雨。',
    words: [
      { text: '话唔定', jyutping: 'waa6 m4 ding6', mean: '说不定' },
      { text: '落雨', jyutping: 'lok6 jyu5', mean: '下雨' }
    ]
  },
  {
    id: 'L351',
    scene: '闲聊杂谈',
    cantonese: '你话系咪先？',
    jyutping: 'nei5 waa6 hai6 mai6 sin1?',
    mandarin: '你说是吧？',
    words: [
      { text: '系咪', jyutping: 'hai6 mai6', mean: '是不是' }
    ]
  },
  {
    id: 'L352',
    scene: '闲聊杂谈',
    cantonese: '呢啲嘢信不信由你。',
    jyutping: 'nei1 di1 je5 seon3 bat1 seon3 jau4 nei5.',
    mandarin: '这些事信不信由你。',
    words: [
      { text: '信不信', jyutping: 'seon3 bat1 seon3', mean: '信不信' }
    ]
  },
  {
    id: 'L353',
    scene: '闲聊杂谈',
    cantonese: '行啦行啦，唔好嘈啦。',
    jyutping: 'haang4 laa1 haang4 laa1, m4 hou2 cou4 laa1.',
    mandarin: '走吧走吧，别吵了。',
    words: [
      { text: '嘈', jyutping: 'cou4', mean: '吵闹' }
    ]
  },
  {
    id: 'L354',
    scene: '闲聊杂谈',
    cantonese: '呢个秘密千祈唔好讲出去。',
    jyutping: 'nei1 go3 bei3 mat6 cin1 kei4 m4 hou2 gong2 ceot1 heoi3.',
    mandarin: '这个秘密千万别讲出去。',
    words: [
      { text: '千祈', jyutping: 'cin1 kei4', mean: '千万' },
      { text: '秘密', jyutping: 'bei3 mat6', mean: '秘密' }
    ]
  },
  {
    id: 'L355',
    scene: '闲聊杂谈',
    cantonese: '好难话俾你听，要自己体会。',
    jyutping: 'hou2 naan4 waa6 bei2 nei5 teng1, jiu3 zi6 gei2 tai2 wui2.',
    mandarin: '很难讲给你听，要自己体会。',
    words: [
      { text: '体会', jyutping: 'tai2 wui2', mean: '体会' }
    ]
  },
  {
    id: 'L356',
    scene: '闲聊杂谈',
    cantonese: '得啦得啦，行啦。',
    jyutping: 'dak1 laa1 dak1 laa1, haang4 laa1.',
    mandarin: '行啦行啦，走吧。',
    words: [
      { text: '得啦', jyutping: 'dak1 laa1', mean: '行啦' }
    ]
  },
  {
    id: 'L357',
    scene: '闲聊杂谈',
    cantonese: '今日倾得好开心。',
    jyutping: 'gam1 jat6 king1 dak1 hou2 hoi1 sam1.',
    mandarin: '今天聊得很开心。',
    words: [
      { text: '倾', jyutping: 'king1', mean: '聊' },
      { text: '开心', jyutping: 'hoi1 sam1', mean: '开心' }
    ]
  },
  {
    id: 'L358',
    scene: '闲聊杂谈',
    cantonese: '下次再倾啦，我要走喇。',
    jyutping: 'haa6 ci3 zoi3 king1 laa1, ngo5 jiu3 zau2 laa3.',
    mandarin: '下次再聊吧，我要走了。',
    words: [
      { text: '走', jyutping: 'zau2', mean: '走' },
      { text: '下次', jyutping: 'haa6 ci3', mean: '下次' }
    ]
  },
  {
    id: 'L359',
    scene: '闲聊杂谈',
    cantonese: '慢慢谂，唔使急。',
    jyutping: 'maan6 maan6 nam2, m4 sai2 gap1.',
    mandarin: '慢慢想，不用急。',
    words: [
      { text: '谂', jyutping: 'nam2', mean: '想' },
      { text: '急', jyutping: 'gap1', mean: '急' }
    ]
  },
  {
    id: 'L360',
    scene: '闲聊杂谈',
    cantonese: '呢排天气几好喎。',
    jyutping: 'nei1 paai4 tin1 hei3 gei2 hou2 wo3.',
    mandarin: '最近天气挺好呢。',
    words: [
      { text: '天气', jyutping: 'tin1 hei3', mean: '天气' },
      { text: '喎', jyutping: 'wo3', mean: '语气词' }
    ]
  },
  {
    id: 'L361',
    scene: '闲聊杂谈',
    cantonese: '你嚟咗香港几耐啦？',
    jyutping: 'nei5 lai4 zo2 hoeng1 gong2 gei2 noi6 laa1?',
    mandarin: '你来香港多久了？',
    words: [
      { text: '香港', jyutping: 'hoeng1 gong2', mean: '香港' },
      { text: '几耐', jyutping: 'gei2 noi6', mean: '多久' }
    ]
  },
  {
    id: 'L362',
    scene: '闲聊杂谈',
    cantonese: '粤语讲得几好啦，继续。',
    jyutping: 'jyut6 jyu5 gong2 dak1 gei2 hou2 laa1, gai3 zuk6.',
    mandarin: '粤语说得挺好，继续加油。',
    words: [
      { text: '继续', jyutping: 'gai3 zuk6', mean: '继续' },
      { text: '粤语', jyutping: 'jyut6 jyu5', mean: '粤语' }
    ]
  },
  {
    id: 'L363',
    scene: '闲聊杂谈',
    cantonese: '识讲粤语，落街买嘢方便。',
    jyutping: 'sik6 gong2 jyut6 jyu5, lok6 gaai1 maai5 je5 fong1 bin6.',
    mandarin: '会说粤语，上街买东西方便。',
    words: [
      { text: '方便', jyutping: 'fong1 bin6', mean: '方便' },
      { text: '买嘢', jyutping: 'maai5 je5', mean: '买东西' }
    ]
  },
  {
    id: 'L364',
    scene: '闲聊杂谈',
    cantonese: '呢度人好好，好有礼貌。',
    jyutping: 'nei6 dou6 jan4 hou2 hou2, hou2 jau5 lai5 maau6.',
    mandarin: '这里的人很好，很有礼貌。',
    words: [
      { text: '礼貌', jyutping: 'lai5 maau6', mean: '礼貌' }
    ]
  },
  {
    id: 'L365',
    scene: '闲聊杂谈',
    cantonese: '欢迎你嚟玩，我哋接待你。',
    jyutping: 'fun1 jing4 nei5 lai4 waan2, ngo5 dei6 zip3 doi6 nei5.',
    mandarin: '欢迎你来玩，我们接待你。',
    words: [
      { text: '接待', jyutping: 'zip3 doi6', mean: '接待' }
    ]
  },
  {
    id: 'L366',
    scene: '闲聊杂谈',
    cantonese: '难得一见，要影张相留念。',
    jyutping: 'naan4 dak1 jat1 gin3, jiu3 jing2 zoeng1 soeng2 lau4 nim4.',
    mandarin: '难得一见，要拍照留念。',
    words: [
      { text: '留念', jyutping: 'lau4 nim4', mean: '留念' },
      { text: '难得', jyutping: 'naan4 dak1', mean: '难得' }
    ]
  },
  {
    id: 'L367',
    scene: '闲聊杂谈',
    cantonese: '今日好攰，早啲唞啦。',
    jyutping: 'gam1 jat6 hou2 ngui6, zou2 di1 tau2 laa1.',
    mandarin: '今天很累，早点休息。',
    words: [
      { text: '休息', jyutping: 'jau1 sik1', mean: '休息' },
      { text: '攰', jyutping: 'ngui6', mean: '累' }
    ]
  },
  {
    id: 'L368',
    scene: '闲聊杂谈',
    cantonese: '明日复明日，今日先最紧要。',
    jyutping: 'ming4 jat6 fuk6 ming4 jat6, gam1 jat6 sin1 zeoi3 gan2 jiu3.',
    mandarin: '明日复明日，今天才最重要。',
    words: [
      { text: '紧要', jyutping: 'gan2 jiu3', mean: '重要' }
    ]
  },
  {
    id: 'L369',
    scene: '闲聊杂谈',
    cantonese: '学粤语唔难，要敢讲。',
    jyutping: 'hok6 jyut6 jyu5 m4 naan4, jiu3 gam2 gong2.',
    mandarin: '学粤语不难，要敢说。',
    words: [
      { text: '敢讲', jyutping: 'gam2 gong2', mean: '敢说' }
    ]
  }
]

// 俚语素材
const slangList = [
  {
    id: 'S01',
    term: '搞掂',
    jyutping: 'gaau2 dim6',
    mean: '把事情办妥、完成',
    example: '呢单嘢我搞掂咗啦。',
    exampleJyutping: 'ni1 daan1 je5 ngo5 gaau2 dim6 zo2 laa1.',
    tag: '常用'
  },
  {
    id: 'S02',
    term: '放飞机',
    jyutping: 'fong3 fei1 gei1',
    mean: '失约、爽约',
    example: '佢又放我飞机，真系唔好意思。',
    exampleJyutping: 'keoi5 jau6 fong3 ngo5 fei1 gei1, zan1 hai6 m4 hou2 ji3 si1.',
    tag: '生动'
  },
  {
    id: 'S03',
    term: '扮嘢',
    jyutping: 'baan6 je5',
    mean: '装模作样、摆架子',
    example: '唔好扮嘢啦，我识穿你啦。',
    exampleJyutping: 'm4 hou2 baan6 je5 laa1, ngo5 sik1 cyun1 nei5 laa1.',
    tag: '生动'
  },
  {
    id: 'S04',
    term: '埋单',
    jyutping: 'maai4 daan1',
    mean: '结账',
    example: '唔该埋单，几多钱？',
    exampleJyutping: 'm4 goi1 maai4 daan1, gei2 do1 cin2?',
    tag: '生活'
  },
  {
    id: 'S05',
    term: '揸车',
    jyutping: 'zaa1 ce1',
    mean: '开车',
    example: '我今日揸车去公司。',
    exampleJyutping: 'ngo5 gam1 jat6 zaa1 ce1 heoi3 gung1 si1.',
    tag: '生活'
  },
  {
    id: 'S06',
    term: '爆棚',
    jyutping: 'baau3 paang4',
    mean: '满座、非常热闹',
    example: '呢间餐厅今晚爆棚呀。',
    exampleJyutping: 'ni1 gaam1 caan1 teng1 gam1 maan5 baau3 paang4 aa3.',
    tag: '生动'
  },
  {
    id: 'S07',
    term: '缩水',
    jyutping: 'suk1 seoi2',
    mean: '缩水、分量变少',
    example: '呢袋薯片缩水咗，分量少咗好多。',
    exampleJyutping: 'ni1 doi6 syu4 pin3 suk1 seoi2 zo2, fan6 long6 siu2 zo2 hou2 do1.',
    tag: '生活'
  },
  {
    id: 'S08',
    term: '食住上',
    jyutping: 'sik6 zyu6 soeng5',
    mean: '顺势而为、借势而上',
    example: '股市升，佢食住上赚咗好多。',
    exampleJyutping: 'gu2 si6 soeng1, keoi5 sik6 zyu6 soeng5 zaan6 zo2 hou2 do1.',
    tag: '进阶'
  },
  {
    id: 'S09',
    term: '冇咖喱',
    jyutping: 'mou5 gaa1 lei6',
    mean: '没那么容易、没门（谐音梗）',
    example: '想我帮你？冇咖喱！',
    exampleJyutping: 'soeng2 ngo5 bong1 nei5? mou5 gaa1 lei6!',
    tag: '趣味'
  },
  {
    id: 'S10',
    term: '碎料',
    jyutping: 'seoi3 liu6',
    mean: '小角色、不起眼的人',
    example: '佢喺公司只系个碎料。',
    exampleJyutping: 'keoi5 hai2 gung1 si1 zi2 hai6 go3 seoi3 liu6.',
    tag: '进阶'
  },
  {
    id: 'S11',
    term: '执死鸡',
    jyutping: 'zap1 sei2 gai1',
    mean: '捡到便宜、意外收获',
    example: '今日执死鸡，买到最后一件平货。',
    exampleJyutping: 'gam1 jat6 zap1 sei2 gai1, maai5 dou3 zeoi3 jat1 gin6 peng4 fo3.',
    tag: '日常'
  },
  {
    id: 'S12',
    term: '发烂渣',
    jyutping: 'faat3 laan6 zaa2',
    mean: '撒泼、耍赖',
    example: '唔好同我发烂渣，有嘢慢慢讲。',
    exampleJyutping: 'm4 hou2 tung4 ngo5 faat3 laan6 zaa2, jau5 je5 maan6 maan6 gong2.',
    tag: '情绪'
  },
  {
    id: 'S13',
    term: '湿湿碎',
    jyutping: 'sap1 sap1 seoi3',
    mean: '小意思、小事一桩',
    example: '呢啲嘢湿湿碎啦，唔使多谢。',
    exampleJyutping: 'nei1 di1 je5 sap1 sap1 seoi3 laa1, m4 sai2 do1 ze6.',
    tag: '谦逊'
  },
  {
    id: 'S14',
    term: '执生',
    jyutping: 'zap1 sang1',
    mean: '随机应变、看着办',
    example: '冇剧本，你自己执生啦。',
    exampleJyutping: 'mou5 ging3 bun2, nei5 zi6 gei2 zap1 sang1 laa1.',
    tag: '应变'
  },
  {
    id: 'S15',
    term: '度桥',
    jyutping: 'dok6 kiu4',
    mean: '想点子、出主意',
    example: '今晚一齐度桥，谂个新方案。',
    exampleJyutping: 'gam1 man5 jat1 cai4 dok6 kiu4, nam2 go3 san1 fong1 on3.',
    tag: '创意'
  },
  {
    id: 'S16',
    term: '玩嘢',
    jyutping: 'waan2 je5',
    mean: '耍花招、搞鬼',
    example: '你咪玩嘢啦，正经啲。',
    exampleJyutping: 'nei5 mai5 waan2 je5 laa1, zing3 ging6 di1.',
    tag: '贬义'
  },
  {
    id: 'S17',
    term: '焗住',
    jyutping: 'guk6 zyu6',
    mean: '被迫、无奈地',
    example: '焗住接受呢个条件，冇得拣。',
    exampleJyutping: 'guk6 zyu6 zip3 sau6 nei1 go3 tiu4 gin6, mou5 dak1 gaan2.',
    tag: '处境'
  },
  {
    id: 'S18',
    term: '心水',
    jyutping: 'sam1 seoi2',
    mean: '心意、心头好',
    example: '呢个提议啱我心水。',
    exampleJyutping: 'nei1 go3 tai4 ji5 ngaam1 ngo5 sam1 seoi2.',
    tag: '喜好'
  },
  {
    id: 'S19',
    term: '牙烟',
    jyutping: 'ngaa4 jin1',
    mean: '危险、悬乎',
    example: '呢度好牙烟，行开啲。',
    exampleJyutping: 'nei6 dou6 hou2 ngaa4 jin1, haang4 hoi1 di1.',
    tag: '安全'
  },
  {
    id: 'S20',
    term: '巴闭',
    jyutping: 'baa1 bai3',
    mean: '嚣张、了不起',
    example: '有乜嘢咁巴闭，咪嘈啦。',
    exampleJyutping: 'jau5 mat1 je5 gam3 baa1 bai3, mai5 cou4 laa1.',
    tag: '贬义'
  },
  {
    id: 'S21',
    term: '周身刀',
    jyutping: 'zau1 san1 dou1',
    mean: '多才多艺',
    example: '佢周身刀，张张利。',
    exampleJyutping: 'keoi2 zau1 san1 dou1, zoeng1 zoeng1 lei6.',
    tag: '夸赞'
  },
  {
    id: 'S22',
    term: '手信',
    jyutping: 'sau2 seon3',
    mean: '伴手礼',
    example: '去旅行记得买手信。',
    exampleJyutping: 'heoi3 leoi5 hang4 gei3 dak1 maai5 sau2 seon3.',
    tag: '日常'
  },
  {
    id: 'S23',
    term: '大头虾',
    jyutping: 'daai6 tau4 haa1',
    mean: '粗心大意、马大哈',
    example: '又摆低锁匙，你呢只大头虾！',
    exampleJyutping: 'jau6 baai3 dai1 so2 si2, nei5 nei1 zek3 daai6 tau4 haa1!',
    tag: '调侃'
  },
  {
    id: 'S24',
    term: '鬼食豆腐',
    jyutping: 'gwai2 sik6 dau6 fu6',
    mean: '哄骗人、拿话骗人',
    example: '佢净识鬼食豆腐，唔好信。',
    exampleJyutping: 'keoi2 zing6 sik6 gwai2 sik6 dau6 fu6, m4 hou2 seon3.',
    tag: '贬义'
  },
  {
    id: 'S25',
    term: '一镬泡',
    jyutping: 'jat1 wok6 pou5',
    mean: '一团糟',
    example: '搞到一镬泡，收唔到科。',
    exampleJyutping: 'gaau2 dou3 jat1 wok6 pou5, sau1 m4 dou3 fo1.',
    tag: '贬义'
  },
  {
    id: 'S26',
    term: '食塞米',
    jyutping: 'sik6 sak1 mai5',
    mean: '白吃白拿不干活',
    example: '请佢返嚟食塞米嘅？',
    exampleJyutping: 'ceng2 keoi2 faan1 lai4 sik6 sak1 mai5 ge3?',
    tag: '贬义'
  },
  {
    id: 'S27',
    term: '炒鱿鱼',
    jyutping: 'caau2 jau4 jyu4',
    mean: '被解雇',
    example: '听讲佢昨日俾人炒鱿鱼。',
    exampleJyutping: 'ting1 gong3 keoi2 zok6 jat6 bei2 jan4 caau2 jau4 jyu4.',
    tag: '职场'
  },
  {
    id: 'S28',
    term: '顶烂市',
    jyutping: 'deng2 laan6 si5',
    mean: '冒充充数、滥竽充数',
    example: '佢就系顶烂市嗰个。',
    exampleJyutping: 'keoi2 zau6 hai6 deng2 laan6 si5 go2 go3.',
    tag: '贬义'
  },
  {
    id: 'S29',
    term: '擸揸拿',
    jyutping: 'laap6 zaa2 naap4',
    mean: '杂乱无章',
    example: '间屋擸揸拿，执下啦。',
    exampleJyutping: 'gaan1 uk1 laap6 zaa2 naap4, zap1 haa5 laa1.',
    tag: '日常'
  },
  {
    id: 'S30',
    term: '乌龙',
    jyutping: 'wu1 lung4',
    mean: '搞错、出错',
    example: '今次又乌龙，发错文件。',
    exampleJyutping: 'gam1 ci3 jau6 wu1 lung4, faat3 co3 man6 gin2.',
    tag: '日常'
  },
  {
    id: 'S31',
    term: '茄喱啡',
    jyutping: 'ke4 le1 fe1',
    mean: '跑龙套、小角色',
    example: '佢拍戏做茄喱啡出身。',
    exampleJyutping: 'keoi2 paai3 hei3 zou6 ke4 le1 fe1 ceot1 san1.',
    tag: '影视'
  },
  {
    id: 'S32',
    term: '抽水',
    jyutping: 'cau1 seoi2',
    mean: '占便宜、揩油',
    example: '唔好成日抽水啦。',
    exampleJyutping: 'm4 hou2 seng4 jat6 cau1 seoi2 laa1.',
    tag: '贬义'
  },
  {
    id: 'S33',
    term: '生安白造',
    jyutping: 'sang1 on1 baak6 zou6',
    mean: '无中生有、胡编',
    example: '呢啲新闻生安白造。',
    exampleJyutping: 'nei1 di1 san1 man4 sang1 on1 baak6 zou6.',
    tag: '贬义'
  },
  {
    id: 'S34',
    term: '食谷种',
    jyutping: 'sik6 guk1 zung2',
    mean: '挨饿、穷到没饭吃',
    example: '嗰年艰难到就快食谷种。',
    exampleJyutping: 'go2 nin4 naan4 gin4 dou3 zau6 faai3 sik6 guk1 zung2.',
    tag: '处境'
  },
  {
    id: 'S35',
    term: '走头',
    jyutping: 'zau2 tau4',
    mean: '离开、跑路',
    example: '唔好走头，倾埋先。',
    exampleJyutping: 'm4 hou2 zau2 tau4, king1 maai4 sin1.',
    tag: '口语'
  },
  {
    id: 'S36',
    term: '话头醒尾',
    jyutping: 'waa6 tau4 seng2 mei5',
    mean: '一点就通、机灵',
    example: '呢个细路话头醒尾。',
    exampleJyutping: 'nei1 go3 sai3 lou6 waa6 tau4 seng2 mei5.',
    tag: '夸赞'
  },
  {
    id: 'S37',
    term: '反骨',
    jyutping: 'faan2 gwat1',
    mean: '忘恩负义',
    example: '你敢反骨，我打断你条腿。',
    exampleJyutping: 'nei5 gam2 faan2 gwat1, ngo5 daa2 dyun2 nei5 tiu4 teoi2.',
    tag: '狠话'
  },
  {
    id: 'S38',
    term: '搅屎棍',
    jyutping: 'gaau2 si2 gwan3',
    mean: '挑拨离间的人',
    example: '佢就系条搅屎棍。',
    exampleJyutping: 'keoi2 zau6 hai6 tiu4 gaau2 si2 gwan3.',
    tag: '贬义'
  },
  {
    id: 'S39',
    term: '死牛一边颈',
    jyutping: 'sei2 ngau4 jat1 bin1 geng2',
    mean: '固执、一条道走到黑',
    example: '佢死牛一边颈，劝唔郁。',
    exampleJyutping: 'keoi2 sei2 ngau4 jat1 bin1 geng2, hyun3 m4 yuk1.',
    tag: '性格'
  },
  {
    id: 'S40',
    term: '口爽',
    jyutping: 'hau2 song2',
    mean: '说话算数爽快',
    example: '佢做人口爽，讲得出做得到。',
    exampleJyutping: 'keoi2 zou6 jan4 hau2 song2, gong2 dak1 ceot1 zou6 dak1 dou3.',
    tag: '夸赞'
  },
  {
    id: 'S41',
    term: '论尽',
    jyutping: 'leon6 zeon6',
    mean: '笨手笨脚、不利索',
    example: '你咁论尽，咪打烂嘢。',
    exampleJyutping: 'nei5 gam3 leon6 zeon6, mai5 daa2 laan6 je5.',
    tag: '调侃'
  },
  {
    id: 'S42',
    term: '孭镬',
    jyutping: 'me1 wok6',
    mean: '背黑锅',
    example: '呢单嘢我孭镬。',
    exampleJyutping: 'ni1 daan1 je5 ngo5 me1 wok6.',
    tag: '职场'
  },
  {
    id: 'S43',
    term: '屈机',
    jyutping: 'wat1 gei1',
    mean: '欺负人、仗势压人',
    example: '你咪屈机，有本事公平斗。',
    exampleJyutping: 'nei5 mai5 wat1 gei1, jau5 bun2 si6 gung1 ping4 dau3.',
    tag: '口语'
  },
  {
    id: 'S44',
    term: '扮蟹',
    jyutping: 'baan6 haai5',
    mean: '装傻、装模作样',
    example: '唔好扮蟹啦，我知你识。',
    exampleJyutping: 'm4 hou2 baan6 haai5 laa1, ngo5 zi1 nei5 sik6.',
    tag: '调侃'
  },
  {
    id: 'S45',
    term: '食白果',
    jyutping: 'sik6 baak6 gwo2',
    mean: '白忙一场、没收获',
    example: '今次又食白果。',
    exampleJyutping: 'gam1 ci3 jau6 sik6 baak6 gwo2.',
    tag: '处境'
  },
  {
    id: 'S46',
    term: '郁手',
    jyutping: 'jau1 sau2',
    mean: '动手、出手',
    example: '咪郁手，有话好说。',
    exampleJyutping: 'mai5 jau1 sau2, jau5 waa6 hou2 syut3.',
    tag: '劝阻'
  }
]

// 港剧经典台词
const dramaQuotes = [
  {
    id: 'D01',
    show: '少林足球',
    quote: '做人如果冇梦想，同咸鱼有乜分别？',
    jyutping: 'zou6 jan4 jyu4 gwo2 mou5 moeng6 zoeng2, tung4 haam4 jyu4 jau5 mat1 fan6 bit6?',
    mandarin: '做人如果没有梦想，跟咸鱼有什么区别？'
  },
  {
    id: 'D02',
    show: '喜剧之王',
    quote: '我养你啊！',
    jyutping: 'ngo5 joeng5 nei5 aa3!',
    mandarin: '我养你啊！'
  },
  {
    id: 'D03',
    show: '无间道',
    quote: '对唔住，我系差人。',
    jyutping: 'deoi3 m4 zyu6, ngo5 hai6 caai1 jan2.',
    mandarin: '对不起，我是警察。'
  },
  {
    id: 'D04',
    show: '无间道',
    quote: '你想做好人，但系好难。',
    jyutping: 'nei5 soeng2 zou6 hou2 jan4, daan6 hai6 hou2 naan4.',
    mandarin: '你想做好人，但是好难。'
  },
  {
    id: 'D05',
    show: '大时代',
    quote: '人系要信自己嘅。',
    jyutping: 'jan4 hai6 jiu3 seon3 zi6 gei2 ge3.',
    mandarin: '人是要相信自己的。'
  },
  {
    id: 'D06',
    show: '陀枪师姐',
    quote: '我唔系好嘢，但我唔会俾人欺负。',
    jyutping: 'ngo5 m4 hai6 hou2 je5, daan6 ngo5 m4 wui5 bei2 jan4 kei1 fu6.',
    mandarin: '我不是什么好人，但我不会被人欺负。'
  },
  {
    id: 'D07',
    show: '寻秦记',
    quote: '时代唔同啦，冇得返转头。',
    jyutping: 'si4 doi6 m4 tung4 laa1, mou5 dak1 faan1 zyun2 tau4.',
    mandarin: '时代不同了，回不去了。'
  },
  {
    id: 'D08',
    show: '金枝欲孽',
    quote: '呢个世界，边个唔系为咗自己。',
    jyutping: 'ni1 go3 sai3 gaai3, bin1 go3 m4 hai6 wai6 zo2 zi6 gei2.',
    mandarin: '这个世界，谁不是为了自己。'
  },
  {
    id: 'D09',
    show: '大时代',
    quote: '唔好同我讲输赢，我唔会认输。',
    jyutping: 'm4 hou2 tung4 ngo5 gong2 syu1 jeng4, ngo5 m4 wui6 jing6 syu1.',
    mandarin: '不要跟我说输赢，我不会认输。'
  },
  {
    id: 'D10',
    show: '使徒行者',
    quote: '我哋做兄弟嘅，有福同享，有难我当。',
    jyutping: 'ngo5 dei6 zou6 hing1 dai6 ge3, jau5 fuk6 tung4 hoeng2, jau5 naan4 ngo5 dong1.',
    mandarin: '我们是做兄弟的，有福同享，有难我来扛。'
  },
  {
    id: 'D11',
    show: '创世纪',
    quote: '做人最紧要开心。',
    jyutping: 'zou6 jan4 zeoi3 gan2 jiu3 hoi1 sam1.',
    mandarin: '做人最重要的是开心。'
  },
  {
    id: 'D12',
    show: '陀枪师姐',
    quote: '差馆唔系你屋企，唔好乱嚟。',
    jyutping: 'caai1 gun2 m4 hai6 nei5 uk1 kei2, m4 hou2 lyun6 lai4.',
    mandarin: '警局不是你家，别乱来。'
  },
  {
    id: 'D13',
    show: '金枝欲孽',
    quote: '喺呢度生存，就要识得忍。',
    jyutping: 'hai2 ni1 dou6 sang1 cyun4, zau6 jiu3 sik6 dak1 jan2.',
    mandarin: '在这里生存，就要懂得忍。'
  },
  {
    id: 'D14',
    show: '溏心风暴',
    quote: '我哋一家人，有咩唔可以坐低倾？',
    jyutping: 'ngo5 dei6 jat1 gaa1 jan4, jau5 mat1 m4 ho2 ji5 co5 dai1 king1?',
    mandarin: '我们是一家人，有什么不能坐下来聊？'
  },
  {
    id: 'D15',
    show: '法证先锋',
    quote: '证据唔会讲大话。',
    jyutping: 'zeng3 goek3 m4 wui6 gong2 daai6 waa6.',
    mandarin: '证据不会说谎。'
  },
  {
    id: 'D16',
    show: '九品芝麻官',
    quote: '做人最紧要系有良心。',
    jyutping: 'zou6 jan4 zeoi3 gan2 jiu3 hai6 jau5 loeng4 sam1.',
    mandarin: '做人最重要的是有良心。'
  },
  {
    id: 'D17',
    show: '食神',
    quote: '只要用心，人人都可以系食神。',
    jyutping: 'zi2 jiu3 jung6 sam1, jan4 jan4 dou1 ho2 ji5 hai6 sik6 san4.',
    mandarin: '只要用心，人人都可以是食神。'
  },
  {
    id: 'D18',
    show: '大话西游',
    quote: '曾经有一份真挚嘅感情摆喺我面前。',
    jyutping: 'cang4 ging1 jau5 jat1 fan6 zan1 zi6 ge3 gam2 cing4 baai2 hai2 ngo5 min6 cin4.',
    mandarin: '曾经有一份真挚的感情摆在我面前。'
  },
  {
    id: 'D19',
    show: '功夫',
    quote: '边有咁好嘅事啊。',
    jyutping: 'bin1 jau5 gam3 hou2 ge3 si6 aa3.',
    mandarin: '哪有这么好的事啊。'
  },
  {
    id: 'D20',
    show: '赌圣',
    quote: '人冇梦想，同条咸鱼冇分别。',
    jyutping: 'jan4 mou5 moeng6 zoeng2, tung4 tiu4 haam4 jyu4 mou5 fan6 bit6.',
    mandarin: '人没有梦想，跟咸鱼没有区别。'
  },
  {
    id: 'D21',
    show: '射雕英雄传',
    quote: '侠之大者，为国为民。',
    jyutping: 'haap6 zi1 daai6 ze2, wai6 gwok3 wai6 man4.',
    mandarin: '侠之大者，为国为民。'
  },
  {
    id: 'D22',
    show: '上海滩',
    quote: '浪奔，浪流，万里滔滔江水永不休。',
    jyutping: 'long6 ban1, long6 lau4, maan6 lei5 tou1 tou1 gong1 seoi2 wing5 bat4 jau1.',
    mandarin: '浪奔，浪流，万里滔滔江水永不休。'
  }
]

// 成就徽章
const badges = [
  { id: 'B01', name: '初来乍到', icon: '🌱', desc: '完成第一次跟读打卡', color: '#7BC8A4' },
  { id: 'B02', name: '录音新星', icon: '🎙️', desc: '完成第一次录音打卡', color: '#6BA8E8' },
  { id: 'B03', name: '三日之约', icon: '📅', desc: '连续打卡 3 天', color: '#F2A65A' },
  { id: 'B04', name: '周周向学', icon: '🔥', desc: '连续打卡 7 天', color: '#E86A5C' },
  { id: 'B05', name: '生词收藏家', icon: '📚', desc: '生词本收藏满 10 个', color: '#9B7DE8' },
  { id: 'B06', name: '翻译达人', icon: '💬', desc: '累计翻译 20 次', color: '#4FB3C4' },
  { id: 'B07', name: '分享大使', icon: '📤', desc: '分享打卡海报 5 次', color: '#EC6EA8' },
  { id: 'B08', name: '持之以恒', icon: '🏆', desc: '累计打卡 30 天', color: '#E8B84B' }
]

// 普粤翻译：整句/短语词典
const phraseMap = {
  '你好': { cantonese: '你好', jyutping: 'nei5 hou2' },
  '早上好': { cantonese: '早晨', jyutping: 'zou2 san4' },
  '早上': { cantonese: '朝早', jyutping: 'ziu1 zou2' },
  '晚上好': { cantonese: '晚上好', jyutping: 'maan5 soeng6 hou2' },
  '谢谢': { cantonese: '多谢', jyutping: 'do1 ze6' },
  '非常感谢': { cantonese: '唔该晒', jyutping: 'm4 goi1 saai3' },
  '麻烦你': { cantonese: '唔该', jyutping: 'm4 goi1' },
  '对不起': { cantonese: '对唔住', jyutping: 'deoi3 m4 zyu6' },
  '不好意思': { cantonese: '唔好意思', jyutping: 'm4 hou2 ji3 si1' },
  '没关系': { cantonese: '唔紧要', jyutping: 'm4 gan2 jiu3' },
  '再见': { cantonese: '再见', jyutping: 'zoi3 gin3' },
  '下次见': { cantonese: '下次见', jyutping: 'haa6 ci3 gin3' },
  '怎么样': { cantonese: '点样', jyutping: 'dim2 joeng2' },
  '怎么样啊': { cantonese: '点啊', jyutping: 'dim2 aa3' },
  '什么': { cantonese: '乜嘢', jyutping: 'mat1 je5' },
  '为什么': { cantonese: '点解', jyutping: 'dim2 gaai2' },
  '哪里': { cantonese: '边度', jyutping: 'bin1 dou6' },
  '谁': { cantonese: '边个', jyutping: 'bin1 go3' },
  '什么时候': { cantonese: '几时', jyutping: 'gei2 si4' },
  '多少钱': { cantonese: '几钱', jyutping: 'gei2 cin2' },
  '现在': { cantonese: '而家', jyutping: 'ji4 gaa1' },
  '今天': { cantonese: '今日', jyutping: 'gam1 jat6' },
  '明天': { cantonese: '听日', jyutping: 'ting1 jat6' },
  '昨天': { cantonese: '琴日', jyutping: 'kam4 jat6' },
  '早上好啊': { cantonese: '早晨啊', jyutping: 'zou2 san4 aa3' },
  '吃饭了吗': { cantonese: '食咗饭未', jyutping: 'sik6 zo2 faan6 mei6' },
  '你吃饭了吗': { cantonese: '你食咗饭未', jyutping: 'nei5 sik6 zo2 faan6 mei6' },
  '我在吃饭': { cantonese: '我食紧饭', jyutping: 'ngo5 sik6 gan2 faan6' },
  '我要走了': { cantonese: '我走啦', jyutping: 'ngo5 zau2 laa1' },
  '慢走': { cantonese: '慢慢行', jyutping: 'maan6 maan6 haang4' },
  '有空': { cantonese: '得闲', jyutping: 'dak1 haan4' },
  '没空': { cantonese: '冇得闲', jyutping: 'mou5 dak1 haan4' },
  '我不知道': { cantonese: '我唔知', jyutping: 'ngo5 m4 zi1' },
  '我明白了': { cantonese: '我明啦', jyutping: 'ngo5 ming4 laa1' },
  '听不懂': { cantonese: '听唔明', jyutping: 'teng1 m4 ming4' },
  '没关系啦': { cantonese: '唔紧要啦', jyutping: 'm4 gan2 jiu3 laa1' },
  '好久不见': { cantonese: '好耐冇见', jyutping: 'hou2 noi6 mou5 gin3' },
  '恭喜发财': { cantonese: '恭喜发财', jyutping: 'gung1 hei2 faat3 coi4' },
  '新年快乐': { cantonese: '新年快乐', jyutping: 'san1 nin4 faai3 lok6' },
  '一路顺风': { cantonese: '一路顺风', jyutping: 'jat1 lou6 seon6 fung1' },
  '小心点': { cantonese: '小心啲', jyutping: 'siu2 sam1 di1' },
  '快点': { cantonese: '快啲', jyutping: 'faai3 di1' },
  '慢点': { cantonese: '慢啲', jyutping: 'maan6 di1' },
  '便宜点': { cantonese: '平啲', jyutping: 'ping4 di1' },
  '太多了': { cantonese: '太多啦', jyutping: 'taai3 do1 laa1' },
  '没关系啊': { cantonese: '唔紧要啊', jyutping: 'm4 gan2 jiu3 aa3' },
  '你在哪里': { cantonese: '你喺边度', jyutping: 'nei5 hai2 bin1 dou6' },
  '我在这里': { cantonese: '我喺呢度', jyutping: 'ngo5 hai2 ni1 dou6' },
  '一起': { cantonese: '一齐', jyutping: 'jat1 cai4' },
  '可以': { cantonese: '可以', jyutping: 'ho2 ji5' },
  '不行': { cantonese: '唔得', jyutping: 'm4 dak1' },
  '好的': { cantonese: '好嘅', jyutping: 'hou2 ge3' },
  '没问题': { cantonese: '冇问题', jyutping: 'mou5 man6 tai4' },
  '厉害': { cantonese: '叻', jyutping: 'lek1' },
  '漂亮': { cantonese: '靓', jyutping: 'leng3' },
  '开心': { cantonese: '开心', jyutping: 'hoi1 sam1' },
  '生气': { cantonese: '嬲', jyutping: 'nau1' },
  '看': { cantonese: '睇', jyutping: 'tai2' },
  '找': { cantonese: '揾', jyutping: 'wan2' },
  '给': { cantonese: '畀', jyutping: 'bei2' },
  '拿': { cantonese: '攞', jyutping: 'lo2' },
  '睡': { cantonese: '瞓', jyutping: 'fan3' },
  '喝': { cantonese: '饮', jyutping: 'jam2' },
  '说话': { cantonese: '话', jyutping: 'waa6' },
  '喜欢': { cantonese: '中意', jyutping: 'zung1 ji3' },
  '想念': { cantonese: '挂住', jyutping: 'gwaa3 zyu6' },
  '想你': { cantonese: '挂住你', jyutping: 'gwaa3 zyu6 nei5' },
  '家': { cantonese: '屋企', jyutping: 'uk1 kei2' },
  '回家': { cantonese: '返屋企', jyutping: 'faan1 uk1 kei2' },
  '到家了': { cantonese: '返到屋企', jyutping: 'faan1 dou3 uk1 kei2' },
  '东西': { cantonese: '嘢', jyutping: 'je5' },
  '睡觉': { cantonese: '瞓觉', jyutping: 'fan3 gaau3' },
  '起床': { cantonese: '起身', jyutping: 'hei2 san1' },
  '洗澡': { cantonese: '冲凉', jyutping: 'cung1 loeng4' },
  '逛街': { cantonese: '行街', jyutping: 'haang4 gaai1' },
  '买东西': { cantonese: '买嘢', jyutping: 'maai5 je5' },
  '吃饭': { cantonese: '食饭', jyutping: 'sik6 faan6' },
  '吃早饭': { cantonese: '食早餐', jyutping: 'sik6 zou2 caan1' },
  '吃午饭': { cantonese: '食晏', jyutping: 'sik6 aan3' },
  '吃晚饭': { cantonese: '食晚饭', jyutping: 'sik6 maan5 faan6' },
  '好吃': { cantonese: '好食', jyutping: 'hou2 sik6' },
  '喝水': { cantonese: '饮水', jyutping: 'jam2 seoi2' },
  '看电影': { cantonese: '睇戏', jyutping: 'tai2 hei3' },
  '看书': { cantonese: '睇书', jyutping: 'tai2 syu1' },
  '看电视': { cantonese: '睇电视', jyutping: 'tai2 din6 si6' },
  '上班': { cantonese: '返工', jyutping: 'faan1 gung1' },
  '下班': { cantonese: '放工', jyutping: 'fong3 gung1' },
  '上学': { cantonese: '返学', jyutping: 'faan1 hok6' },
  '放假': { cantonese: '放假', jyutping: 'fong3 gaa3' },
  '出租车': { cantonese: '的士', jyutping: 'dik1 si2' },
  '公交车': { cantonese: '巴士', jyutping: 'baa1 si2' },
  '自行车': { cantonese: '单车', jyutping: 'daan1 ce1' },
  '帮忙': { cantonese: '帮手', jyutping: 'bong1 sau2' },
  '聊天': { cantonese: '倾偈', jyutping: 'king1 kai2' },
  '无聊': { cantonese: '闷', jyutping: 'mun6' },
  '累': { cantonese: '攰', jyutping: 'ngui6' },
  '饿': { cantonese: '肚饿', jyutping: 'tou5 ngo6' },
  '困': { cantonese: '眼瞓', jyutping: 'ngaan5 fan3' },
  '知道': { cantonese: '知', jyutping: 'zi1' },
  '忘记': { cantonese: '唔记得', jyutping: 'm4 gei3 dak1' },
  '记得': { cantonese: '记得', jyutping: 'gei3 dak1' },
  '是真的': { cantonese: '系真嘅', jyutping: 'hai6 zan1 ge3' },
  '你好吗': { cantonese: '你好吗', jyutping: 'nei5 hou2 maa3' },
  '我很好': { cantonese: '我好好', jyutping: 'ngo5 hou2 hou2' },
  '我饿了': { cantonese: '我肚饿', jyutping: 'ngo5 tou5 ngo6' },
  '我渴了': { cantonese: '我口渴', jyutping: 'ngo5 hau2 hot3' },
  '我累了': { cantonese: '我攰啦', jyutping: 'ngo5 ngui6 laa1' },
  '我爱你': { cantonese: '我锺意你', jyutping: 'ngo5 zung1 ji3 nei5' },
  '是的': { cantonese: '系呀', jyutping: 'hai6 aa3' },
  '不是': { cantonese: '唔系', jyutping: 'm4 hai6' },
  '好吧': { cantonese: '好啦', jyutping: 'hou2 laa1' },
  '行吗': { cantonese: '得唔得', jyutping: 'dak1 m4 dak1' },
  '可以吗': { cantonese: '可以吗', jyutping: 'ho2 ji5 maa3' },
  '知道了': { cantonese: '知啦', jyutping: 'zi1 laa1' },
  '拜拜': { cantonese: '拜拜', jyutping: 'baai3 baai3' },
  '请坐': { cantonese: '请坐', jyutping: 'cing2 co5' },
  '真的': { cantonese: '真系', jyutping: 'zan1 hai6' },
  '真的吗': { cantonese: '真系㗎', jyutping: 'zan1 hai6 gaa3' },
  '当然': { cantonese: '梗系', jyutping: 'gang2 hai6' },
  '当然啦': { cantonese: '梗系啦', jyutping: 'gang2 hai6 laa1' },
  '一定': { cantonese: '一定', jyutping: 'jat1 ding6' },
  '可能': { cantonese: '可能', jyutping: 'ho2 nang4' },
  '等一下': { cantonese: '等阵', jyutping: 'dang2 zan6' },
  '一会儿': { cantonese: '一阵', jyutping: 'jat1 zan6' },
  '刚才': { cantonese: '头先', jyutping: 'tau4 sin1' },
  '马上': { cantonese: '即刻', jyutping: 'zik1 hak1' },
  '算了吧': { cantonese: '算啦', jyutping: 'syun3 laa1' },
  '没事': { cantonese: '冇事', jyutping: 'mou5 si6' },
  '不客气': { cantonese: '唔使客气', jyutping: 'm4 sai2 haak3 hei3' },
  '辛苦了': { cantonese: '辛苦晒', jyutping: 'san1 fu2 saai3' },
  '麻烦你了': { cantonese: '唔该你', jyutping: 'm4 goi1 nei5' },
  '生日快乐': { cantonese: '生日快乐', jyutping: 'sang1 jat6 faai3 lok6' },
  '圣诞快乐': { cantonese: '圣诞快乐', jyutping: 'sing3 daan6 faai3 lok6' },
  '晚上见': { cantonese: '今晚见', jyutping: 'gam1 maan5 gin3' },
  '明天见': { cantonese: '听日见', jyutping: 'ting1 jat6 gin3' },
  '明天见啦': { cantonese: '听日见啦', jyutping: 'ting1 jat6 gin3 laa1' },
  '多少': { cantonese: '几多', jyutping: 'gei2 do1' },
  '多久': { cantonese: '几耐', jyutping: 'gei2 noi6' },
  '怎么卖': { cantonese: '点卖', jyutping: 'dim2 maai6' },
  '中午': { cantonese: '晏昼', jyutping: 'aan3 zau3' },
  '上午': { cantonese: '上昼', jyutping: 'soeng6 zau3' },
  '下午': { cantonese: '下昼', jyutping: 'haa6 zau3' },
  '晚上': { cantonese: '夜晚', jyutping: 'je6 maan6' },
  '周末': { cantonese: '周末', jyutping: 'zau1 mut6' },
  '星期几': { cantonese: '礼拜几', jyutping: 'lai5 baai3 gei2' },
  '今天几号': { cantonese: '今日几号', jyutping: 'gam1 jat6 gei2 hou6' },
  '在吗': { cantonese: '喺唔喺', jyutping: 'hai2 m4 hai2' },
  '你在干什么': { cantonese: '你喺度做乜嘢', jyutping: 'nei5 hai2 dou6 zou6 mat1 je5' },
  '干什么': { cantonese: '做乜嘢', jyutping: 'zou6 mat1 je5' },
  '好玩': { cantonese: '好玩', jyutping: 'hou2 waan2' },
  '一起玩': { cantonese: '一齐玩', jyutping: 'jat1 cai4 waan2' },
  '一起去': { cantonese: '一齐去', jyutping: 'jat1 cai4 heoi3' },
  '加油': { cantonese: '加油', jyutping: 'gaa1 jau4' },
  '慢慢来': { cantonese: '慢慢嚟', jyutping: 'maan6 maan6 lai4' },
  '太贵了': { cantonese: '太贵啦', jyutping: 'taai3 gwai3 laa1' },
  '很便宜': { cantonese: '好平', jyutping: 'hou2 peng4' },
  '很快': { cantonese: '好快', jyutping: 'hou2 faai3' },
  '很慢': { cantonese: '好慢', jyutping: 'hou2 maan6' },
  '很多': { cantonese: '好多', jyutping: 'hou2 do1' },
  '很少': { cantonese: '好少', jyutping: 'hou2 siu2' },
  '很好吃': { cantonese: '好好食', jyutping: 'hou2 hou2 sik6' },
  '怎么': { cantonese: '点', jyutping: 'dim2' },
  '怎样': { cantonese: '点样', jyutping: 'dim2 joeng2' },
  '这么': { cantonese: '咁', jyutping: 'gam3' },
  '那么': { cantonese: '咁', jyutping: 'gam3' }
}

// 单字/词映射，用于整句未命中时的逐词转换
const wordMap = {
  '我': 'ngo5', '你': 'nei5', '他': 'keoi5', '她': 'keoi5', '它': 'keoi5',
  '我们': 'ngo5 dei6', '你们': 'nei5 dei6', '他们': 'keoi5 dei6',
  '的': 'ge3', '了': 'zo2', '着': 'zyu6', '是': 'hai6', '不': 'm4', '没': 'mou5',
  '在': 'hai2', '有': 'jau5', '和': 'tung4', '跟': 'tung4', '也': 'dou6',
  '很': 'hou2', '太': 'taai3', '好': 'hou2', '大': 'daai6', '小': 'siu2',
  '吃': 'sik6', '喝': 'jam2', '看': 'tai2', '说': 'gong2', '讲': 'gong2',
  '走': 'zau2', '去': 'heoi3', '来': 'lai4', '坐': 'co5', '站': 'keb5',
  '今天': 'gam1 jat6', '明天': 'ting1 jat6', '现在': 'ji4 gaa1',
  '钱': 'cin2', '饭': 'faan6', '茶': 'caa4', '水': 'seoi2',
  '吗': 'maa3', '呢': 'ne1', '吧': 'baa1', '啊': 'aa3',
  '这': 'ni1', '那': 'go2', '个': 'go3', '什么': 'mat1 je5',
  '菠萝包': 'bo1 lo1 baau1',
  '叉烧包': 'caa1 siu1 baau1',
  '叉烧': 'caa1 siu1',
  '烧鹅': 'siu1 ngaa4',
  '烧鸭': 'siu1 aap3',
  '白切鸡': 'baak6 cai3 gai1',
  '云吞面': 'wan4 tan1 min6',
  '虾饺': 'haa1 gaau2',
  '烧卖': 'siu1 maai6',
  '肠粉': 'coeng4 fan2',
  '蛋挞': 'daan6 taat3',
  '奶茶': 'naai5 caa4',
  '柠檬茶': 'ning4 mung1 caa4',
  '豆浆': 'dau6 zyang2',
  '粥': 'zuk1',
  '火锅': 'wo2 fo2',
  '外卖': 'ngoi6 maai6',
  '早餐': 'zou2 caan1',
  '宵夜': 'siu1 je6',
  '水果': 'sang1 gwo2',
  '苹果': 'ping4 gwo2',
  '香蕉': 'hoeng1 ziu1',
  '西瓜': 'sai1 gwaa1',
  '橙': 'caang2',
  '芒果': 'mong1 gwo2',
  '葡萄': 'pou4 tou4',
  '牛肉': 'ngau4 juk6',
  '猪肉': 'zyu1 juk6',
  '鸡肉': 'gai1 juk6',
  '鱼': 'jyu4',
  '虾': 'haa1',
  '蛋': 'daan6',
  '米饭': 'mai5 faan6',
  '面条': 'min6 tiu4',
  '菜': 'coi3',
  '汤': 'tong1',
  '糖': 'tong4',
  '蛋糕': 'dou6 gou1',
  '面包': 'min6 baau1',
  '饼干': 'bing2 gan2',
  '包子': 'baau1 zi2',
  '手机': 'sau2 gei1',
  '电脑': 'din6 nou5',
  '电视': 'din6 si6',
  '空调': 'laang5 hei3',
  '冰箱': 'bing1 soeng2',
  '洗衣机': 'sai2 ji1 gei1',
  '衣服': 'ji1 fuk6',
  '裤子': 'fu3 zi2',
  '鞋子': 'haai4 zi2',
  '帽子': 'mou6 zi2',
  '眼镜': 'ngaan5 ging2',
  '雨伞': 'jyu5 saan3',
  '钥匙': 'so2 si2',
  '钱包': 'cin2 baau1',
  '快递': 'faai3 dei6',
  '超市': 'ciu1 si5',
  '商场': 'soeng1 coeng4',
  '银行': 'ngan4 hong4',
  '医院': 'ji1 jyun2',
  '学校': 'hok6 haau6',
  '教室': 'gaau3 sat1',
  '图书馆': 'tou4 syu1 gun2',
  '公园': 'gung1 jyun2',
  '饭店': 'faan6 dim3',
  '酒店': 'zau2 dim3',
  '朋友': 'pang4 jau5',
  '同事': 'tung4 si6',
  '邻居': 'leoi4 geoi1',
  '老师': 'lou5 si1',
  '同学': 'tung4 hok6',
  '学生': 'hok6 sang1',
  '医生': 'ji1 sang1',
  '护士': 'wu6 si2',
  '警察': 'ging2 caat3',
  '老板': 'lou5 baan2',
  '爸爸': 'baa4 baa1',
  '妈妈': 'maa4 maa1',
  '爷爷': 'je4 je2',
  '奶奶': 'naai4 naai1',
  '哥哥': 'go4 go1',
  '姐姐': 'ze4 ze1',
  '婴儿': 'jing1 ji4',
  '孩子': 'hai4 zi2',
  '地铁': 'dei6 tit3',
  '巴士': 'baa1 si2',
  '飞机': 'fei1 gei1',
  '火车': 'fo2 ce1',
  '高铁': 'gou1 tit3',
  '轮船': 'leon4 syun4',
  '机场': 'gei1 coeng4',
  '车站': 'ce1 zaam6',
  '马路': 'maa5 lou6',
  '红绿灯': 'hung4 luk6 dang1',
  '加油站': 'gaa1 jau4 zaam6',
  '分钟': 'fan1 zung1',
  '小时': 'siu2 si4',
  '凌晨': 'jing4 san4',
  '天气': 'tin1 hei3',
  '下雨': 'lok6 jyu5',
  '台风': 'toi4 fung1',
  '太阳': 'taai3 joeng4',
  '月亮': 'jyut6 loeng6',
  '彩虹': 'hoi2 hung4',
  '雾': 'mou6',
  '雪': 'syut3',
  '头': 'tau4',
  '眼睛': 'ngaan5 ging2',
  '耳朵': 'ji5 do2',
  '手': 'sau2',
  '脚': 'goek3',
  '头发': 'tau4 faat3',
  '工作': 'gung1 zok3',
  '学习': 'hok6 zaap6',
  '照片': 'ziu3 pin3',
  '电影': 'din6 jing2',
  '音乐': 'jam1 ngok6',
  '故事': 'gu3 si6',
  '问题': 'man6 tai4',
  '秘密': 'bei3 mat6',
  '礼物': 'lai6 mat6',
  '玩具': 'waan2 gju6',
  '世界': 'sai3 gaai3',
  '国家': 'gwok3 gaa1',
  '城市': 'sing4 si5',
  '香港': 'hoeng1 gong2',
  '广东': 'gwong2 dung1',
  '广州': 'gwong2 zau1',
  '时间': 'si4 gaam1',
  '地方': 'dei6 fong1',
  '位置': 'wai2 zi3'
}

module.exports = {
  lessons,
  slangList,
  dramaQuotes,
  badges,
  phraseMap,
  wordMap
}
