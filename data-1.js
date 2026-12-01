/* data-1.js · 首页 / 机制 / 地图 / 时间轴 */

const DONE = id => `<div style="margin-top:36px;display:flex;gap:14px;align-items:center;flex-wrap:wrap">
<button class="donebtn" data-done="${id}">标记本章节为已完成</button>
<a href="#next" data-next="${id}" style="font-size:13px">下一章 →</a></div>`;
/* 通用：图注 */
const FIG = (src, cap, srcNote, cls='') => `<figure class="${cls}"><img src="${img(src)}" alt="${cap}" loading="lazy"><figcaption>${cap}${srcNote?`<span class="src">来源：${srcNote}</span>`:''}</figcaption></figure>`;

HTML.home = `
<div class="hero">
  <img src="${img('群像封面.jpg')}" alt="重生2我独自逆袭 十位女主群像">
  <div class="ov"></div>
  <div class="tx">
    <h1>重生2：我独自逆袭 <em>· 终极最全超级攻略</em></h1>
    <p>36天全流程 · 十二生肖符咒 · 十四条角色线 · 武林大会 · 59项成就 · 64+结局 · 八大存档点 · 避坑辨伪。按游戏顺序排列，每一步都告诉你「第几天 / 去哪 / 做什么 / 为什么」。</p>
    <div class="tags"><span>Steam 正式版 2026-11-13 首发</span><span>¥58 原价</span><span>100GB 实拍素材</span><span>好评 95%（SteamDB）</span><span>整理 2026-12-01</span></div>
  </div>
</div>

<div class="grid g4" style="margin-bottom:24px">
  <div class="card hl"><div class="num">36<small>天</small></div><p>一个周目的完整周期，D4 暴富、D31 关键存档、D36 终局结算</p></div>
  <div class="card hl"><div class="num">12<small>枚</small></div><p>十二生肖符咒，唯一「真收集」，集齐解锁隐藏彩蛋</p></div>
  <div class="card"><div class="num">14<small>条</small></div><p>11 位主线女主 + 3 位配角的角色线，每条都有断线点</p></div>
  <div class="card"><div class="num">59<small>项</small></div><p>Steam 成就（≠ 64+ 结局，两套计数别混）</p></div>
</div>

<h2 class="sec"><span class="num">00</span>速读：先看这四句，再决定怎么玩</h2>
<p class="lead">这一作不是「选项游戏」，是「<em class="k">资源调度 + 限时事件</em>」的游戏。选错一句话通常还能救，<b>漏掉一个时间窗就直接断线</b>。</p>
<div class="grid g2">
  <div class="card hl"><div class="ct"> ① 行动力是唯一真货币</div><p>钱可以靠彩票在 D4 一次解决，行动力不行。上限靠买车（跑车→30），每日恢复靠 5～7 个来源叠加（社区实测每天可做到 18 点）。</p></div>
  <div class="card hl"><div class="ct"> ② D4 是全局分水岭</div><p>第 4 天彩票店解锁，用 SL 开出 300 万，<b>当天把钱全变成「不会消失的道具」</b>（跑车、属性、礼物、书），因为序章与部分剧情会清空现金。</p></div>
  <div class="card warn"><div class="ct"> ③ 支线会「断」，不是「等」</div><p>长时间不管某个角色、主线继续推进，她的支线永久关闭。每天先做限时事件（妹妹、救援、牌局、商战），再刷属性。</p></div>
  <div class="card warn"><div class="ct"> ④ 互斥结局必须靠存档分支</div><p>安冉、维多利亚、熙恩、李青铜、晓琪都是「二选一」写死。看到选项前先手动存档，看完一个结局再回档拿另一个。</p></div>
</div>

<h3>怎么用这份攻略</h3>
<ul>
  <li><b>第一次玩</b>：按左侧 <a href="#d1">04～08 逐日流程</a> 走，遇到「💾 存档」标记就存。</li>
  <li><b>想一次拿满成就</b>：按 <a href="#talis">09 符咒表</a> 逐条勾选，按 <a href="#saves">14 存档点</a> 布局分支。</li>
  <li><b>只想看剧情</b>：直接跳到 <a href="#chars">11 全角色</a> 挑一个专一攻略，其余当参考。</li>
  <li><b>卡住了</b>：顶部搜索框输入关键词（如「猪符咒」「D28」「婉瑜牌局」「贪杯」），直接跳到对应段落。</li>
</ul>

<div class="quick">
  <a href="#d1"><span class="ic">🧭</span><span class="t">序章与D1–3</span><span class="d">一次拿4成就+牛符咒</span></a>
  <a href="#d4"><span class="ic">🎰</span><span class="t">D4 彩票300万</span><span class="d">当天必买8项清单</span></a>
  <a href="#talis"><span class="ic">🔮</span><span class="t">十二符咒</span><span class="d">三个最易翻车点</span></a>
  <a href="#combat"><span class="ic">🥊</span><span class="t">武林大会赛程</span><span class="d">四场时间窗+三场必须输</span></a>
  <a href="#chars"><span class="ic">💬</span><span class="t">十四位角色线</span><span class="d">关键做法/断线点/结局</span></a>
  <a href="#ach"><span class="ic">🏆</span><span class="t">59项成就</span><span class="d">前30剧情+后29角色</span></a>
  <a href="#saves"><span class="ic">💾</span><span class="t">八大存档点</span><span class="d">少一个多一周目</span></a>
  <a href="#pitfall"><span class="ic">🚫</span><span class="t">十二条红线</span><span class="d">+网上四个假攻略</span></a>
</div>

<h3>三个口径声明</h3>
<div class="tw"><table><thead><tr><th>项目</th><th>官方 / 社区口径</th><th>说明</th></tr></thead><tbody>
<tr><td><b>结局总数</b></td><td>64+，其中 40+ 为女主相关</td><td>官方宣传口径；Steam 成就是 59 项，两者不是同一个计数器，<span class="red">别拿 59 当结局数</span></td></tr>
<tr><td><b>可攻略角色</b></td><td>10+</td><td>官方说法；本攻略按演员表与成就表拆出 11 位主线女主 + 3 个配角，共 14 条角色线，另有独狼结局</td></tr>
<tr><td><b>流程长度</b></td><td>36 天</td><td>第 36 天起床后可跑各角色地图结局，最后插符咒盘、进终局结算</td></tr>
<tr><td><b>配置要求</b></td><td>最低 i5-1155G7 / 8GB / 集显 / 110GB；推荐 i5-12400 / 16GB / 独显</td><td>Steam 商店页口径（18183 写的 16/32GB 为错误口径）</td></tr>
<tr><td><b>评价</b></td><td>好评 95%（review_score 9，SteamDB 11-30）；历史在线峰值 6,215</td><td>取数时点不同会有差异，以 Steam 实时为准</td></tr>
</tbody></table></div>

<h3>三阶段主线结构（来源：微博长评测 2026-11-20）</h3>
<div class="grid g3">
  <div class="card"><div class="ct"><span class="ic">①</span>屌丝阶段 · 赚房租</div><p>目标：赚够下一季度房租。白天上班晚上打工，两者都加压力，体力要分一部分减压。这一阶段没精力没财力追女生，核心是<b>兼职、彩票、神秘商店、符咒、盆栽</b>。</p></div>
  <div class="card"><div class="ct"><span class="ic">②</span>白领阶段 · 升职与攻略</div><p>升职加薪搬进公寓，上班不再强制坐班。帮公司解决难题事业节节攀升，顶头上司跳槽「大恒」把公司托付给你。<b>事业运爆棚但桃花运终结</b>，女性角色因各自原因一个个离开。</p></div>
  <div class="card warn"><div class="ct"><span class="ic">③</span>CEO 终盘 · 活下来</div><p>用几年带领公司上市，成为「大恒」总舵主许家英的眼中钉。每天早晨压力值加到超越上限，要靠降压药清零（<b>第二阶段药店降压药全买齐，第三阶段买不到</b>）。许家英绑架妹妹：一周目推荐舌战；最终与身体原主人决战，必须学会「反击」。</p></div>
</div>
${FIG('妹妹被欺负.jpg','开局：被迫魂穿到一个「LOSER」体内——父母出走、带着无血缘妹妹租住城中村、连房租都交不出；作为丝袜设计师被领导处处欺负抢功，最终吃安眠药自杀，你才能乘虚而入。','官方商店页 / 媒体转载截图')}
${DONE('home')}
`;

