/**
 * 称号生成规则
 *
 * 根据最高频标签组合，从规则库中匹配称号。
 * 每条规则包含：
 * - requiredTags: 必须同时出现的标签
 * - optionalTags: 加分标签（出现越多匹配度越高）
 * - titles: 候选称号列表
 * - category: 用于匹配点评的分类
 */

export interface TitleRule {
  /** 必须命中的标签 */
  requiredTags: string[];
  /** 加分标签 */
  optionalTags: string[];
  /** 候选称号 */
  titles: string[];
  /** 匹配到后关联的点评分类 */
  commentCategory: string;
}

export const titleRules: TitleRule[] = [
  // ========== 说唱系 ==========
  {
    requiredTags: ["说唱"],
    optionalTags: ["成都", "trap"],
    titles: [
      "CDC 地下流水线质检员",
      "成都说唱厂牌编外成员",
      "马思唯听了都想收你为徒",
      "太古里地下停车场驻场 Rapper",
      "CDC tap 认证说唱文化传播大使",
    ],
    commentCategory: "成都说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["重庆", "江湖"],
    titles: [
      "雾都说唱野生代言人",
      "GAI 看了直呼内行",
      "重庆地下八英里候补选手",
      "江湖流预备役堂主",
      "火锅配说唱终身会员",
    ],
    commentCategory: "重庆说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["西安", "硬核"],
    titles: [
      "西安城墙根下 FreeStyle 选手",
      "西北硬核说唱守门人",
      "弹壳看了想 battle",
      "兵马俑第八坑出土说唱歌手",
    ],
    commentCategory: "硬核说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["南京"],
    titles: [
      "南京说唱氛围组组长",
      "Jony J 歌词摘抄爱好者",
      "建邺区 Freestyle 练习生",
    ],
    commentCategory: "走心说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["长沙"],
    titles: [
      "C-Block 长沙分部候补",
      "湘江边 Flow 练习生",
      "长沙策长沙宣传大使",
    ],
    commentCategory: "长沙说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["硬核"],
    titles: [
      "BPM 180 以上活不下来型 Rapper",
      "硬核说唱人肉节拍器",
      "法老的B面",
      "Beat 杀手·Flow 焊工",
      "钢筋水泥缝里长出来的 MC",
    ],
    commentCategory: "硬核说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["走心", "爵士说唱"],
    titles: [
      "深夜网抑云说唱诗人",
      "Jazz Hip-Hop 氛围感大师",
      "说唱圈的深夜电台主播",
      "走心说唱情感博主",
    ],
    commentCategory: "走心说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["沙雕"],
    titles: [
      "喜剧说唱非物质文化遗产传承人",
      "说唱圈的谐星担当",
      "Flow 离谱但上头的快乐病毒",
    ],
    commentCategory: "沙雕说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["女rapper"],
    titles: [
      "说唱圈的独立女性力量",
      "Girl Power 说唱事业部部长",
      "高跟鞋踩碎 Beat 的女王",
    ],
    commentCategory: "女rapper",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["二次元"],
    titles: [
      "二次元说唱破壁人",
      "动漫 OP 说唱化改造工程师",
      "B站说唱区 UP 主预备役",
    ],
    commentCategory: "二次元说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["台湾"],
    titles: [
      "台北东区 Hip-Hop 品鉴官",
      "台味说唱文化推广大使",
      "蛋堡听了想找你 Feat",
    ],
    commentCategory: "台湾说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: ["欧美"],
    titles: [
      "Hip-Hop 文化国际观察员",
      "英语八级但只会用在歌词里的 Rapper",
      "Kendrick 听了沉默 Drake 听了流泪",
    ],
    commentCategory: "欧美说唱",
  },
  {
    requiredTags: ["说唱"],
    optionalTags: [],
    titles: [
      "地下说唱钉子户",
      "网易云 Rap 赛道情绪运动员",
      "Flow 在及格线上反复横跳",
      "Beat 品味比歌单还小众的说唱考古学家",
      "说唱圈的深夜食堂老板",
    ],
    commentCategory: "说唱通用",
  },

  // ========== 摇滚系 ==========
  {
    requiredTags: ["摇滚"],
    optionalTags: ["丧", "emo"],
    titles: [
      "人间不值得摇滚慰问团团长",
      "Emo 复健中心常驻病人",
      "草东没有门票但你有丧",
      "丧燃系摇滚心理治疗师",
      "哭着弹吉他的模范标兵",
    ],
    commentCategory: "丧系摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["文艺", "诗性"],
    titles: [
      "摇滚诗人未签约选手",
      "地下排练室文艺青年",
      "吉他弦上写诗的人",
      "把日子过成歌词的摇滚文青",
    ],
    commentCategory: "文艺摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["迪斯科", "复古"],
    titles: [
      "国潮迪斯科文化遗产保护者",
      "新裤子编外贝斯手",
      "80年代穿越来的摇滚弄潮儿",
      "复古舞池常驻蹦迪选手",
    ],
    commentCategory: "迪斯科摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["后朋克", "噪音"],
    titles: [
      "后朋克美学自学成才",
      "噪音墙砌筑高级技工",
      "兵马司唱片精神股东",
    ],
    commentCategory: "后朋克",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["朋克", "混乱"],
    titles: [
      "朋克精神在逃传人",
      "三和弦通关玩家",
      "Livehouse Pogo 爱好者协会会员",
    ],
    commentCategory: "朋克",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["流行摇滚"],
    titles: [
      "流行摇滚界天花板质检员",
      "五月天演唱会气氛组预备役",
      "吉他 Solo 哼唱大赛冠军",
    ],
    commentCategory: "流行摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["台湾"],
    titles: [
      "台湾独立音乐精神股东",
      "金曲奖最佳听众奖得主",
      "台团 DNA 已刻进骨子里",
    ],
    commentCategory: "台湾摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["北京"],
    titles: [
      "鼓楼东大街摇滚地标",
      "School 酒吧钉子户",
      "北京地下摇滚活化石",
    ],
    commentCategory: "北京摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: ["英伦"],
    titles: [
      "曼彻斯特荣誉市民（自封）",
      "英伦摇滚审美委员会常委",
      "Britpop 考古学博士生",
    ],
    commentCategory: "英伦摇滚",
  },
  {
    requiredTags: ["摇滚"],
    optionalTags: [],
    titles: [
      "Livehouse 前排栏杆守护者",
      "节拍器欠费的野生摇滚乐迷",
      "耳机里开着音乐节的打工人",
      "摇滚精神在工位上燃烧",
      "失真吉他成瘾患者",
    ],
    commentCategory: "摇滚通用",
  },

  // ========== 民谣系 ==========
  {
    requiredTags: ["民谣"],
    optionalTags: ["文艺", "丧"],
    titles: [
      "网易云民谣评论区常住人口",
      "文艺青年的尽头是民谣",
      "吉他三和弦走天下的吟游诗人",
      "深夜民谣电台忠实听众",
      "把生活过成一首慢歌的人",
    ],
    commentCategory: "文艺民谣",
  },
  {
    requiredTags: ["民谣"],
    optionalTags: ["成都", "城市叙事"],
    titles: [
      "玉林路街头民谣代言人",
      "成都城市故事收集员",
      "走到哪儿都想写首歌的民谣旅人",
    ],
    commentCategory: "城市民谣",
  },
  {
    requiredTags: ["民谣"],
    optionalTags: ["西北"],
    titles: [
      "西北偏北民谣守护者",
      "兰州拉面配民谣套餐体验官",
      "黄河边唱歌的人",
    ],
    commentCategory: "西北民谣",
  },
  {
    requiredTags: ["民谣"],
    optionalTags: ["清新"],
    titles: [
      "春风十里不如你的民谣小清新",
      "阳光草地吉他一应俱全的人生赢家",
      "独立民谣治愈系课代表",
    ],
    commentCategory: "清新民谣",
  },
  {
    requiredTags: ["民谣"],
    optionalTags: [],
    titles: [
      "民谣酒吧角落里的观察者",
      "故事比酒多的野生吟游歌手",
      "吉他包里装着四季的人",
    ],
    commentCategory: "民谣通用",
  },

  // ========== 流行系 ==========
  {
    requiredTags: ["流行"],
    optionalTags: ["情歌"],
    titles: [
      "华语情歌大满贯听众",
      "KTV 情歌对唱种子选手",
      "情歌歌词背诵大赛冠军",
      "失恋歌单收藏家协会会长",
    ],
    commentCategory: "流行情歌",
  },
  {
    requiredTags: ["流行"],
    optionalTags: ["华语经典", "2000s"],
    titles: [
      "2000年代华语乐坛考古学家",
      "周杰伦歌词背诵八级证书持有者",
      "MP3时代的音乐记忆守护者",
      "华语黄金年代幸存者",
    ],
    commentCategory: "华语经典",
  },
  {
    requiredTags: ["流行"],
    optionalTags: ["粤语"],
    titles: [
      "粤语歌野生研究员",
      "红馆演唱会山顶的朋友",
      "广东歌文化推广大使",
    ],
    commentCategory: "粤语流行",
  },
  {
    requiredTags: ["流行"],
    optionalTags: ["空灵", "仙气"],
    titles: [
      "人间留声机",
      "天使路过人间听歌代表",
      "空灵声线收藏家",
    ],
    commentCategory: "空灵流行",
  },
  {
    requiredTags: ["流行"],
    optionalTags: [],
    titles: [
      "华语流行音乐市场调研员",
      "各大音综忠实观众",
      "热门歌单搬运工",
    ],
    commentCategory: "流行通用",
  },

  // ========== 电子系 ==========
  {
    requiredTags: ["电子"],
    optionalTags: ["暗黑", "工业"],
    titles: [
      "地下电子俱乐部常驻",
      "合成器重度依赖患者",
      "工业噪音美学鉴赏师",
    ],
    commentCategory: "暗黑电子",
  },
  {
    requiredTags: ["电子"],
    optionalTags: ["实验"],
    titles: [
      "实验电子审美边界探索者",
      "别人听不懂但你觉得很屌的音乐鉴定师",
      "小众电子音乐考古学家",
    ],
    commentCategory: "实验电子",
  },
  {
    requiredTags: ["电子"],
    optionalTags: [],
    titles: [
      "电子脉冲信号接收器",
      "BPM 120 以上的灵魂",
    ],
    commentCategory: "电子通用",
  },

  // ========== R&B ==========
  {
    requiredTags: ["R&B"],
    optionalTags: [],
    titles: [
      "R&B 律动终身研究员",
      "灵魂乐野生传教士",
      "Groove 不上你会死的节奏控",
      "方大同编外和声",
    ],
    commentCategory: "R&B",
  },

  // ========== 独立/另类 ==========
  {
    requiredTags: ["独立"],
    optionalTags: ["浪漫", "复古"],
    titles: [
      "浪漫复古主义音乐工程师",
      "独立音乐圈审美委员",
      "小众爱好者的自我修养",
    ],
    commentCategory: "独立浪漫",
  },
  {
    requiredTags: ["独立"],
    optionalTags: ["实验"],
    titles: [
      "实验音乐勇气勋章获得者",
      "听觉冒险家",
      "音乐边界探索先驱（自封）",
    ],
    commentCategory: "实验独立",
  },
  {
    requiredTags: ["独立"],
    optionalTags: [],
    titles: [
      "独立音乐小型生态调查员",
      "耳机里的独立王国公民",
      "主流之外的音乐流浪者",
    ],
    commentCategory: "独立通用",
  },

  // ========== 古风 ==========
  {
    requiredTags: ["古风"],
    optionalTags: [],
    titles: [
      "穿越到2025年的古风音乐叛逃者",
      "汉服+古风歌单双重认证古风人",
      "戏腔一开自动颅内高潮型选手",
      "仙侠世界背景音乐总监",
    ],
    commentCategory: "古风",
  },

  // ========== 二次元 ==========
  {
    requiredTags: ["二次元"],
    optionalTags: [],
    titles: [
      "二次元音乐文化输出担当",
      "动漫歌曲人间点播机",
      "B站音乐区常住人口",
      "VOCALOID 调校民间研究员",
    ],
    commentCategory: "二次元",
  },

  // ========== 广场舞/国民 ==========
  {
    requiredTags: ["广场舞"],
    optionalTags: [],
    titles: [
      "广场舞曲库首席体验官",
      "凤凰传奇精神股东",
      "国民级音乐审美持有者",
      "小区广场舞歌单控制权拥有者",
    ],
    commentCategory: "广场舞",
  },
  {
    requiredTags: ["国民"],
    optionalTags: ["土嗨"],
    titles: [
      "国民神曲发烧友协会会长",
      "土到极致就是潮的践行者",
      "全国人民都会唱的歌单收藏家",
    ],
    commentCategory: "国民神曲",
  },

  // ========== 混搭 ==========
  {
    requiredTags: ["民谣", "说唱"],
    optionalTags: [],
    titles: [
      "说唱与民谣的中间地带居民",
      "Flow 里带诗意 Rhyme 里带生活",
      "民谣说唱跨界艺术家",
    ],
    commentCategory: "混搭",
  },
  {
    requiredTags: ["摇滚", "说唱"],
    optionalTags: [],
    titles: [
      "摇滚说唱杂交品种鉴定师",
      "失真吉他与808的混合体",
    ],
    commentCategory: "混搭",
  },
  {
    requiredTags: ["电子", "说唱"],
    optionalTags: [],
    titles: [
      "赛博说唱先锋听觉体验官",
      "808 + 合成器的未来战士",
    ],
    commentCategory: "混搭",
  },

  // ========== 深夜/emo 系（跨类型） ==========
  {
    requiredTags: ["深夜", "丧"],
    optionalTags: [],
    titles: [
      "深夜三点的耳机哲学家",
      "网抑云年度杰出贡献用户",
      "凌晨失眠音乐治疗互助会会员",
      "黑夜给了你黑色耳机 你却用它来emo",
    ],
    commentCategory: "深夜emo",
  },
  {
    requiredTags: ["深夜"],
    optionalTags: [],
    titles: [
      "深夜音乐探索频道主持人",
      "凌晨歌单策展人",
      "通宵音乐之旅常旅客",
    ],
    commentCategory: "深夜",
  },

  // ========== 夏日/浪漫 ==========
  {
    requiredTags: ["夏日", "浪漫"],
    optionalTags: [],
    titles: [
      "夏日浪漫主义音乐执行总监",
      "海风与吉他的季节限定用户",
      "橘子汽水味歌单调配师",
    ],
    commentCategory: "夏日浪漫",
  },

  // ========== 治愈 ==========
  {
    requiredTags: ["治愈"],
    optionalTags: [],
    titles: [
      "音乐疗愈非正式治疗师",
      "耳机里的心理医生",
    ],
    commentCategory: "治愈",
  },

  // ========== 暗黑 ==========
  {
    requiredTags: ["暗黑"],
    optionalTags: [],
    titles: [
      "暗黑美学音乐收集癖",
      "阳光过敏症确诊听众",
      "哥特式歌单缔造者",
    ],
    commentCategory: "暗黑",
  },

  // ========== 怀旧 ==========
  {
    requiredTags: ["怀旧", "2000s"],
    optionalTags: [],
    titles: [
      "千禧年音乐记忆博物馆馆长",
      "MP3时代的泪水收集者",
      "青春BGM自动播放器",
    ],
    commentCategory: "怀旧",
  },
];

// ============================================================
// 兜底称号（无匹配时随机使用）
// ============================================================
export const fallbackTitles = [
  "音乐品味过于神秘无法分类的人类",
  "音乐听歌审美自成一派",
  "歌单界的盲盒",
  "无法被定义的音乐灵魂",
  "AI 都分析不明白的歌单",
  "音乐品味自由落体运动中",
  "这歌单让算法沉默了",
  "数据库里查无此人的歌单风格",
];
