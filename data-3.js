/* data-3.js · 符咒 / 战斗 / 角色 / 资源 */

const FIG3 = (src, cap, srcNote, cls='') => `<figure class="${cls}"><img src="${img(src)}" alt="${cap}" loading="lazy"><figcaption>${cap}${srcNote?`<span class="src">来源：${srcNote}</span>`:''}</figcaption></figure>`;
const DONE3 = id => `<div style="margin-top:36px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="donebtn" data-done="${id}">标记本章节为已完成</button><a href="#next" data-next="${id}" style="font-size:13px">下一章 →</a></div>`;
const CHK3 = (arr) => `<ul style="list-style:none;margin-left:0">` + arr.map(x => `<li><div class="chk-line"><span class="box"></span><span class="tx">${x}</span></div></li>`).join('') + `</ul>`;

/* 符咒卡 */
const TALIS = [
  {i:'01',z:'牛',w:'序章',how:'序章走廊连续点「向右」4 次，再点「向前」',key:'错过可打赢垃圾桶蟑螂，派它去神秘商店补拿',fx:'无（纯收集）',risk:false},
  {i:'02',z:'鼠',w:'夜间',how:'夜间进公园，点「玩器材」左下方闪光点',key:'无时间限制，但只在夜间出现（第 1 晚起）',fx:'无',risk:false},
  {i:'03',z:'马',w:'夜间',how:'夜间在垃圾桶反复「掏」，第 7 次获得；第 8 次给蟑螂诱饵 / 蟑螂语翻译',key:'每次 +15 压力，可分多晚做；是累计第 7 次，不是随机',fx:'无',risk:false},
  {i:'04',z:'兔',w:'全程',how:'给妹妹零花钱、做饭、外食、体能训练、辅导作业，累计触发',key:'不要省这点钱，零花钱不消耗行动力',fx:'无',risk:false},
  {i:'05',z:'蛇',w:'D5 起',how:'酒馆买「生命之水」（40 元）请婉瑜喝，5 轮对话全选让她自己喝',key:'顺序：客人→别委屈自己／客人／香水→红烧肉／香水→涩味／关于你→不错的生活',fx:'酒量直接拉到 200；成就「千杯不醉，只是微醺」',risk:false},
  {i:'06',z:'虎',w:'D2 起',how:'神秘商店花 20 万购买',key:'<b class="red">留在背包，千万别用——用了会变成黑虎符</b>',fx:'无',risk:true},
  {i:'07',z:'猪',w:'D10–16 早上',how:'回出租屋点「杂物」→「打开」',key:'门槛：体能 ≥151、行动力 ≥13；只有早上能拿',fx:'装备后每日行动力 +1',risk:true},
  {i:'08',z:'猴',w:'D17–29 白天',how:'公园「玩器材」找练拳老人，道德为正时选「想」，按顺序答题，关闭自动 QTE 故意失败',key:'答题：卢沟桥事变→1931 年→游击战→缅甸和云南→1945 年 8 月 15 日→平型关大捷',fx:'无；学会军体拳',risk:true},
  {i:'09',z:'鸡',w:'D26–27 白天',how:'罗勇三号棚，拒绝假赛并击败坤拳（坤哥）',key:'接受假赛就拿不到；坤哥会躲如来神掌',fx:'无',risk:false},
  {i:'10',z:'羊',w:'D30–34 白天',how:'先点便利店员脖子拿影分身卷轴；到老式咖啡店选「交出卷轴」',key:'门槛：魅力 ≥200；卷轴已学过也能用；与「利用他」3 亿互斥',fx:'无（另有 3 亿分支）',risk:false},
  {i:'11',z:'狗',w:'D31–34 白天',how:'罗勇三号棚击败叶六（需打过第二阶段）',key:'失败会改教咏春，拿不到符咒；打前存档',fx:'无',risk:false},
  {i:'12',z:'龙',w:'D35',how:'公司主线选「报警」，进入最终决战',key:'可用真·如来神掌走胜利分支；或保持正道德，战败后选「接受身体」',fx:'无；另：住别墅后天桥招募头套男得传奇套',risk:false},
];