HTML.basics = `
<h1 class="pg"><em>01</em> 底层五机制：决定你能不能通关</h1>
<p class="pg-sub">游戏只有五个变量：行动力、金钱、压力、属性、时间。把这五个搞明白，剩下的都是执行。</p>

<h2 class="sec"><span class="num">1.1</span>行动力：上限 ≠ 恢复量</h2>
<p>每天的行动点由「<em class="k">上限</em>」和「<em class="k">当晚恢复量</em>」两部分决定。<b>上限只靠买车</b>，恢复量靠道具与冥想叠加。</p>
<div class="callout gold"><span class="lbl">三个必须记住的数字</span>
<p>① 社区实测每日恢复上限约 <b>18 点</b>；② 跑车把上限拉到 <b>30</b>（攻略圈通行说法）；③ 实机 Day 2 截图显示 <b>9/25</b>——差异来自是否已购车与版本，<b>以你自己面板为准</b>，不要拿别人的绝对值硬套。</p></div>
<h3>行动力全来源表</h3>
<div class="tw"><table><thead><tr><th>来源</th><th>效果</th><th>获取方式 / 时机</th><th>优先级</th></tr></thead><tbody>
<tr><td><b>吃饭</b></td><td>每天恢复行动力</td><td>每晚去吃饭：高级餐厅 200/299 元 <b>+4</b>；黄焖鸡米饭 15 元 <b>+3</b>（前期性价比最高）</td><td><span class="tag g">每日必做</span></td></tr>
<tr><td><b>包租婆蹭饭</b></td><td>+4 行动力（免费）</td><td>送水果时选「我也是网文作者」→之后每天去她家谈心蹭饭</td><td><span class="tag g">前期最强</span></td></tr>
<tr><td><b>电动车</b></td><td>每日行动力上限增加</td><td>前期降价时 <b>1999 元</b>买入（服装店/车辆栏「地道电动车」）</td><td><span class="tag b">前期</span></td></tr>
<tr><td><b>小型车 / 小汽车</b></td><td>上限 +5</td><td>4S 店 <b>24.9 万</b>（老陶口径 10 万）</td><td><span class="tag b">中期</span></td></tr>
<tr><td><b>跑车</b></td><td>上限 +10（→30）</td><td>4S 店 <b>249 万</b>，D4 彩票后立刻买</td><td><span class="tag r">D4 必买</span></td></tr>
<tr><td><b>CEO 飞机</b></td><td>+5 行动力</td><td>后期当上 CEO</td><td><span class="tag">终盘</span></td></tr>
<tr><td><b>魂系玩家认证</b></td><td>每天 +1</td><td>第一次大排档被小混混击败后，系统问是否降低 QTE 难度→选「<b>不降低 / 坚持</b>」</td><td><span class="tag g">D5 起</span></td></tr>
<tr><td><b>影分身卷轴</b></td><td>每天 +1</td><td>店员编号支线（便利店点店员脖子）</td><td><span class="tag g">D4 起</span></td></tr>
<tr><td><b>无字天书</b></td><td>第三天起每天 +1</td><td>书店购买，花 10 点行动力使用（直接用）</td><td><span class="tag g">D3–4</span></td></tr>
<tr><td><b>体能冥想天赋</b></td><td>每天 +1</td><td>体能达标后睡前冥想</td><td><span class="tag b">中期</span></td></tr>
<tr><td><b>猪符咒</b></td><td>装备后每天 +1</td><td>D10–16 早上开出租屋杂物（见 06 章）</td><td><span class="tag p">D10–16</span></td></tr>
<tr><td><b>天赋</b></td><td>加上限 / 减损耗 / 减惩罚</td><td>属性到 50/100/150/200 节点时睡前冥想点</td><td><span class="tag g">随时</span></td></tr>
<tr><td><b>药品</b></td><td>临时行动力</td><td>药店 +行动力药 ×5、小红丸、八宝粥</td><td><span class="tag">救急</span></td></tr>
<tr><td><b>SSS 体力天赋</b></td><td>每日 100+ 行动力恢复</td><td>当总裁前冥想把体力点满</td><td><span class="tag">终盘</span></td></tr>
</tbody></table></div>
<div class="callout tip"><span class="lbl">每日循环最优解</span><p>起床 → 先做限时事件（妹妹 / 救援 / 牌局）→ 再做属性与打工 → 剩余行动力 ≤12 就回家睡觉。睡觉同时回行动力、清部分压力、触发梦境事件。<b>回家前留 4 点行动力</b>，避免错过妹妹「生病同学」等片段；当天多余行动力会在睡觉时浪费，优先去健身房。</p></div>

<h2 class="sec"><span class="num">1.2</span>金钱：必须尽快「道具化」</h2>
<p>现金会被剧情清空，道具不会。所以 D4 拿到 300 万后的正确动作不是存着，而是<b>当天花完</b>：买跑车（行动力上限）、买属性（神秘商店）、买礼物（角色好感）、买书（如来神掌）、买空药店与便利店（消耗品）。</p>
<div class="callout warn"><span class="lbl">二周目别选「我是富豪」</span><p>序章会强制清零：二周目开「我是富豪」套餐送的 100 万，在序章剧情杀后基本等于没用。Steam 社区指南已明确记录，别指望带资进组。</p></div>

<h2 class="sec"><span class="num">1.3</span>压力：上限 120，满了直接坏结局</h2>
${FIG('属性面板.jpg','角色属性面板：左上为体能 / 智慧 / 魅力 / 酒量 / 道德五维，右侧为行动力 9/25、金钱、任务进度（攒钱 100%）；压力条 32/120（实机 Day 2）。顶部六个页签：地图 / 获得物 / 心愿 / 心愿 / 联系人 / 存档。','当快软件园转载官方截图（2026-11-20）')}
<p>压力来源：打工、上班、人情事件、「掏垃圾桶」（<b>每次 +15</b>）、练拳、深夜事件。减压手段：超市零食、快乐水、健身、按摩、睡前看手机；中后期当上产品总监后可以花钱一键清空。</p>
<div class="callout warn"><span class="lbl">生死线</span><p>压力满 = 崩溃结局。成就「辞职信不用写了」+「SL 大法」可以同一次拿，但那是故意去撞的；<b>正常流程请把压力压在 100 以下</b>。第三阶段（CEO）每天早晨压力直接超上限，药店已关门——<b>中期结束前把降压药买够</b>。</p></div>

<h2 class="sec"><span class="num">1.4</span>属性：五项，各有硬门槛</h2>
<p>很多对话选项是「<em class="k">属性不够就灰掉</em>」，不是随机判定。</p>
<div class="tw"><table><thead><tr><th>属性</th><th>作用</th><th>提升方式</th><th>硬门槛 / 节点</th></tr></thead><tbody>
<tr><td><b>体能</b></td><td>战斗胜负、挪箱子等体力判定、QTE 容错</td><td>健身房、公园练习、拳击；盆栽每次浇水 <b>+15</b>；钢铁侠战衣</td><td><b>151</b> → 猪符咒（D10–16）；<b>400</b> → 成就「我能干一整天」+ 冥想升级技能；SSS：每日 100+ 行动力恢复</td></tr>
<tr><td><b>智慧</b></td><td>公司任务、舌战、剧情选项</td><td>上班「摸鱼」界面什么都不操作 <b>+20</b>；书店、事件；盆栽读书 <b>+15</b></td><td><b>100</b> 后转攻体能；<b>150</b> → 便利店兼职升区域经理；<b>400</b> → 成就「比策划聪明」；SSS：刮彩票必中</td></tr>
<tr><td><b>魅力</b></td><td>剧情选项、女主好感判定</td><td>日常行为与主线奖励；服装店买衣服；盆栽唱歌 <b>+15</b>；蓝色妖姬套装 <b>+150</b>；女鬼撕符饰品 +20</td><td><b>200</b> → 羊符咒门槛（D30–34）；<b>600</b> → 成就「芳心纵火犯」+ 床上冥想全员好感 +99（放最后做）</td></tr>
<tr><td><b>酒量</b></td><td>拼酒、女主喝酒剧情、赵总酒局</td><td>蛇符咒直接拉到 <b>200</b>、药店酒神药 / +300 酒量药</td><td>非优先属性；D28 赵总酒局是例外（见 07 章）</td></tr>
<tr><td><b>道德</b></td><td>正负触发不同剧情</td><td>剧情选择</td><td><b>正</b> → 公园老大爷教军体拳（猴符咒）；<b>20</b> → 成就「正义的伙伴」；道德负数不教拳；龙符咒战败分支需正道德</td></tr>
<tr><td><b>压力</b></td><td>过载即死</td><td>减压：降压药、零食、睡前看手机、按摩店</td><td>上限 120；第三阶段药店关门，中期囤药</td></tr>
</tbody></table></div>
<div class="callout tip"><span class="lbl">属性速成三件套（社区实测）</span><p>① 盆栽每天早一次晚一次，一直浇水（每次 +15 体能；读书满 +15 智慧，唱歌 +15 魅力）；② 神秘商店解锁后每天属性买满；③ 靠换装备堆门槛。按这个节奏，<b>19 天可到 600 魅力、22 天可到 400 体能 / 智慧</b>。</p></div>
<div class="callout warn"><span class="lbl">600 魅力是双刃剑</span><p>魅力 600 的冥想会给所有女主好感 +99。想拿「你算计我！」这类低好感结局，<b>必须在冥想之前做完</b>。顺序错了就只能二周目。</p></div>

<h3>冥想与天赋</h3>
<ul>
<li>每天睡前冥想：早一天点天赋，多一天 buff（官方 Tips 第 2 条）。</li>
<li>每项数值到了 <b>50 / 100 / 150 / 200</b> 这类节点，第一时间在睡前冥想把天赋点了；晚一天影响都很大。</li>
<li>天赋类型：增加行动力上限、减少行动力损耗、减少负面惩罚；体能天赋尤其关键（中期战斗任务增多，且体能天赋加行动力）。</li>
<li>满级向：体力 SSS（当总裁前冥想，每日 100+ 行动力恢复）、智慧 SSS（刮彩票必中）、魅力 SSS（全角色好感 +99）。</li>
</ul>

<h2 class="sec"><span class="num">1.5</span>时间：限时事件与「回合」</h2>
<p>任务面板会显示「剩余 N 回合」（实机截图里是「攒钱 剩余 6 回合」）。这意味着部分任务不是「今天不做明天还能做」，而是有硬倒计时。角色的专属事件同理，<b>错过就是断线</b>。</p>
<div class="tw"><table><thead><tr><th>事件类型</th><th>行为</th><th>应对</th></tr></thead><tbody>
<tr><td><b>限时主线</b>（房租、公司任务）</td><td>显示剩余回合，超时失败</td><td>每天先清主线倒计时</td></tr>
<tr><td><b>角色专属事件</b></td><td>当回合不出现即消失</td><td>每天按「妹妹 → 其他角色」顺序清</td></tr>
<tr><td><b>武林大会</b></td><td>固定天数窗口，过期不补</td><td>按 <a href="#combat">10 章赛程表</a>打</td></tr>
<tr><td><b>符咒</b></td><td>多数有窗口，少数可补</td><td>按 <a href="#talis">09 表</a>逐条勾</td></tr>
</tbody></table></div>
${DONE('basics')}
`;

