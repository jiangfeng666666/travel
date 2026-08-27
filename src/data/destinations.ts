export type PlaceCategory = 'attraction' | 'food' | 'stay'

export type Place = {
  id: string
  name: string
  category: PlaceCategory
  durationHours: number
  cost: string
  note: string
  image: string
}

export type Destination = {
  id: string
  name: string
  nameEn: string
  region: string
  country: string
  tagline: string
  summary: string
  bestSeason: string
  daysSuggested: string
  budget: string
  tags: string[]
  hero: string
  gallery: string[]
  places: Place[]
}

const img = (id: string, extra = '') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80${extra}`

export const destinations: Destination[] = [
  {
    id: 'kyoto',
    name: '京都',
    nameEn: 'Kyoto',
    region: '东亚',
    country: '日本',
    tagline: '把一年拆成四季，把一天拆成晨昏。',
    summary:
      '神社鸟居、町屋小巷与鸭川夜色叠在一起。京都适合慢慢走：清晨去伏见稻荷，午后在祇园迷路，晚上沿先斗町找一碗拉面。',
    bestSeason: '3–5 月樱花，11 月红叶',
    daysSuggested: '4–6 天',
    budget: '中高',
    tags: ['古镇', '美食', '文化'],
    hero: img('photo-1493976040374-85c8e12f0c0e'),
    gallery: [
      img('photo-1528164344705-47542687000d'),
      img('photo-1545569341-9eb8b30979d9'),
      img('photo-1478436127897-769e1b3f0f36'),
    ],
    places: [
      {
        id: 'fushimi',
        name: '伏见稻荷大社',
        category: 'attraction',
        durationHours: 2.5,
        cost: '免费',
        note: '千本鸟居建议清晨前往，避开旅行团。',
        image: img('photo-1493976040374-85c8e12f0c0e'),
      },
      {
        id: 'arashiyama',
        name: '岚山竹林',
        category: 'attraction',
        durationHours: 2,
        cost: '免费',
        note: '竹林小路很短，可顺路去天龙寺。',
        image: img('photo-1528360983277-13d401cdc186'),
      },
      {
        id: 'kaiseki',
        name: '先斗町怀石',
        category: 'food',
        durationHours: 2,
        cost: '¥¥¥',
        note: '提前订位。如果预算紧，改吃锦市场寿司。',
        image: img('photo-1553621042-f6e147245754'),
      },
      {
        id: 'ryokan',
        name: '祇园艺妓巷町屋',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥¥',
        note: '住町屋比商务酒店更有京都气味。',
        image: img('photo-1528164344705-47542687000d'),
      },
    ],
  },
  {
    id: 'lijiang',
    name: '丽江',
    nameEn: 'Lijiang',
    region: '西南',
    country: '中国',
    tagline: '古城是序章，玉龙雪才是正文。',
    summary:
      '纳西庭院、石板巷与远处的玉龙雪山。白天去束河或白沙看光，晚上把古城留给本地人，别只在酒吧街停留。',
    bestSeason: '3–6 月、9–11 月',
    daysSuggested: '4–5 天',
    budget: '中',
    tags: ['古镇', '山野', '摄影'],
    hero: img('photo-1547981609-4b6bfe67ca0b'),
    gallery: [
      img('photo-1508804185872-d7badad00f7d'),
      img('photo-1464822759023-fed622ff2c3b'),
      img('photo-1476514525535-07fb3b4ae5f1'),
    ],
    places: [
      {
        id: 'old-town',
        name: '大研古城清晨',
        category: 'attraction',
        durationHours: 2,
        cost: '免费',
        note: '七点前人少，适合拍石桥与流水。',
        image: img('photo-1547981609-4b6bfe67ca0b'),
      },
      {
        id: 'yulong',
        name: '玉龙雪山蓝月谷',
        category: 'attraction',
        durationHours: 6,
        cost: '¥¥',
        note: '提前适应高原，不必强求登顶。',
        image: img('photo-1464822759023-fed622ff2c3b'),
      },
      {
        id: 'naxi-feast',
        name: '纳西火塘晚饭',
        category: 'food',
        durationHours: 1.5,
        cost: '¥¥',
        note: '试鸡豆凉粉、丽江粑粑和酥油茶。',
        image: img('photo-1504674900247-0877df9cc836'),
      },
      {
        id: 'courtyard',
        name: '束河庭院客栈',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥',
        note: '住束河比大研更安静。',
        image: img('photo-1505691938895-1758d7afb15f'),
      },
    ],
  },
  {
    id: 'bali',
    name: '巴厘岛',
    nameEn: 'Bali',
    region: '东南亚',
    country: '印度尼西亚',
    tagline: '稻田、神庙与傍晚的印度洋。',
    summary:
      '乌布是绿的，库塔是吵的，乌鲁瓦图是悬崖上的海。把节奏放慢：上午进梯田，下午学一次木雕或做一顿午餐。',
    bestSeason: '4–10 月旱季',
    daysSuggested: '5–8 天',
    budget: '中',
    tags: ['海岛', '放松', '美食'],
    hero: img('photo-1537996194471-e657df975ab4'),
    gallery: [
      img('photo-1518548419970-58e3b4079ab2'),
      img('photo-1555400038-63f5ba517a47'),
      img('photo-1539367628448-4da1b5d1c0c0'),
    ],
    places: [
      {
        id: 'tegalalang',
        name: '德格拉朗梯田',
        category: 'attraction',
        durationHours: 2,
        cost: '少量门票',
        note: '清晨去，光线从东侧铺进稻田。',
        image: img('photo-1518548419970-58e3b4079ab2'),
      },
      {
        id: 'uluwatu',
        name: '乌鲁瓦图日落 Kecak',
        category: 'attraction',
        durationHours: 3,
        cost: '¥¥',
        note: '悬崖神庙看日落，再看 Kecak 火舞。',
        image: img('photo-1537996194471-e657df975ab4'),
      },
      {
        id: 'babi-guling',
        name: '乌布烤乳猪',
        category: 'food',
        durationHours: 1,
        cost: '¥',
        note: ' Ibu Oka 附近排队很正常，值得。',
        image: img('photo-1432139509613-5c9575924078'),
      },
      {
        id: 'ubud-villa',
        name: '乌布稻田别墅',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥¥',
        note: '选带早餐和泳池的小别墅，比海边连锁更巴厘。',
        image: img('photo-1551882547-ff40c63fe5fa'),
      },
    ],
  },
  {
    id: 'zhangjiajie',
    name: '张家界',
    nameEn: 'Zhangjiajie',
    region: '华中',
    country: '中国',
    tagline: '石峰从雾里长出来。',
    summary:
      '袁家界的柱状石英砂岩是《阿凡达》取景地。行程别排太满：森林公园一天，天门山一天，留下半天给金鞭溪散步。',
    bestSeason: '4–6 月、9–11 月',
    daysSuggested: '3–4 天',
    budget: '中',
    tags: ['山野', '摄影', '徒步'],
    hero: img('photo-1508804185872-d7badad00f7d'),
    gallery: [
      img('photo-1464822759023-fed622ff2c3b'),
      img('photo-1482192505345-5655af888cc4'),
      img('photo-1470071459604-3b5ec3a7fe05'),
    ],
    places: [
      {
        id: 'yuanjiajie',
        name: '袁家界阿凡达取景',
        category: 'attraction',
        durationHours: 5,
        cost: '¥¥',
        note: '买森林公园门票，尽早进山赶百龙电梯。',
        image: img('photo-1508804185872-d7badad00f7d'),
      },
      {
        id: 'tianmen',
        name: '天门山玻璃栈道',
        category: 'attraction',
        durationHours: 5,
        cost: '¥¥',
        note: '索道上山，天门洞阶梯量力而行。',
        image: img('photo-1482192505345-5655af888cc4'),
      },
      {
        id: 'sour-fish',
        name: '土家酸鱼',
        category: 'food',
        durationHours: 1,
        cost: '¥',
        note: '武陵源市区比景区里更地道。',
        image: img('photo-1569718212165-3a8278d5f624'),
      },
      {
        id: 'wulingyuan-hotel',
        name: '武陵源山景酒店',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥',
        note: '住景区门口，第二天少赶路。',
        image: img('photo-1566073771259-6a8506099945'),
      },
    ],
  },
  {
    id: 'santorini',
    name: '圣托里尼',
    nameEn: 'Santorini',
    region: '欧洲',
    country: '希腊',
    tagline: '白墙、蓝顶、沉进海里的太阳。',
    summary:
      '伊亚的日落被拍过无数次，但清晨的阶梯几乎只属于你。把一天留给费拉漫步，把另一天留给红沙滩和葡萄酒庄。',
    bestSeason: '5–6 月、9–10 月',
    daysSuggested: '3–5 天',
    budget: '高',
    tags: ['海岛', '摄影', '浪漫'],
    hero: img('photo-1613395877344-13d4a8e0d49e'),
    gallery: [
      img('photo-1570077188670-e3a8d69ac5ff'),
      img('photo-1533105079780-92b9be482077'),
      img('photo-1467269204594-9661b134dd2b'),
    ],
    places: [
      {
        id: 'oia-sunset',
        name: '伊亚日落',
        category: 'attraction',
        durationHours: 2,
        cost: '免费',
        note: '提前占位，或去旁侧城堡看更安静的视角。',
        image: img('photo-1570077188670-e3a8d69ac5ff'),
      },
      {
        id: 'red-beach',
        name: '红沙滩',
        category: 'attraction',
        durationHours: 2.5,
        cost: '少量',
        note: '火山岩碎石，记得穿鞋下水。',
        image: img('photo-1507525428034-b723cf961d3e'),
      },
      {
        id: 'seafood',
        name: '费拉悬崖海鲜',
        category: 'food',
        durationHours: 2,
        cost: '¥¥¥',
        note: '点章鱼和白葡萄酒，日落座位需预订。',
        image: img('photo-1559339352-11d035aa65de'),
      },
      {
        id: 'cave-hotel',
        name: '洞穴酒店',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥¥¥',
        note: '伊亚贵但值一次；预算紧可住费拉。',
        image: img('photo-1613395877344-13d4a8e0d49e'),
      },
    ],
  },
  {
    id: 'chengdu',
    name: '成都',
    nameEn: 'Chengdu',
    region: '西南',
    country: '中国',
    tagline: '把日子过成火锅蒸汽。',
    summary:
      '熊猫是理由，茶馆和串串才是日常。上午去基地看投喂，下午在宽窄巷子以外的街巷喝茶，晚上为火锅留出两小时。',
    bestSeason: '3–6 月、9–11 月',
    daysSuggested: '3–5 天',
    budget: '中低',
    tags: ['城市', '美食', '放松'],
    hero: img('photo-1513415756790-2ac1bf9d2e4e'),
    gallery: [
      img('photo-1527118731500-50726593f8db'),
      img('photo-1552566626-52f8b828add9'),
      img('photo-1476224203421-9ac39bcb3327'),
    ],
    places: [
      {
        id: 'panda',
        name: '大熊猫繁育研究基地',
        category: 'attraction',
        durationHours: 3,
        cost: '¥',
        note: '八点开门就进，熊猫还在吃早餐。',
        image: img('photo-1527118731500-50726593f8db'),
      },
      {
        id: 'jinli-tea',
        name: '人民公园鹤鸣茶社',
        category: 'attraction',
        durationHours: 2,
        cost: '¥',
        note: '盖碗茶、耳穴、晒太阳，比景区更成都。',
        image: img('photo-1513415756790-2ac1bf9d2e4e'),
      },
      {
        id: 'hotpot',
        name: '蜀九香或小龙坎',
        category: 'food',
        durationHours: 2,
        cost: '¥¥',
        note: '微辣开胃，牛肉和黄喉先下。',
        image: img('photo-1569718212165-3a8278d5f624'),
      },
      {
        id: 'wide-narrow',
        name: '少城有礼民宿',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥',
        note: '住少城一带，走路去茶馆和酒馆。',
        image: img('photo-1590490360182-c33d57733427'),
      },
    ],
  },
  {
    id: 'iceland',
    name: '冰岛南岸',
    nameEn: 'South Iceland',
    region: '北欧',
    country: '冰岛',
    tagline: '瀑布、黑沙滩与极光的公路。',
    summary:
      '从雷克雅未克沿一号公路往东：塞里雅兰瀑布、维克黑沙滩、杰古沙龙冰湖。天气会改行程，把弹性写进计划。',
    bestSeason: '6–8 月极昼，9–3 月极光',
    daysSuggested: '6–8 天',
    budget: '高',
    tags: ['山野', '摄影', '自驾'],
    hero: img('photo-1504829857797-ddff29c27927'),
    gallery: [
      img('photo-1476610182048-b716b8518aae'),
      img('photo-1464822759023-fed622ff2c3b'),
      img('photo-1483728642387-6c3bdd6e60ee'),
    ],
    places: [
      {
        id: 'seljalandsfoss',
        name: '塞里雅兰瀑布',
        category: 'attraction',
        durationHours: 1.5,
        cost: '免费',
        note: '可以走到水帘后面，雨衣必带。',
        image: img('photo-1476610182048-b716b8518aae'),
      },
      {
        id: 'vik',
        name: '维克黑沙滩',
        category: 'attraction',
        durationHours: 2,
        cost: '免费',
        note: '离海浪远一点，回流很猛。',
        image: img('photo-1504829857797-ddff29c27927'),
      },
      {
        id: 'lamb',
        name: '羊肉汤与鱼汤',
        category: 'food',
        durationHours: 1,
        cost: '¥¥',
        note: '沿路加油站餐厅其实很稳。',
        image: img('photo-1547592166-23acba8d04a0'),
      },
      {
        id: 'cabin',
        name: '维克木屋',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥¥',
        note: '南岸住宿紧张，务必提前订。',
        image: img('photo-1449158743715-0a90ebb6d701'),
      },
    ],
  },
  {
    id: 'guilin',
    name: '桂林阳朔',
    nameEn: 'Guilin & Yangshuo',
    region: '华南',
    country: '中国',
    tagline: '漓江把山剪成剪影。',
    summary:
      '桂林是入口，阳朔才是停留处。竹筏或漓江精华段看喀斯特，晚上在西街以外找啤酒鱼，第二天骑行遇龙河。',
    bestSeason: '4–10 月',
    daysSuggested: '3–5 天',
    budget: '中低',
    tags: ['山野', '古镇', '徒步'],
    hero: img('photo-1464817739973-01294155c6c4'),
    gallery: [
      img('photo-1508804185872-d7badad00f7d'),
      img('photo-1501785888041-af3ef285b470'),
      img('photo-1470770841072-f978cf4d019e'),
    ],
    places: [
      {
        id: 'li-river',
        name: '漓江精华段',
        category: 'attraction',
        durationHours: 4,
        cost: '¥¥',
        note: '磨盘山到阳朔一段最经典。',
        image: img('photo-1464817739973-01294155c6c4'),
      },
      {
        id: 'yulong',
        name: '遇龙河骑行',
        category: 'attraction',
        durationHours: 3,
        cost: '¥',
        note: '租车沿河骑，遇到竹筏再下水。',
        image: img('photo-1501785888041-af3ef285b470'),
      },
      {
        id: 'beer-fish',
        name: '阳朔啤酒鱼',
        category: 'food',
        durationHours: 1.5,
        cost: '¥¥',
        note: '避开西街主入口，往巷子里走。',
        image: img('photo-1519708227418-c8fd9a32b7a2'),
      },
      {
        id: 'yangshuo-inn',
        name: '遇龙河畔客栈',
        category: 'stay',
        durationHours: 12,
        cost: '¥¥',
        note: '住河边，早上推窗就是田与山。',
        image: img('photo-1520250497591-112f2f40a3f4'),
      },
    ],
  },
]

export const themes = [
  { id: '古镇', label: '古镇慢游', hint: '石板、庭院、晨雾' },
  { id: '海岛', label: '海岛光线', hint: '悬崖、日落、盐风' },
  { id: '山野', label: '山野徒步', hint: '峰林、公路、瀑布' },
  { id: '城市', label: '城市烟火', hint: '茶馆、巷子、夜市' },
  { id: '美食', label: '为吃出发', hint: '火锅、怀石、海鲜' },
  { id: '摄影', label: '取景计划', hint: '蓝调、雾、长曝光' },
] as const

export function getDestination(id: string) {
  return destinations.find((item) => item.id === id)
}

export function searchDestinations(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return destinations
  return destinations.filter((item) => {
    const hay = [
      item.name,
      item.nameEn,
      item.country,
      item.region,
      item.tagline,
      item.summary,
      ...item.tags,
      ...item.places.map((place) => place.name),
    ]
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
}

export function destinationsByTag(tag: string) {
  return destinations.filter((item) => item.tags.includes(tag))
}

export const categoryLabel: Record<PlaceCategory, string> = {
  attraction: '景点',
  food: '美食',
  stay: '住宿',
}