HTML.talis = `
<h1 class="pg"><em>09</em> 十二生肖符咒全解：12 枚，一枚都不能漏</h1>
<p class="pg-sub">符咒是这套游戏唯一的「真收集」。集齐后买符咒盘（5000），第 36 天插入，会解锁大量结局视频与「现在我要许愿了」成就，所有剧情可跳过。时间少的玩家优先做符咒线。</p>
${FIG3('修改器_物品面板.jpg','道具体系一览（修改器物品面板截图，仅供参考）：头部、衣服、配饰、鞋子、载具、消耗品、其他——可见传奇小雨伞、红宝石、护士套餐、伸腿瞪眼丸等。注意虎符咒在<b>消耗品栏</b>，不在配饰栏。','游侠网 / 游民星空修改器文章（2026-11-17）')}
<div class="talis">
${TALIS.map(t => `<div class="t${t.risk?' risk':''}"><span class="zi">${t.z}</span><div class="h"><b>${t.z}符咒</b><span class="idx">#${t.i} · ${t.w}</span>${t.risk?'<span class="tag r">易翻车</span>':''}</div><div class="w"><b>获取：</b>${t.how}</div><div class="w" style="margin-top:6px"><b>关键：</b>${t.key}</div><div class="fx"><span class="tag g">效果</span> ${t.fx}</div></div>`).join('')}
</div>
<h2 class="sec"><span class="num">9.1</span>三个最容易翻车的</h2>
<div class="grid g3">
  <div class="card warn"><div class="ct">① 虎符咒</div><p>买了<b>千万别用</b>，用了会变成「黑虎符」，收集判定失败。它在消耗品栏，不在配饰栏，别手滑。</p></div>
  <div class="card warn"><div class="ct">② 猴符咒</div><p>必须<b>关掉自动 QTE 并故意失败</b>，赢了就没有。前提：道德为正。</p></div>
  <div class="card warn"><div class="ct">③ 猪符咒</div><p>两个硬门槛（体能 151、行动力 13），且<b>只有 D10–16 早上</b>能拿。</p></div>
</div>
<div class="callout tip"><span class="lbl">补拿机制</span><p>牛符咒错过可以打赢垃圾桶蟑螂、派它去神秘商店补；马符咒是累计第 7 次掏垃圾桶，不是随机；蛇符咒遇到婉瑜后也可以派蟑螂去酒馆补。<b>其余符咒基本没有补救通道</b>。蟑螂哥偷几次后它的家会被端、永久下线。</p></div>
<h2 class="sec"><span class="num">9.2</span>我的收集进度（点击勾选）</h2>
${CHK3(TALIS.map(t => `<b class="gld">${t.z}符咒</b> · ${t.w} · ${t.how}`))}
${DONE3('talis')}
`;

HTML.combat = `
<h1 class="pg"><em>10</em> 战斗系统与武林大会</h1>
<p class="pg-sub">战斗有血量、技能槽、QTE 判定。真正难的不是操作，是「时间窗」和「道具开关」。</p>
${FIG3('战斗界面.jpg','实拍战斗界面：上方敌人血条「坤哥-马保国」，下方玩家体力条与格挡槽；通过 QTE 完成攻防。','官方 PV 截图')}
${FIG3('QTE演示.jpg','QTE 演示（Demo）：屏幕出现方向按键提示，需及时反应。官方在 Demo 后降低了 QTE 门槛；正式版仍偏难。','官方 PV 截图')}
${FIG3('战斗技能标注.jpg','技能栏：普通攻击、精神攻击、组合拳（左）；军体拳、如来神掌（右）。','官方 PV 截图（游民星空转载）')}

