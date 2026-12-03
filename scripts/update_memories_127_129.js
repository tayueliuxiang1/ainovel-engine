const fs = require('fs');

// 1. 更新 chapter_summaries.md
let sumContent = fs.readFileSync('02_memories/chapter_summaries.md', 'utf8');
const sumAppend = '- 第127章《第一百二十七章 宝鸡峡前立石墩》：贞观四年三月初三上巳节，苏白押送第一批水硬石浆与冷锻包钢铁轨抵关西咽喉陈仓宝鸡峡。此处水深两丈余、桃花春汛湍急，前隋建桥三次被毁。苏白测明水下三尺卵石下为完整花岗岩母石，设计锐角破浪双壁木围堰大沉箱压重咬合岩床，手摇双活塞铜泵排空内水，顺斜坡溜槽浇筑天工水硬碎石混凝浆并以熟铁长钎夯实；夜半山洪暴发冲击，墩体毫发无损、铁锤砸出火星。半月之内五座流线型石墩跨过宝鸡峡架起工字钢梁与铁轨，彻底打通入陇山第一道水险。\n- 第128章《第一百二十八章 大散关下凿石道》：三月十五，工程车列进抵大散关百里花岗岩绝壁窄道。关西马帮头目杜三爷贿赂工部录事张世明克扣盐肉煽动民夫散工，苏白令禁军当场搜出五百贯银票锁拿送御史台，查抄马帮私栈赏军，随即以莱州精盐肥肉麦饼稳住三千民夫。针对千年硬岩大锤难凿死穴，苏白指挥沿山崖红线每三尺钻打两尺半深孔，灌入强烧纯白生石灰块注水后以硬木楔死死闷封；半个时辰后生石灰水化膨胀产生万斤静力，三百排孔齐刷刷劈开整面十丈绝壁，碎石正好填平深沟成为两丈半宽坦途，十日凿穿大散关。\n- 第129章《第一百二十九章 火龙试跑登陇首》：三月下旬铁轨西进八十里抵陇山主峰陇首大坡（关山岭），十二里四度半陡坡前，二十匹烈马与十六头挽牛拉不动八万斤重载平车。苏白调出由沸流水半寸熟铁板冷铆横卧二十四火管铁锅炉、两具精铸青铜双头大汽筒、分配滑阀及错开九十度曲柄连杆组成的大唐首台有压双向火汽铁龙车。炉膛烧焦炭催出三倍大气压猛烈白汽，汽笛长啸喷吐浓烟，八万斤物资在无牛马牵引下一炷香狂飙直冲陇首坡顶，令兵部尚书李靖叹服天工改世，大唐正式跨入钢铁火汽纪元。\n';
if (!sumContent.includes('第一百二十七章')) {
  if (sumContent.includes('## 历史归档版本')) {
    sumContent = sumContent.replace('## 历史归档版本', sumAppend + '\n## 历史归档版本');
  } else {
    sumContent += '\n' + sumAppend;
  }
  fs.writeFileSync('02_memories/chapter_summaries.md', sumContent, 'utf8');
  console.log('chapter_summaries.md updated');
}

// 2. 更新 technology_state.md
let techContent = fs.readFileSync('02_memories/technology_state.md', 'utf8');
const techAppend = '44. 双壁流线型围堰沉箱水下混凝土筑墩、生石灰静态爆岩开山与有压双向火汽铁龙机车大成（第127-129章大成）：\n   - 流线型双壁木围堰与天工水硬碎石混凝浆：尖船头减阻双壁杉木围堰填泥石压重切入河床母岩，抽空水沙后顺溜槽灌注高炉矿渣灰、三成河沙与四成碎青石混凝浆，二十四时辰迎抗洪峰如花岗岩不毁。\n   - 强烧生石灰水化静力爆岩法：顺岩层节理钻两尺半深斜孔灌装强烧纯白生石灰，注水以带刺青冈栎硬木楔封死，借水化膨胀两倍静力定向整片劈开十丈花岗岩绝壁，兼顾开山与填谷筑基，无火药震荡安全高效。\n   - 有压双向火汽铁龙机车（早期蒸汽机车）：半寸熟铁板双排冷铆横卧二十四紫铜火管锅炉、黄铜重锤弹簧安全哨、两侧精铸青铜双头汽筒与自动分配滑阀，借错开九十度曲柄连杆消除死点直接驱动四尺生铁巨轮，拖带八万斤重载列车自主爬越四度半十二里陡坡，开启大唐移动热力牵引纪元。\n';
if (!techContent.includes('双壁流线型围堰沉箱水下混凝土筑墩')) {
  const target = '## 二、后续待开发技术储备库';
  if (techContent.includes(target)) {
    techContent = techContent.replace(target, techAppend + '\n' + target);
  } else {
    techContent += '\n' + techAppend;
  }
  fs.writeFileSync('02_memories/technology_state.md', techContent, 'utf8');
  console.log('technology_state.md updated');
}