HTML.map = `
<h1 class="pg"><em>02</em> 城市地图与点位：先把地图记住，再谈效率</h1>
<p class="pg-sub">官方口径：基本每个点位都有隐藏要素（奇怪的店员、盆栽、黄焖鸡米饭等），不探索也不影响主线。但其中一半是符咒 / 成就 / 角色线的必经点。</p>

<h2 class="sec"><span class="num">2.1</span>实机地图总览</h2>
${FIG('地图_实机Day2_社区指南.jpg','正式版实机地图（Day 2）：顶部六个页签是全部系统入口（地图 / 获得物 / 心愿 / 心愿 / 联系人 / 存档），右上是三条命脉——行动力、压力、金钱。图中可见：4S 店、高级餐厅、健身房、按摩店、药店、公园、便利店、服装店、出租屋、黄焖鸡米饭、垃圾堆、理发店、社区厨房；右下角「未发现地点 1」说明至少还有一个隐藏点位。','Steam 社区指南截图（玩家实机）')}
${FIG('城市大地图_Day5.jpg','城市大地图（Day.5，官方宣传图）：公园、药店、彩票店、服装店、书店、健身房、理发店、便利店、商场、4S 店、酒吧、咖啡店、天桥等点位。中央黄色光标处为「恭喜你找到彩蛋，快乐水」的提示气泡——每个点位都藏着类似彩蛋。','官方商店页截图（当快软件园转载）')}
<div class="callout info"><span class="lbl">地图阅读法</span><p>左上「Day.N」是当前天数；右上三条是行动力 / 压力 / 金钱；点位上的<b>头像图标</b>表示该处有角色事件，<b>闪光点</b>表示可拾取 / 可交互，<b>黄色光标</b>是当前选中地点。右下角「未发现地点 N」是尚未踩亮的隐藏点位计数。</p></div>

<h2 class="sec"><span class="num">2.2</span>点位速查表（16 个点位 + 隐藏要素）</h2>
<div class="tw"><table><thead><tr><th>点位</th><th>白天</th><th>夜间</th><th>关键用途 / 隐藏要素</th></tr></thead><tbody>
<tr><td><b>出租屋</b></td><td>妹妹剧情、盆栽（早晚照顾）、床头柜密码 <b>798</b>、杂物/箱子（猪符咒）、炒股</td><td>睡觉、梦境事件、女鬼 / 洞洞女、手机减压</td><td><span class="tag r">每天必回</span> 回家前留 4 行动力；垃圾箱在附近</td></tr>
<tr><td><b>便利店</b></td><td>买零食 / 八宝粥、买空触发晓琪保镖线</td><td>兼职（日结）、点店员脖子（影分身卷轴，店员编号最后一步）</td><td><span class="tag g">行动力来源</span> + 兼职证（成就「比驴强」：11 张升区域经理 + 智慧≥150，再满 17 张）</td></tr>
<tr><td><b>药店</b></td><td>行动力药 ×5、感冒药、降压药、+300 酒量药、小蓝片、全属性针、伸腿瞪眼丸、酒神；卖蝌蚪</td><td>—</td><td><span class="tag r">D4 后买空</span> 针拿到就用；店员编号 3 号；<b>中期结束前囤够降压药</b>（后期关门）</td></tr>
<tr><td><b>神秘商店</b></td><td>—</td><td>D2 晚开启（地图右下 / 理发店右侧烂尾楼，蓝色光标）</td><td><span class="tag r">全局最重要商店</span> 虎符咒 20 万、属性点、QTE 完成道具 3999、十二生肖罗盘 5000；老板娘欧利艾（曼波女）</td></tr>
<tr><td><b>公园</b></td><td>买如来神掌（乞丐）、练拳（D30 前 125 熟练度）、老大爷军体拳（猴符咒，需道德正）、三本书</td><td>「玩器材」左下闪光点（鼠符咒）、跑步事件</td><td><span class="tag p">武学与符咒核心点</span></td></tr>
<tr><td><b>酒馆 / 酒吧</b></td><td>D5 起婉瑜线</td><td>拼酒：生命之水 40 元请老板娘（蛇符咒）</td><td><span class="tag p">D5 起开放</span> 蛇符咒 5 轮对话；打牌故意输 15 万；D33–34 最后牌局</td></tr>
<tr><td><b>罗勇三号棚</b></td><td>武林大会四场（D18–34）</td><td>—</td><td><span class="tag r">固定窗口</span> 鸡符咒 / 狗符咒 + 成就「武林宗师」</td></tr>
<tr><td><b>老式咖啡店</b></td><td>D30–34 交影分身卷轴（羊符咒）</td><td>—</td><td><span class="tag p">D30–34</span> 需魅力≥200；另有「利用他」3 亿分支（互斥）</td></tr>
<tr><td><b>4S 店</b></td><td>小型车 24.9 万（+5）、跑车 249 万（+10）</td><td>—</td><td><span class="tag r">行动力上限唯一来源</span> 店员编号 2 号</td></tr>
<tr><td><b>按摩店</b></td><td>兼职（选美女客人）、233 号林小雨线</td><td>—</td><td>赚钱 + 林小雨线；兼职「适当即可」，过度会提前结束游戏</td></tr>
<tr><td><b>服装店</b></td><td>西装 ¥1500、钢铁战衣 50 万、切尔西鞋、死库水、紫色丝巾、蓝色妖姬（买光后再去 +150 魅力）</td><td>—</td><td>属性与送礼；店员编号 5 号</td></tr>
<tr><td><b>理发店</b></td><td>兼职赚钱、高级理发</td><td>右侧烂尾楼 = 神秘商店入口</td><td>店员编号 11 号</td></tr>
<tr><td><b>彩票店</b></td><td>D4 解锁刮刮乐；两瓶香水（礼物）</td><td>—</td><td><span class="tag r">D4 分水岭</span> SL 300 万，留 1 张给李青铜；店员编号 4 号</td></tr>
<tr><td><b>书店</b></td><td>无字天书（用）、如来神掌、葵花宝典（<b>不要用</b>）；晓琪线</td><td>—</td><td>店员编号 7 号；晓琪每天带零食投喂</td></tr>
<tr><td><b>健身房</b></td><td>体能、拳击（反击 + 闪避）、女教练</td><td>—</td><td>店员编号 9 号；400 体能冥想升级</td></tr>
<tr><td><b>垃圾堆</b></td><td>翻找：第 7 次→马符咒，第 8 次→蟑螂诱饵 / 蟑螂语翻译</td><td>同上；蟑螂哥每晚偷东西</td><td><span class="tag r">每次 +15 压力</span> 分多晚做；偷酒吧→蛇符咒、偷神秘商店→牛符咒</td></tr>
<tr><td><b>黄焖鸡米饭</b></td><td>15 元 +3 体力</td><td>—</td><td>前期性价比最高的饭</td></tr>
<tr><td><b>高级餐厅</b></td><td>200 / 299 元 +4 体力</td><td>—</td><td>包租婆蹭饭解锁前的主力</td></tr>
<tr><td><b>云顶酒店</b></td><td>D18–22 李青铜海选（4 场）</td><td>—</td><td>追梦线必需</td></tr>
<tr><td><b>大排档</b></td><td>古惑仔（中期小 Boss，前期别惹）、小混混（魂系认证）、「策划的呼唤」补招式</td><td>—</td><td>首战故意输拿认证；第二次赢拿 First Blood</td></tr>
<tr><td><b>天桥</b></td><td>住别墅后右下角，头套男→「招募」得传奇套 / 传奇小雨伞（龙符咒）</td><td>—</td><td>30 多天；伞用于结局对战灵体</td></tr>
<tr><td><b>商场</b></td><td>白天找妹妹（可存档体验）</td><td>—</td><td>D4 后</td></tr>
</tbody></table></div>
${FIG('城中村出租屋.jpg','城中村出租屋：开局一张床，还得交租。右上角显示「已达成 дома，该起床了」与自动存档触发提示；行动力 0/10、压力 0、金钱 ¥0。','官方 / 媒体截图')}
${FIG('服装店.jpg','商店界面示例（服装店）：左侧为「西装套装 ¥1500」详情——中生牛马的神器，主打一个性价比，属性：魅力+5；右侧列表含精致打火机、地道电动车通勤、小白鞋、丝巾、西装套装（+1500）、虎式西装。右上：行动力 4/6、压力 0、金钱 ¥33333。','TapTap 官方 Demo 页截图')}
${DONE('map')}
`;