<h2 class="sec"><span class="num">10.1</span>技能清单</h2>
<div class="tw"><table><thead><tr><th>技能</th><th>获取</th><th>说明</th></tr></thead><tbody>
<tr><td><b>普通攻击 / 精神攻击 / 组合拳</b></td><td>初始或早期</td><td>基础输出</td></tr>
<tr><td><b>军体拳</b></td><td>公园老大爷（需道德正，D17–29）</td><td>伤害一般；学习时 QTE 全空可得猴符咒（先卸下跳过道具）</td></tr>
<tr><td><b>如来神掌</b></td><td>公园乞丐（先买），熟练度 125 / 25 次实战后白天公园练习遇乞丐打通任督二脉</td><td>秒杀几乎所有敌人；坤哥会躲；最终 Boss 与吸血鬼三段需剧情杀</td></tr>
<tr><td><b>咏春</b></td><td>比武大赛输给叶六</td><td>与狗符咒不可兼得</td></tr>
<tr><td><b>防守反击 / 闪避</b></td><td>健身房学拳击</td><td>对坤哥等 QTE 有效；终局「反击」是必需</td></tr>
<tr><td><b>吸血鬼回血</b></td><td>吸血鬼少女线全部完成</td><td>强力回血，有如来神掌后用处不大</td></tr>
<tr><td><b>真如来神掌</b></td><td>学会如来神掌后最终决战第三阶段</td><td>击破身体原主人</td></tr>
<tr><td><b>传奇小雨伞 / 传奇套</b></td><td>天桥头套男（龙符咒）</td><td>「打自己」时使用直接结束战斗</td></tr>
</tbody></table></div>

<h2 class="sec"><span class="num">10.2</span>战斗成长路线</h2>
<div class="tw"><table><thead><tr><th>阶段</th><th>学什么</th><th>在哪学</th><th>效果</th></tr></thead><tbody>
<tr><td>前期</td><td>防守反击、闪避</td><td>健身房 / 拳击</td><td>小混混随便打；减伤</td></tr>
<tr><td>中期</td><td>如来神掌（125 熟练度）</td><td>公园（D30 前）</td><td>主力输出</td></tr>
<tr><td>中期</td><td>军体拳（故意失败）</td><td>公园老人（D17–29）</td><td>拿猴符咒 + 开启补技能</td></tr>
<tr><td>后期</td><td>真·如来神掌</td><td>乞丐</td><td>龙符咒胜利分支</td></tr>
<tr><td>后期</td><td>其余招式补齐</td><td>大排档「策划的呼唤」</td><td>成就「武术大师」</td></tr>
</tbody></table></div>

<h2 class="sec"><span class="num">10.3</span>三场「必须输」的战斗</h2>
<div class="tw"><table><thead><tr><th>战斗</th><th>为什么要输</th><th>输了给什么</th></tr></thead><tbody>
<tr><td>第 1 天剧情战</td><td>剧情必败，无法改变</td><td>成就「不是打不过，是尊重剧情」</td></tr>
<tr><td>大排档首战</td><td>主动输，选「坚持」</td><td>魂系玩家认证（每天 +1 行动力）</td></tr>
<tr><td>军体拳 QTE</td><td>故意全空</td><td><b class="gld">猴符咒</b></td></tr>
</tbody></table></div>
<div class="callout info"><span class="lbl">手残方案</span><p>设置里可以降低格挡难度；神秘商店的「QTE 完成」道具 3999 元，装备后直接判定成功。但记住——<b>学军体拳前必须卸下它</b>。</p></div>