// 3. 更新 character_state.md
let charContent = fs.readFileSync('02_memories/character_state.md', 'utf8');
const charAppendSu = '第127至129章亲自押运水硬石浆与铁轨西进，在宝鸡峡以流线木沉箱水下浇筑五座万年石墩，大散关查办张世明以生石灰静力爆岩凿穿百里绝壁，并于陇首大坡亲自驾驶大唐首台有压双向火汽铁龙车牵引八万斤重车登顶，震惊军神李靖。';
if (!charContent.includes('第127至129章亲自押运水硬石浆与铁轨西进')) {
  charContent = charContent.replace('年方弱冠（二十岁）。', charAppendSu + '年方弱冠（二十岁）。');
}
const charNew = '\n- 宋文昌（陈仓县令，正七品上）：率陈仓三百水工全力协同苏白跨越宝鸡峡，亲眼见证水硬碎石混凝墩迎抗桃花汛，长揖折服。\n- 张世明与杜三爷（原工部营缮司七品录事与关西马帮大头领，已锁拿查抄退场）：第128章收受五百贯买路银扣发民夫盐肉企图逼停铁路，被当场搜出凭契押送御史台并查抄私栈充作赏钱，隔离退场。\n';
if (!charContent.includes('宋文昌（陈仓县令')) {
  charContent += charNew;
}
fs.writeFileSync('02_memories/character_state.md', charContent, 'utf8');
console.log('character_state.md updated');

// 4. 更新 world_state.md
let worldContent = fs.readFileSync('02_memories/world_state.md', 'utf8');
const worldAppend = '\n- 贞观四年三月初三至三月下旬（飞架宝鸡峡、凿穿大散关、铁龙登陇首）：陈仓宝鸡峡五座水硬混凝石墩合龙通轨，大散关十丈绝壁由生石灰静力爆破凿通八十里双线铁道，有压双向火汽铁龙机车拖八万斤物资成功翻越二百余丈陇首大坡，大唐西北铁路与火汽动力的钢铁洪流正式直插陇右河西。\n';
if (!worldContent.includes('飞架宝鸡峡、凿穿大散关')) {
  worldContent += worldAppend;
}
fs.writeFileSync('02_memories/world_state.md', worldContent, 'utf8');
console.log('world_state.md updated');

// 5. 更新 plot_tracker.md
let plotContent = fs.readFileSync('02_memories/plot_tracker.md', 'utf8');
const plotCoordOld = '- 当前剧情坐标：贞观四年二月廿二日（蓝田水力机械造纸与延寿坊铜祖模铅锡活字油烟印书大成，崇仁坊百二十文官书击碎卢崔世家书局垄断；两仪殿接高昌截断丝路急报，太宗拨专款三十万贯命苏白调水硬石浆、铁轨与火汽提水机西出陇山开辟西域铁道）。';
const plotCoordNew = '- 当前剧情坐标：贞观四年三月下旬（流线木沉箱水硬混凝桥飞架宝鸡峡，锁拿贪官马帮后以生石灰静力爆岩凿通大散关八十里石道，大唐首台有压双向火汽铁龙机车牵引八万斤重车自主登顶两百丈陇首大坡，李靖盛赞天工改世，铁道剑指河西高昌）。';
if (plotContent.includes(plotCoordOld)) {
  plotContent = plotContent.replace(plotCoordOld, plotCoordNew);
}
const plotItems = '    - 第127章宝鸡峡前立石墩：三月初三陈仓宝鸡峡桃花汛水深两丈，苏白用双壁尖头流线木围堰沉箱切入河底花岗岩基床，排空泥水后浇筑天工水硬碎石混凝浆，迎抗春汛洪峰毫发无损，半月五墩飞架宝鸡峡合龙铁轨。\n    - 第128章大散关下凿石道：三月十五大散关百里硬岩绝壁，工部录事张世明勾结关西马帮杜三爷克扣民夫盐肉阻挠筑路，当场锁拿抄没私栈赏军。苏白用强烧生石灰灌入三百排孔加水木楔封死，静力膨胀一夜劈平十丈峭壁，十日凿通大散关。\n    - 第129章火龙试跑登陇首：三月下旬面对十二里四度半陡坡牛马力竭死局，苏白亮出二十四火管锅炉配双头青铜汽筒与错开九十度曲柄连杆之有压双向火汽铁龙车，白汽轰鸣自主拖带八万斤重车冲上陇首绝顶，李靖震撼宣告高昌末日已至。\n';
if (!plotContent.includes('第127章宝鸡峡前立石墩')) {
  plotContent += '\n' + plotItems;
}
fs.writeFileSync('02_memories/plot_tracker.md', plotContent, 'utf8');
console.log('plot_tracker.md updated');