HTML.timeline = `
<h1 class="pg"><em>03</em> 36 天五阶段总览：先建立整体节奏感</h1>
<p class="pg-sub">哪一段该攒钱、哪一段该打、哪一段只能收尾。逐日清单在 04～08 章。</p>
<div class="tw"><table><thead><tr><th>阶段</th><th>天数</th><th>唯一目标</th><th>必须完成</th><th>可以放弃</th></tr></thead><tbody>
<tr><td><b class="grn">生存期</b></td><td>序章 + D1–3</td><td>活下来、摸清地图</td><td>4 个序章成就、牛符咒、床头柜 798、神秘商店开启、探索全地点、D3 必买清单</td><td>兼职、打架、彩蛋</td></tr>
<tr><td><b class="gld">暴富期</b></td><td>D4–9</td><td>把现金变成资产</td><td>彩票 SL 300 万、跑车、买空商店、影分身、无字天书、魂系认证、婉瑜线开、晓琪投喂</td><td>炒股、按摩店</td></tr>
<tr><td><b class="blu">冲刺期</b></td><td>D10–16</td><td>属性达标 + 猪符咒</td><td>猪符咒（体能≥151 / 行动力≥13）、包租婆儿子打赢、D16 本杰明下跪、如来神掌开练</td><td>支线闲聊</td></tr>
<tr><td><b class="prp">武斗期</b></td><td>D17–29</td><td>限时事件全清</td><td>猴符咒、武林前三场、大排档补招式、D28 赵总酒局（≥11 次）、如来神掌 125</td><td>刷钱（此时已不缺）</td></tr>
<tr><td><b class="red">收束期</b></td><td>D30–36</td><td>分支与终局</td><td>羊 / 狗 / 龙符咒、D31 安冉救援存档、婉瑜牌局、维多利亚重逢、熙恩商战、D36 收尾顺序</td><td>无关支线</td></tr>
</tbody></table></div>
<div class="callout gold"><span class="lbl">节奏口诀</span><p>「<b>前三天保命，第四天暴富，中间堆属性，后半程只做限时</b>」。任何一天如果行动力还有 15 点以上却不知道该干嘛，说明你在漏事件，去把地图每个点踩一遍。</p></div>

<h2 class="sec"><span class="num">3.1</span>关键节点时间轴</h2>
<div class="tl">
  <div class="it key"><div class="d">序章</div><div class="w">药丸等倒计时→「留在现实」(最速通关) · 「阳光彩虹小白马」(那个) · 走廊连点「向右」4次(没有彩蛋，别试了 + 牛符咒)</div><div class="m">一次拿 4 成就 + 1 符咒，错过牛符咒只能靠蟑螂哥补</div></div>
  <div class="it"><div class="d">D1</div><div class="w">床头柜 798 · 上班摸鱼 · 初见包租婆嘲讽 · 首战必败 · 妹妹剧情全清</div></div>
  <div class="it"><div class="d">D2 晚</div><div class="w">独自去地图右下蓝色光标→神秘商店开启（欧利艾「查看情况」）</div></div>
  <div class="it"><div class="d">D3</div><div class="w">探索日：所有点位踩一遍；买公园三本书、零食八宝粥、水果、行动力药×5、感冒药、体能衣鞋、高级理发；晚上翻垃圾箱</div></div>
  <div class="it key"><div class="d">D4</div><div class="w">彩票店解锁→SL 300 万（留 1 张）→当天买完 8 项：跑车 249 万 / 神秘商店买空 / 药店买空 / 便利店买空 / 书店（除葵花宝典）/ 紫丝巾打火机 / 香水 / 钢铁战衣</div><div class="m">全局分水岭；D4 后别再存现金</div></div>
  <div class="it"><div class="d">D4–5</div><div class="w">买感冒药留体力，晚上有事件（官方 Tips 第 11 条）</div></div>
  <div class="it"><div class="d">D5</div><div class="w">酒馆开放→婉瑜线；健身房冲体能 + 学拳击；大排档首战故意输拿魂系认证</div></div>
  <div class="it"><div class="d">D9–15</div><div class="w">包租婆儿子出现→选战斗打赢（成就「连我爸爸都没打过我」）</div></div>
  <div class="it key"><div class="d">D10–16 早上</div><div class="w">体能≥151 且行动力≥13 → 出租屋「杂物」→「打开」→ 猪符咒</div><div class="m">只有早上能拿，窗口 7 天</div></div>
  <div class="it"><div class="d">D16</div><div class="w">打赢本杰明→「半泽附身，让他下跪！」（成就「打脸时刻！」）</div></div>
  <div class="it"><div class="d">D17–29 白天</div><div class="w">公园「玩器材」找练拳老人→道德正→「想」→答题→关自动 QTE 故意失败→猴符咒</div></div>
  <div class="it"><div class="d">D18–20</div><div class="w">武林第一场：马保国（常规）</div></div>
  <div class="it"><div class="d">D18–22</div><div class="w">云顶酒店李青铜海选 4 场，每场给「10 分完美」</div></div>
  <div class="it"><div class="d">D22–24</div><div class="w">武林第二场：魔法少女（常规）</div></div>
  <div class="it"><div class="d">D25–27</div><div class="w">李青铜好感≥16 表白前存档（最强经纪人 / 一个人的明星 二选一）</div></div>
  <div class="it key"><div class="d">D26–27</div><div class="w">武林第三场：坤拳（鸡哥）——拒绝假赛→赢→鸡符咒</div></div>
  <div class="it key"><div class="d">D28</div><div class="w">赵总酒局：连续「自己喝」≥11 次→成就「贪杯」；需蛇符咒（酒量 200）+ 酒神药</div><div class="m">进局前单独存档</div></div>
  <div class="it"><div class="d">D30 前</div><div class="w">如来神掌熟练度 125（白天公园练）</div></div>
  <div class="it"><div class="d">D30–34</div><div class="w">老式咖啡店：魅力≥200 交卷轴→羊符咒（或「利用他」→3 亿，互斥）</div></div>
  <div class="it key"><div class="d">D31</div><div class="w">安冉医院救援——救援前单独存档 A（晓琪「十年结局」要求救援未完成）；以人类状态打赢→「猎魔人」</div><div class="m">全流程最关键的一个存档</div></div>
  <div class="it"><div class="d">D31–34</div><div class="w">武林第四场：叶六（需打过第二阶段）→赢→狗符咒；输→学咏春（互斥）</div></div>
  <div class="it"><div class="d">D31–34</div><div class="w">包租婆：答应安排她儿子工作</div></div>
  <div class="it"><div class="d">D33–34</div><div class="w">婉瑜最后牌局（行动力≥8、好感≥31、笙哥拔枪选「牺牲自己」）；维多利亚重逢选挽回</div></div>
  <div class="it"><div class="d">D34</div><div class="w">熙恩秘书事件；D35 商战「问秘书」→搜出窃听项链→放走（好）/ 折磨（黑暗）/ 18 次抽她（彩蛋）</div></div>
  <div class="it"><div class="d">D35</div><div class="w">公司主线「报警」→最终决战→龙符咒（真如来神掌赢 / 正道德战败接受身体）；解决赵总→CEO</div></div>
  <div class="it key"><div class="d">D36</div><div class="w">各角色地图结局（每个前存档）→ 神秘商店 5000 买符咒盘（需 12/12）→ 回出租屋「插入道具」→ 终局结算；维多利亚最后对话前存档（带你回去 / 可是…）；不选任何女主→「孤寡孤寡」</div></div>
</div>
${DONE('timeline')}
`;