<h2 class="sec"><span class="num">10.4</span>武林大会四场赛程</h2>
<div class="tw"><table><thead><tr><th>场次</th><th>时间窗</th><th>对手</th><th>特殊规则</th><th>奖励</th></tr></thead><tbody>
<tr><td><b>第一场</b></td><td>D18–20</td><td>马保国</td><td>常规战斗</td><td>晋级</td></tr>
<tr><td><b>第二场</b></td><td>D22–24</td><td>魔法少女</td><td>常规战斗</td><td>晋级</td></tr>
<tr><td><b>第三场</b></td><td><b>D26–27</b></td><td>坤拳（鸡哥）</td><td><span class="tag r">拒绝假赛</span>；之后的跳舞也要赢</td><td><b class="gld">鸡符咒</b></td></tr>
<tr><td><b>第四场</b></td><td>D31–34</td><td>叶六（上届冠军）</td><td>需击败第二阶段；输了改教咏春</td><td><b class="gld">狗符咒</b></td></tr>
</tbody></table></div>
<p>地点：罗勇三号棚。四场全赢 → 成就「武林宗师」。先存档再打。</p>
${DONE3('combat')}
`;

const CHARS = [
  {n:'妹妹',act:'赵雪敏 饰',img:'妹妹_校服.jpg',open:'D1 起（每天限时）',
   how:'每天先做她的剧情；睡前接触、做饭、给零花钱；回家前留 4 行动力；第 19 天后问铁盒，第 30 天左右打开',
   risk:'漏一天就可能断线；铁盒不问＝没有结婚结局；平日行为决定黑化 / 绿茶',
   ends:['缘份的天空（伪）','我的妹妹不可爱','绿茶养成记'],
   tip:'戏份最多、最容易断线的女主。36 天触发在一起的好结局；「绿茶养成记」= 累计第 5 次选「抱怨」。被绑架救援：报警最快最简单；亲自救潜入走「右边」→「拆雷」。'},
  {n:'晓琪（书店小齐）',act:'钟小淇 饰',img:'',open:'D5 起',
   how:'每天带零食投喂（可直接买空便利店成为保镖）；陪她体验生活；公司医疗会议选「见」→「继续投入」→「脑机接口」或「吸血鬼血清」',
   risk:'第 31 天安冉救援前的存档决定「十年结局」分支；「说好的一辈子」要求不能完成吸血鬼剧情，且开会不能用脑机接口',
   ends:['有的是时间','说好的一辈子，少一秒都不算'],
   tip:'最后得知她身患绝症时日无多。微博评测：晓琪是作者最喜欢角色，两个剧情——死在你怀里 / 治好了环游世界。'},
  {n:'婉瑜（酒馆老板娘）',act:'桥曜娜 饰',img:'酒吧老板娘与大哥.jpg',open:'D5 起',
   how:'每天喝酒聊天＋送礼（紫丝巾、精致打火机、小众香水、鲜花×2）；蛇符咒那套 5 轮对话；第一次牌局按剧情先输 15 万；D33–34 留 ≥8 行动力、好感 ≥31，笙哥拔枪选「牺牲自己」',
   risk:'送礼别送啤酒；低好感会滑进「你算计我！」；好感高了最后一次与大哥打牌才能联手扳倒大哥',
   ends:['谁玩谁','千杯不醉，只是微醺','这个选项真的有人点？','你算计我！'],
   tip:'成熟御姐型，气质明艳，气场很强。'},
  {n:'安冉（吸血鬼少女）',act:'严冉 饰',img:'吸血鬼_教堂.jpg',open:'中期回家路上',
   how:'满足吸血要求、签契约、有求必应；D31 医院救援以人类状态打赢；终局问是否转变时存档',
   risk:'救援是「剧情杀」性质的测试；结局二选一必须回档；她妈妈的测试剧情杀必输',
   ends:['人类的赞歌','我不做人啦','猎魔人'],
   tip:'完成后获「吸血鬼回血」技能。'},
  {n:'李青铜（模特）',act:'麦嘉怡 饰',img:'模特李青铜.jpg',open:'D1 起（公司）',
   how:'每天去公司闲聊听八卦；D18–22 云顶酒店看完 4 场海选、每场给「10 分完美」；D19–23 MCN 问遍话题（喝酒聊天全部聊完才能阻止她加入 MCN）；D25–27 好感 ≥16 表白前存档；彩票留 1 张给她做「幸福时刻」',
   risk:'MCN 那段不聊完，她就真的加入 MCN；表白分支会提前结束流程',
   ends:['最强经纪人','一个人的明星'],
   tip:'追明星梦时建议存档：两个结局——走到一起直通结局 / 放手追梦（30 多天她跑到豪宅阳台诉苦收留）。'},
  {n:'维多利亚（公司老板）',act:'章滢 饰',img:'',open:'主线',
   how:'完成全部公司任务；D33–34 重逢选挽回；D36 点「Victoria 还在等我..」前存档',
   risk:'纯主线推进即可，几乎不会漏',
   ends:['共创巅峰','平淡幸福'],
   tip:'解决赵总麻烦后你成为 CEO，她跳槽「大恒」；30 多天遇失意的她→挽回。微博评测：她的剧情线是全作最好的。'},
  {n:'熙恩（公司秘书）',act:'玛萨咪 饰',img:'办公室互动.jpg',open:'D30 后',
   how:'每天聊天互动，下班才能约会；D34 秘书事件；D35 商战选「问秘书」；审问时搜出窃听项链→控制住→放走她',
   risk:'放走＝好结局；「折磨她」＝黑暗结局，不可逆；间谍环节搜她身体→项链是监视设备',
   ends:['恋爱要在下班后','无法拒绝的条件','你成功引起了我的注意'],
   tip:'隐藏「秘书结局」：所有卧底选项全部选「隐忍」。审问时连续 18 次「抽她」= 彩蛋成就。'},
  {n:'林小雨（按摩店 233 号）',act:'钟婉淇 饰',img:'',open:'中期',
   how:'按摩店点 233 号并持续聊天关心；酒店借她 15 万；后期收到还钱消息再去找她，准备 2000 万让她做老板娘',
   risk:'15 万必须借，不借就没有后续；她拿钱后消失拉黑你，30 多天还钱真相大白',
   ends:['足下真心','生病的爸'],
   tip:''},
  {n:'包租婆',act:'vamoko 饰',img:'包租婆.jpg',open:'D1 起',
   how:'送水果时选「我也是网文作者」再去蹭饭（+4 行动力）；D9–15 遇她儿子选战斗并获胜；D31–34 答应安排工作；D36 回去见她',
   risk:'蹭饭是前期最稳定的行动力来源，需要一定魅力',
   ends:['我也是本地人','连我爸爸都没打过我'],
   tip:'棕褐色大波浪卷发，看似温顺内敛，情绪都写在脸上。'},
  {n:'植物娘（盆栽）',act:'—',img:'',open:'D1 起',
   how:'每天早晚各照顾一次（浇水 / 晒太阳 / 听歌 / 讲故事）；给植物喝酒加速成长拿能力果实；吃她结的大补丸加属性；搬家后继续推进；最后到阳台找她',
   risk:'只有早上照顾＝好感满也会在搬家后消失',
   ends:['护林员'],
   tip:'全游戏最关键 NPC，无论攻略谁都每天留一点行动力给她——这是游戏少有的剧情伏笔。约 30 天豪宅平台看到她出生。'},
  {n:'女鬼（女阿飘）',act:'—',img:'',open:'中期',
   how:'答应让她留下；白天找老道士拿两次符；回家当着她的面撕毁符咒',
   risk:'配角，攻略简单；36 天「阴间共存」结局无片段，只有一张 PPT 图',
   ends:['Happy Ghost'],
   tip:'撕符给 +20 魅力饰品。Exophase：15.32% 玩家获得。'},
  {n:'欧利艾（神秘商店老板娘 / 曼波女）',act:'77 饰',img:'',open:'D2 晚',
   how:'D2 晚独自去地图右下蓝色光标处开启；初遇选「查看情况」；买光她的货；选「教她穿」；用掉她留下的纸条；收到假货商人短信后花 2 万或讲道理拿被子，再送回去；神秘商店出任务就去送被子',
   risk:'被子任务一旦出现要尽快做',
   ends:['X ÆA-Xii'],
   tip:'36 天一起裹被子去太空。'},
  {n:'余月（笔友）',act:'AIGC 豆妹 饰',img:'',open:'全程',
   how:'一路回信，及时完成她的事件，第 36 天赴约',
   risk:'魅力 600 后好感必满，但仍要赴约',
   ends:['阿廖莎，不要怕'],
   tip:''},
  {n:'洞洞女（偷窥孔）',act:'—',img:'',open:'中期',
   how:'公寓多次查看小孔；发现骗保后选「报告」，再选「打错了」；最后报警不说→跳阳台→男人要掐死女人时去帮忙',
   risk:'选错就断线',
   ends:['偷窥孔'],
   tip:'拥有后解锁全视频。36 天有 PPT 图结局。'},
];

HTML.chars = `
<h1 class="pg"><em>11</em> 十四位角色线：11 位主线女主 + 3 位配角</h1>
<p class="pg-sub">角色名的官方来源是百度百科演员表、FMVDB 演职员表与 B 站官方演员表。网上流传的「苏婉晴」「于晓琪是妹妹」均为错误信息，辨伪见 <a href="#pitfall">15 章</a>。</p>
<div class="callout gold"><span class="lbl">总原则</span><p>好感度不是最重要的，<b>千万不能错过任务</b>，一旦错过基本断线。好感不够不用担心：魅力 600 后去床上觉醒，所有女主 +99 好感（放最后做）。一周目追女主不超过 3 位（2 位合适），全通需二周目。中期「拍宣传物料」人情战至少维持 3–4 个角色好感。</p></div>
<div class="fgrid c4">
  <figure><img src="${img('上线海报_十位女主.jpg')}" alt="上线海报十位女主" loading="lazy"><figcaption>上线海报：十位女主群像<span class="src">来源：官方商店页</span></figcaption></figure>
  <figure><img src="${img('妹妹_校服.jpg')}" alt="妹妹" loading="lazy"><figcaption>妹妹（无血缘）<span class="src">来源：官方</span></figcaption></figure>
  <figure><img src="${img('酒吧老板娘与大哥.jpg')}" alt="酒吧老板娘与大哥" loading="lazy"><figcaption>酒吧老板娘婉瑜与大哥<span class="src">来源：官方</span></figcaption></figure>
  <figure><img src="${img('包租婆.jpg')}" alt="包租婆" loading="lazy"><figcaption>包租婆<span class="src">来源：官方</span></figcaption></figure>
  <figure><img src="${img('模特李青铜.jpg')}" alt="模特李青铜" loading="lazy"><figcaption>模特李青铜<span class="src">来源：官方</span></figcaption></figure>
  <figure><img src="${img('吸血鬼_教堂.jpg')}" alt="吸血鬼教堂" loading="lazy"><figcaption>吸血鬼安冉 · 教堂<span class="src">来源：官方</span></figcaption></figure>
  <figure><img src="${img('办公室互动.jpg')}" alt="办公室互动" loading="lazy"><figcaption>公司办公室互动（维多利亚 / 熙恩线）<span class="src">来源：官方</span></figcaption></figure>
  <figure><img src="${img('实验室.jpg')}" alt="实验室" loading="lazy"><figcaption>实验室（晓琪医疗线 / 蟑大螂）<span class="src">来源：官方</span></figcaption></figure>