// 6. 更新 confirmed_chapters.md
let confContent = fs.readFileSync('02_memories/confirmed_chapters.md', 'utf8');
const confItems = '- 第127章《第一百二十七章 宝鸡峡前立石墩》（2336字，状态：待发布）\n- 第128章《第一百二十八章 大散关下凿石道》（2357字，状态：待发布）\n- 第129章《第一百二十九章 火龙试跑登陇首》（2313字，状态：待发布）\n';
if (!confContent.includes('第127章')) {
  if (!confContent.endsWith('\n')) confContent += '\n';
  confContent += confItems;
  fs.writeFileSync('02_memories/confirmed_chapters.md', confContent, 'utf8');
  console.log('confirmed_chapters.md updated');
}

// 7. 更新 story_graph.json
const g = JSON.parse(fs.readFileSync('02_memories/story_graph.json', 'utf8'));
g.last_updated_chapter = 129;
g.updated_at = new Date().toISOString();

// 更新苏白节点
const subaiNode = g.nodes.find(n => n.id === 'char_subai');
if (subaiNode) {
  subaiNode.location = '陈仓宝鸡峡 / 大散关 / 陇首坡';
  subaiNode.last_updated = 129;
  subaiNode.notes += '；第127-129章水硬沉箱桥跨宝鸡峡、生石灰静力爆岩破大散关、驾有压双向火汽铁龙机车牵引八万斤重车登顶陇首坡。';
}

// 兑现伏笔 FB-015（高压双向火汽动力与铁轨车船结合——火汽铁龙机车落地）
const fb15 = g.nodes.find(n => n.id === 'fs_fb015_steam_power');
if (fb15) {
  fb15.resolved = true;
  fb15.status = 'resolved';
  fb15.resolution_chapter = 129;
  fb15.last_updated = 129;
  fb15.notes += '；第129章二十四紫铜火管铁锅炉加双头青铜汽筒与九十度曲柄连杆有压双向火汽铁龙车在陇首陡坡试跑成功，自主牵引八万斤物资登顶。';
}

// 更新伏笔 FB-016 进度
const fb16 = g.nodes.find(n => n.id === 'fs_fb016_west_railway');
if (fb16) {
  fb16.last_updated = 129;
  fb16.notes += '；第127-129章已飞架宝鸡峡、凿穿大散关八十里通道并凭火汽铁龙机车翻越陇首坡进入陇右。';
}

// 新增节点：宋文昌与张世明（已退场）
if (!g.nodes.find(n => n.id === 'char_song_wenchang')) {
  g.nodes.push({
    id: 'char_song_wenchang',
    type: 'character',
    name: '宋文昌',
    location: '岐州陈仓宝鸡峡',
    status: 'active',
    rank: '陈仓县令（正七品上）',
    faction: '大唐关西地方实干官',
    first_chapter: 127,
    last_updated: 128,
    notes: '第127章协助苏白完成宝鸡峡水下测深与流线沉箱桥墩建设，长揖折服。'
  });
}

if (!g.nodes.find(n => n.id === 'char_zhang_shiming')) {
  g.nodes.push({
    id: 'char_zhang_shiming',
    type: 'character',
    name: '张世明',
    location: '岐州大牢（已锁拿隔离）',
    status: 'removed',
    rank: '原工部营缮司七品录事',
    faction: '关西马帮利益勾结',
    first_chapter: 128,
    last_updated: 128,
    notes: '第128章收受马帮杜三爷五百贯银票克扣民夫盐肉阻挠大散关修路，当场搜出凭契送交御史台正法。'
  });
}

fs.writeFileSync('02_memories/story_graph.json', JSON.stringify(g, null, 2), 'utf8');
console.log('story_graph.json updated');
