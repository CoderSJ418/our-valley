// ===== 《我们的山谷》内容配置 ===== //
// 把这里的内容换成你们自己的故事！所有文案都集中在这个文件里。
window.SDV_DATA = {
  meta: {
    title: "OUR VALLEY",
    subtitle: "我们的山谷 · 一起种下的日子",
    anniv: "我们的纪念日",
    qixi: "七夕快乐",
    since: "" // 填你们的纪念日，如 "2023-08-12"，标题页会显示“已在一起 X 天”
  },
  crops: ["assets/parsnip.png", "assets/bluejazz.png", "assets/sweetgem.png", "assets/parsnip.png", "assets/bluejazz.png", "assets/sweetgem.png", "assets/parsnip.png", "assets/bluejazz.png", "assets/sweetgem.png"],
  memories: [
    { id: 1, phase: "初识", icon: "✨", text: "这里写你们第一次认识的故事：在哪里、说了什么、后来怎么样了。" },
    { id: 2, phase: "在一起", icon: "💌", text: "这里写决定在一起的那天。" },
    { id: 3, phase: "第一次", icon: "🍜", text: "第一次约会/第一次一起吃饭，具体一点更好。" },
    { id: 4, phase: "旅行", icon: "🌊", text: "一起去过的地方、闹过的笑话。" },
    { id: 5, phase: "日常", icon: "🍳", text: "一个只有你们懂的日常瞬间。" },
    { id: 6, phase: "吵过架", icon: "🌧️", text: "吵得最凶的一次，后来怎么和好的。" },
    { id: 7, phase: "承诺", icon: "🌱", text: "某句说出口就当真了的话。" },
    { id: 8, phase: "最近", icon: "🌙", text: "最近一件让你觉得“有他/她真好”的小事。" },
    { id: 9, phase: "以后", icon: "🌅", text: "对以后的期待，哪怕只有一句。" }
  ],
  letterIndex: 0,
  letterTitle: "致最想见的人",
  letterSign: ["—— 写给你\n", "—— 你的另一半\n"],
  letterDrafts: [
    "第一封信：写写你们是怎么认识的、在一起多久了、最想感谢对方什么。\n\n（把这段换成你的真心话）",
    "第二封信：写写未来的期待，一两个具体的小计划会更有画面感。"
  ],
  lanternWish: "愿我们年年岁岁，都在一起。",
  photoWall: {
    enabled: false, // 生成相册后改成 true（见 README）
    file: "photos.enc",
    hint: "提示：你们的纪念日数字"
  },
  npc: {
    name: "山谷第一村民",
    startHearts: 3,
    lines: ["今天也要好好吃饭。", "天冷了，记得加衣服。", "她说想你了。", "这块地有你们一起种过的东西。", "晚饭快好了。"],
    milestones: { 4: "好感度上升了。", 5: "好感度满星：她说，饭好了。" }
  },
  calendar: {
    year: 2026,
    month: 8,
    title: "我们的山谷",
    week: ["日", "一", "二", "三", "四", "五", "六"],
    events: [
      { day: 12, label: "纪念日", icon: "❤", text: "填你们的纪念日。" },
      { day: 19, label: "七夕", icon: "🏮", text: "七夕快乐。" }
    ]
  },
  fish: {
    name: "星星鱼",
    guaranteeAfter: 7,
    catchLines: ["钓到了！一尾星星鱼 ✨", "它说：七夕快乐。", "鳞片像银河一样亮。"],
    againLines: ["又一条！", "鱼篓快满了。"],
    failLines: ["差一点点！", "鱼溜了，再来一竿。"]
  },
  mining: {
    name: "云隐矿洞",
    rocks: 9,
    gemYears: {
      0: { year: "第一年", color: "#7cc4ff", text: "像初识那天的天空。" },
      1: { year: "第二年", color: "#7dffb0", text: "像一起走过的春天。" },
      2: { year: "第三年", color: "#ffd98a", text: "像今晚的星光。" }
    },
    emptyLines: ["只有回声。", "石头很硬，再来。", "镐子震得手麻，继续。"],
    allDone: "三颗宝石集齐了——遇见你，走近你，认定你。"
  },
  wishlist: [
    { id: "w1", text: "一起看一次日出" },
    { id: "w2", text: "学做对方最爱吃的一道菜" },
    { id: "w3", text: "养一只猫或狗，取个怪名字" },
    { id: "w4", text: "每年纪念日都不缺席" },
    { id: "w5", text: "去一个一直想去的地方" },
    { id: "w6", text: "拍一张正经合照挂墙上" }
  ]
};