</div>
${CHARS.map(c => `<div class="chr">
  <div class="ph">${c.img?`<img src="${img(c.img)}" alt="${c.n}" loading="lazy">`:`<div class="no">暂无实拍图<br>（游戏内为真人 FMV）</div>`}</div>
  <div>
    <div class="nm">${c.n}<span class="act">${c.act}</span></div>
    <div class="kv">
      <div><div class="k">开启</div><div class="v">${c.open}</div></div>
      <div><div class="k">结局</div><div class="v ends">${c.ends.map(e=>`<span class="tag g">${e}</span>`).join('')}</div></div>
    </div>
    <p style="margin-top:10px"><b style="color:var(--gold)">关键做法：</b>${c.how}</p>
    <p><b style="color:var(--red)">断线 / 翻车点：</b>${c.risk}</p>
    ${c.tip?`<p class="sub" style="font-size:13px">${c.tip}</p>`:''}
  </div>
</div>`).join('')}

<h2 class="sec"><span class="num">11.1</span>通用好感机制</h2>
<div class="tw"><table><thead><tr><th>机制</th><th>规则</th><th>怎么用</th></tr></thead><tbody>
<tr><td>好感获取</td><td>对话、送礼、约会、事件</td><td>每天优先清「当回合」事件，送礼按角色偏好</td></tr>
<tr><td>断线</td><td>长时间不管 + 主线推进 = 支线永久关闭</td><td>每天至少碰一次每个在推的角色</td></tr>
<tr><td>全员 +99</td><td>魅力 600 后床上冥想</td><td>放最后做，否则低好感结局全废</td></tr>
<tr><td>专一 vs 全要</td><td>专一稳，全要需要时间管理</td><td>一周目建议专一 2–3 个，二周目再全收</td></tr>
<tr><td>二周目</td><td>开局可选套餐加基础属性，重复片段按 Q 跳过，数值与金钱起点更高</td><td>一周目随性体验，二周目再按本表系统收割</td></tr>
</tbody></table></div>
${FIG3('主菜单_女主.jpg','主菜单：继续游戏 / 新周目 / 画廊图鉴 / 读案存档 / 档案设定 / 退出。多周目与图鉴回看是本作核心体验之一。','官方商店页截图')}
${DONE3('chars')}
`;

HTML.economy = `
<h1 class="pg"><em>12</em> 钱与资源</h1>
<p class="pg-sub">D4 之后你就不缺钱了。但如果你想冲「我对钱没有兴趣」（现金 100 亿），需要另一套打法。</p>
<h2 class="sec"><span class="num">12.1</span>四条赚钱路径对比</h2>
<div class="tw"><table><thead><tr><th>路径</th><th>收益</th><th>时间</th><th>风险 / 限制</th></tr></thead><tbody>
<tr><td><b>彩票 SL</b></td><td>300 万（可反复刷）</td><td>D4</td><td>需要手动存档回档；留 1 张给李青铜</td></tr>
<tr><td><b>按摩店兼职</b></td><td>单次数百到数千</td><td>前期</td><td>消耗行动力；选美女客人触发补丁剧情；属女主线，过度会提前结束游戏</td></tr>
<tr><td><b>便利店兼职</b></td><td>稳定日结</td><td>夜间</td><td>累计 11 张证升区域经理（智慧≥150），17 张拿「比驴强」</td></tr>
<tr><td><b>炒股</b></td><td>看本金</td><td>白天公寓</td><td>收益必须变现才计入现金；老陶建议「不要碰，浪费时间」</td></tr>
<tr><td><b>药店卖蝌蚪</b></td><td>前期现金流</td><td>前期提高体力后</td><td>—</td></tr>
<tr><td><b>公司小青蛙</b></td><td>公司收益 + 个人收入</td><td>走老板线</td><td>类似「淘金者」小游戏；加时间速度、带炸弹，垃圾直接炸</td></tr>
<tr><td><b>打牌（酒吧老板娘）</b></td><td>—</td><td>婉瑜线</td><td>记得故意输给她 15 万</td></tr>
</tbody></table></div>
<h2 class="sec"><span class="num">12.2</span>冲 100 亿的正确姿势</h2>
<ol>
  <li>D30–34 老式咖啡店，便利店员分支选「<b>利用他</b>」→ 直接 3 亿（与羊符咒互斥）。</li>
  <li>白天公寓「炒股」，用本金滚，记得点<b>变现</b>——不变现不计入现金。</li>
  <li>彩票可以继续 SL 刷，但效率远低于炒股。</li>
  <li>目标：现金 &gt; 100 亿 → 成就「我对钱没有兴趣」。</li>
