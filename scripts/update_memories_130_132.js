const fs = require('fs');

// 1. 更新 chapter_summaries.md
let sumContent = fs.readFileSync('02_memories/chapter_summaries.md', 'utf8');
const sumAppend = '- 第130章《第一百三十章 凉州城外种草方》：贞观四年四月初八，铁道越过陇首坡推进至河西重镇凉州城西。午后西风卷黄沙掩埋三里铁轨，凉州都督李大亮忧心流沙埋道死局。苏白带领两千民夫在铁路迎风侧三十丈宽沙坡上，将干麦秸、芦苇与红柳枝以钝铁锹踩成三尺见方的十里连绵麦草方格沙阵，成功阻滞狂风将流沙锁死在原地；同时在火龙机车前端加装左右四十五度八字弧面清沙铁犁配钢丝轨槽刷，彻解流沙埋轨之忧，当夜军民篝火煮羊汤庆功。\n- 第131章《第一百三十一章 黑风口上立水塔》：四月下旬铁道跨越甘州肃州抵玉门关外八十里荒漠咽喉黑风口。面临高昌填埋七口浅井且西北井水苦咸极易在锅炉结碱垢爆管之死局，苏白凿出九丈半深砾石机井并建起三丈六尺高水硬石浆储水高塔配五万斤铁水箱，用常压冷凝火汽提水机抽水，再经石灰纯碱澄清水池脱除钙镁水碱与沙炭双层过滤后打入高塔，配合生铁摇臂长鹤管半盏茶灌满机车三千斤水箱。四月廿八子夜高昌死士阿史那浑率五百骑偷袭放火，遭站台二号火龙车拉响汽笛喷吐灼热白汽惊马，被梁猛五百玄甲破阵营以叠片钢弩全歼残敌并生擒主将。\n- 第132章《第一百三十二章 铁龙直抵玉门关》：五月初五端午佳节，全长一千五百余里的关西至玉门关包钢双线铁道历时三个多月全线合龙。侯君集与李大亮出关十里列阵，受阻胡商齐聚站台。苏白亲自督运的两台「双机重联」火汽铁龙车喷吐白烟长啸进站，拖挂二十四节重车四天三夜直运二十五万斤玄甲战马与精麦军械抵玉门，损耗不足一成。西域康国、于阗、吐火罗使节惊恐拜服天朝天威，当场呈献高昌吐鲁番地下坎儿井秘密水源图籍与城防舆图，侯君集誓师半月后出关荡平高昌。\n';
if (!sumContent.includes('第一百三十章')) {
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
const techAppend = '45. 麦草方格流沙固轨阵、八字清沙铁犁、火汽深井高塔鹤管与锅炉去碱澄清净水体系（第130-132章大成）：\n   - 三尺见方麦草方格沙障：利用麦秸、芦苇与红柳枝踩入流沙一尺形成网格风墙，消减贴地风速将流沙锁死在网格内部，连绵十里护住河西铁轨免遭沙埋。\n   - 车艏八字弧面清沙铁犁与轨槽钢丝刷：铆接于火龙机车前端最低梁下，以四十五度锐角高速将轨面浮沙向四丈外排开。\n   - 沙漠深井高架水塔与摇臂鹤管快灌体系：九丈半深砾石井配火汽提水机抽水，经石灰纯碱澄清水池沉淀脱除钙镁苦碱硬垢并经沙炭过滤，打入三丈六尺高水硬石浆水塔铁水箱，通过配重摇臂长鹤管半盏茶灌满三千斤机车水箱。\n   - 双机重联有压火汽列车编组：两台有压双向火汽铁龙车首尾重联，一口气牵引二十四节重车四天三夜驰骋一千五百里戈壁直抵玉门，单趟直运二十五万斤军资。\n';
if (!techContent.includes('麦草方格流沙固轨阵')) {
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
const charAppendSu = '第130至132章于凉州扎起十里麦草方格固沙护轨、在黑风口建立深井去碱净水高架水塔、并驾双机重联火汽铁龙车拖二十四节重车四天三夜直抵玉门关，接过西域商使呈献之高昌坎儿井水图，铺平平定高昌大道。';
if (!charContent.includes('第130至132章于凉州扎起十里麦草方格')) {
  charContent = charContent.replace('年方弱冠（二十岁）。', charAppendSu + '年方弱冠（二十岁）。');
}
const charNew = '\n- 李大亮（凉州都督兼河西大总管）：刚正贤明之边疆柱石，第130章迎苏白共解河西流沙埋轨困局，第132章出玉门关外迎候二十五万斤双机铁龙重车，仰天叹服。\n- 侯君集（西域行军副大总管）：第132章亲迎火龙列车直抵玉门关，主持三日后借铁路调集两万大军踏平高昌战局。\n- 阿史那浑（高昌麾下西突厥猛将，已负伤生擒退场）：第131章子夜率五百轻骑偷袭黑风口水塔，被火龙汽笛喷白汽惊马，遭梁猛破阵营叠片钢弩全歼生擒，隔离退场。\n';
if (!charContent.includes('李大亮（凉州都督')) {
  charContent += charNew;
}
fs.writeFileSync('02_memories/character_state.md', charContent, 'utf8');
console.log('character_state.md updated');

// 4. 更新 world_state.md
let worldContent = fs.readFileSync('02_memories/world_state.md', 'utf8');
const worldAppend = '\n- 贞观四年四月初至五月初五（河西铁路合龙直通玉门关、高昌前哨溃败、西域使节归心）：千五百里关西至玉门关包钢铁轨全面通车，麦草方格固沙、黑风口去碱水塔、双机重联火龙机车形成工业大后勤闭环，四日夜可运二十五万斤兵马粮械抵玉门，西域康国于阗吐火罗商使献高昌坎儿井水图，高昌覆灭倒计时启动。\n';
if (!worldContent.includes('河西铁路合龙直通玉门关')) {
  worldContent += worldAppend;
}
fs.writeFileSync('02_memories/world_state.md', worldContent, 'utf8');
console.log('world_state.md updated');

// 5. 更新 plot_tracker.md
let plotContent = fs.readFileSync('02_memories/plot_tracker.md', 'utf8');
const plotCoordOld = '- 当前剧情坐标：贞观四年三月下旬（流线木沉箱水硬混凝桥飞架宝鸡峡，锁拿贪官马帮后以生石灰静力爆岩凿通大散关八十里石道，大唐首台有压双向火汽铁龙机车牵引八万斤重车自主登顶两百丈陇首大坡，李靖盛赞天工改世，铁道剑指河西高昌）。';
const plotCoordNew = '- 当前剧情坐标：贞观四年五月初五端午节（凉州麦草方格锁沙护轨，黑风口深井去碱水塔挫败阿史那浑偷袭，双机重联火汽铁龙直抵玉门关合龙一千五百里西域铁道，康国等西域诸使跪献吐鲁番坎儿井水图，大唐挥师直捣高昌城）。';
if (plotContent.includes(plotCoordOld)) {
  plotContent = plotContent.replace(plotCoordOld, plotCoordNew);
}
const plotItems = '    - 第130章凉州城外种草方：四月初八铁轨推进至凉州城西遭遇流沙埋轨死局，苏白于迎风沙坡连绵十里扎成三尺见方麦草红柳方格沙阵彻底钉死黄龙，并在机车车头加装八字清沙铁犁配轨槽钢丝刷，李大亮大喜犒军。\n    - 第131章黑风口上立水塔：四月下旬黑风口遭遇井水苦碱结垢与无水可用困局，苏白凿九丈半深井建三丈六尺高水硬石浆高塔，配火汽提水机、石灰纯碱脱碱沉淀池及摇臂长鹤管快灌站。四月廿八子夜阿史那浑五百骑偷袭放火，遭机车汽笛喷白汽惊马，梁猛叠片钢弩破阵生擒贼将。\n    - 第132章铁龙直抵玉门关：五月初五端午节，一千五百里关西至玉门铁道全线合龙，苏白率双机重联火汽铁龙车牵引二十四节重车四天三夜送抵二十五万斤军资铁骑；侯君集与李大亮大震，西域康国于阗吐火罗使节跪伏献上高昌吐鲁番坎儿井秘密水图，大唐平定高昌战端即发。\n';
if (!plotContent.includes('第130章凉州城外种草方')) {
  plotContent += '\n' + plotItems;
}
fs.writeFileSync('02_memories/plot_tracker.md', plotContent, 'utf8');
console.log('plot_tracker.md updated');

// 6. 更新 confirmed_chapters.md
let confContent = fs.readFileSync('02_memories/confirmed_chapters.md', 'utf8');
const confItems = '- 第130章《第一百三十章 凉州城外种草方》（2370字，状态：待发布）\n- 第131章《第一百三十一章 黑风口上立水塔》（2288字，状态：待发布）\n- 第132章《第一百三十二章 铁龙直抵玉门关》（2313字，状态：待发布）\n';
if (!confContent.includes('第130章')) {
  if (!confContent.endsWith('\n')) confContent += '\n';
  confContent += confItems;
  fs.writeFileSync('02_memories/confirmed_chapters.md', confContent, 'utf8');
  console.log('confirmed_chapters.md updated');
}

// 7. 更新 story_graph.json
const g = JSON.parse(fs.readFileSync('02_memories/story_graph.json', 'utf8'));
g.last_updated_chapter = 132;
g.updated_at = new Date().toISOString();

// 更新苏白节点
const subaiNode = g.nodes.find(n => n.id === 'char_subai');
if (subaiNode) {
  subaiNode.location = '凉州 / 黑风口 / 玉门关';
  subaiNode.last_updated = 132;
  subaiNode.notes += '；第130-132章于凉州设麦草方格防沙护轨、黑风口建深井去碱水塔、驾双机重联铁龙直抵玉门关合龙一千五百里西进铁道。';
}

// 兑现伏笔 FB-016 第一阶段（铁轨修至玉门关）并转为完结，开启 FB-017 出玉门攻克高昌坎儿井水脉与西域丝路
const fb16 = g.nodes.find(n => n.id === 'fs_fb016_west_railway');
if (fb16) {
  fb16.resolved = true;
  fb16.status = 'resolved';
  fb16.resolution_chapter = 132;
  fb16.last_updated = 132;
  fb16.notes += '；第130-132章凉州草方格固沙、黑风口火汽水塔防垢破敌、五月初五双机重联列车直抵玉门关合龙一千五百里铁道，彻底完成西出陇山抵玉门核心军令。';
}

if (!g.nodes.find(n => n.id === 'fs_fb017_gaochang_campaign')) {
  g.nodes.push({
    id: 'fs_fb017_gaochang_campaign',
    type: 'foreshadowing',
    name: 'FB-017 出玉门跨盐碱火焰山破高昌坎儿井水源与平定西域',
    planted_chapter: 132,
    due_chapter: 150,
    resolved: false,
    status: 'open',
    last_updated: 132,
    notes: '第132章康国等西域诸使跪献吐鲁番坎儿井秘密水文图，侯君集调集两万大军三日后齐聚玉门关，苏白筹备以火汽打井机、水硬石浆与钢铁防沙列车出关直捣高昌王城。'
  });
}

// 新增李大亮、侯君集、阿史那浑节点
if (!g.nodes.find(n => n.id === 'char_li_daliang')) {
  g.nodes.push({
    id: 'char_li_daliang',
    type: 'character',
    name: '李大亮',
    location: '凉州 / 玉门关',
    status: 'active',
    rank: '凉州都督兼河西大总管',
    faction: '大唐边疆名将重臣',
    first_chapter: 130,
    last_updated: 132,
    notes: '第130章与苏白共破河西流沙死局，第132章于玉门关外迎候双机铁龙重车，赞叹四日运粮二十五万斤神迹。'
  });
}

if (!g.nodes.find(n => n.id === 'char_hou_junji')) {
  g.nodes.push({
    id: 'char_hou_junji',
    type: 'character',
    name: '侯君集',
    location: '玉门关大营',
    status: 'active',
    rank: '西域行军副大总管',
    faction: '大唐西征大军主帅',
    first_chapter: 132,
    last_updated: 132,
    notes: '第132章驻守玉门关外接应二十五万斤铁龙军资，准备率两万大军出关平定高昌。'
  });
}

if (!g.nodes.find(n => n.id === 'char_ashina_hun')) {
  g.nodes.push({
    id: 'char_ashina_hun',
    type: 'character',
    name: '阿史那浑',
    location: '黑风口大牢（已生擒隔离）',
    status: 'captured',
    rank: '高昌附庸西突厥千夫长',
    faction: '高昌麴文泰死士营',
    first_chapter: 131,
    last_updated: 131,
    notes: '第131章子夜率五百轻骑偷袭黑风口水塔，遭火龙汽笛惊马及梁猛叠片钢弩重创生擒。'
  });
}

fs.writeFileSync('02_memories/story_graph.json', JSON.stringify(g, null, 2), 'utf8');
console.log('story_graph.json updated');