</ol>
<h2 class="sec"><span class="num">12.3</span>资源分配优先级</h2>
<div class="tw"><table><thead><tr><th class="n">顺位</th><th>买什么</th><th>理由</th></tr></thead><tbody>
<tr><td class="n">1</td><td>跑车（249 万）</td><td>行动力上限，全局复利</td></tr>
<tr><td class="n">2</td><td>属性（神秘商店每天买满）</td><td>对话门槛 + 600 魅力冥想</td></tr>
<tr><td class="n">3</td><td>QTE 完成道具（3999）</td><td>战斗跳过，省时间</td></tr>
<tr><td class="n">4</td><td>角色礼物</td><td>好感与结局前置</td></tr>
<tr><td class="n">5</td><td>消耗品（药、八宝粥）</td><td>应急</td></tr>
<tr><td class="n">6</td><td>符咒盘（5000）</td><td>第 36 天前买即可</td></tr>
</tbody></table></div>
<h2 class="sec"><span class="num">12.4</span>商店道具价目（已知）</h2>
<div class="tw"><table class="compact"><thead><tr><th>类别</th><th>道具</th><th>价格 / 条件</th><th>效果 / 用途</th></tr></thead><tbody>
<tr><td>载具</td><td>电动车</td><td>1999（降价时）</td><td>每日行动力增加</td></tr>
<tr><td>载具</td><td>小型车</td><td>24.9 万</td><td>上限 +5</td></tr>
<tr><td>载具</td><td>跑车</td><td>249 万（4S 店）</td><td>上限 +10</td></tr>
<tr><td>服装</td><td>西装套装</td><td>¥1500</td><td>魅力 +5</td></tr>
<tr><td>服装</td><td>钢铁战衣 + 切尔西鞋</td><td>50 万</td><td>堆体能（猪符咒 151 门槛）</td></tr>
<tr><td>服装</td><td>死库水、紫色丝巾</td><td>—</td><td>剧情道具 / 婉瑜礼物</td></tr>
<tr><td>服装</td><td>蓝色妖姬套装</td><td>服装店买光后再去一次</td><td>+150 魅力</td></tr>
<tr><td>书店</td><td>无字天书</td><td>—</td><td>花 10 行动力使用，每天 +1 行动力</td></tr>
<tr><td>书店</td><td>葵花宝典</td><td>—</td><td><span class="red">不要用</span></td></tr>
<tr><td>药店</td><td>降压药</td><td>—</td><td>减压力；后期药店关门，中期囤够</td></tr>
<tr><td>药店</td><td>感冒药</td><td>—</td><td>第 4–5 天买，留体力</td></tr>
<tr><td>药店</td><td>+300 酒量药 / 酒神</td><td>—</td><td>女主喝酒剧情前 / 赵总酒局前</td></tr>
<tr><td>药店</td><td>+行动力药 / 小红丸 / 小蓝片 / 全属性针</td><td>—</td><td>行动力救急 / 属性</td></tr>
<tr><td>药店</td><td>伸腿瞪眼丸</td><td>—</td><td>后面才吃</td></tr>
<tr><td>酒馆</td><td>生命之水</td><td>40</td><td>请婉瑜喝→拼酒拿蛇符咒</td></tr>
<tr><td>便利店</td><td>人字拖 ×5</td><td>—</td><td>5 回合拍死蟑螂哥</td></tr>
<tr><td>神秘商店</td><td>虎符咒</td><td>20 万</td><td>符咒（别用）</td></tr>
<tr><td>神秘商店</td><td>十二生肖罗盘</td><td>5000</td><td>咒盘</td></tr>
<tr><td>神秘商店</td><td>QTE 完成道具</td><td>3999</td><td>所有 QTE 自动判定成功（学军体拳前卸下）</td></tr>
<tr><td>神秘商店</td><td>属性点</td><td>每晚可买</td><td>后期全买</td></tr>
<tr><td>事件</td><td>魂系玩家认证</td><td>选「不降低 QTE 难度」</td><td>每天 +1 行动力</td></tr>
<tr><td>事件</td><td>影分身卷轴</td><td>店员编号支线</td><td>每天 +1 行动力</td></tr>
<tr><td>事件</td><td>传奇小雨伞 / 传奇套</td><td>天桥头套男</td><td>对灵体直接结束战斗</td></tr>
<tr><td>事件</td><td>蟑螂语翻译</td><td>翻垃圾桶第 8 次</td><td>与蟑螂哥相关</td></tr>
<tr><td>假货商人</td><td>被子</td><td>20000（或讲道理）</td><td>送神秘商店老板娘</td></tr>
</tbody></table></div>
${DONE3('economy')}
`;
