const fs = require('fs');

// 1. 更新 chapter_summaries.md
let sumContent = fs.readFileSync('02_memories/chapter_summaries.md', 'utf8');
const sumAppend = '- 第118章《第一百一十八章 捷报飞渡八百里》：贞观四年正月初一，长安大雪四夷朝贡大朝会之际，辽东捷报飞马穿朱雀大街直入太极殿。大同江水门既通，飞轮快艇一日夜渡辽海抵登州，换乘神舟四轮驿车沿关洛铁轨与硬道日行六百里，两千里辽海关山四日即至京师。李世民手按天子剑大笑三声，宣告工科神技破敌国宗社，昔隋炀帝三伐天下崩，今苏白数日下平壤，百官山呼万岁，魏征盛赞以天工开盛世。\n- 第119章《第一百一十九章 辽东开府铸铁关》：李世民特旨拜苏白兼领海东百工经略大使，佩天子剑符专总矿冶造船大权。苏白带赵长河与老矿官金承安探查沸流水，发现黑石崖千万斤露天天然富磁铁矿（含铁六成五以上）与白羊沟两丈优质炼焦肥煤层；规划设立大唐海东钢铁总厂与造船工坊，建六座千石倒焰炼焦炉、四座万斤高炉与十座水力重锻锤车间，大同门水门设皇家船坞；创设皇家格物学堂海东分堂招收五百青年工匠，以重工立根基、以度量化边夷。\n- 第120章《第一百二十章 规尺量天定万邦》：二月初二龙抬头，苏白乘特快铁轨神舟列车抵灞桥驿，长安十里红毡万民欢腾；太极殿前渊盖苏文锁解槛车献俘，李世民亲迎丹陛之上，特旨加拜苏白为正三品工部尚书、太子少保、上柱国、蓝田开国县公；苏白回蓝田云阳庄老院省亲，老木翻车仍立井旁，父母温情守望；傍晚苏白登凌烟阁之巅，俯瞰两京铁轨、运河千帆、辽东高炉与远洋巨舰，轻拨黄铜卡规，以规矩定天下、天工开盛世，全书第二卷史诗级大圆满。\n';
if (!sumContent.includes('第一百一十八章')) {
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
const techAppend = '41. 辽海两千里飞轮铁轨快驿体系、沸流水万斤高炉倒焰炼焦重工总厂与帝国格物公差量具制度大成（第118-120章大成）：\n   - 水陆两极快驿接力体系：大同江顺流飞轮快艇一日夜两千里渡辽海抵登州，换乘四轮减震双轴铁轨特快列车与硬化官道日行六百里，两千里辽海关山四日即通达两京，重塑大唐辽东至京师高效率通信大动脉。\n   - 沸流水万斤高炉与六连倒焰炼焦重工业集群：依托黑石崖千万斤露天富铁矿（品位六成五以上天然富磁铁矿）与白羊沟两丈肥煤层，建立四座万斤高炉、六座千石倒焰炼焦炉与十座水力重锻锤车间，配套大同江皇家造船坞，奠定大唐海东永久重工业基石。\n   - 皇家格物学堂与帝国度量衡公差制度全覆盖：创设海东格物分堂培训五百归化青年工匠，全面推广三视图、标准公差与黄铜通止卡规；两京铁轨、官船龙骨与农具军械零件全量互换，确立以规矩定万邦之天工盛世基准。\n';
if (!techContent.includes('辽海两千里飞轮铁轨快驿体系')) {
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
const charAppendSu = '第118至120章兼领海东百工经略大使，踏查沸流水定下海东钢铁总厂基业；二月初二乘特快铁轨神舟列车抵灞桥献俘，李世民丹陛亲迎，特旨加拜正三品工部尚书、太子少保、上柱国、封蓝田开国县公；登凌烟阁以黄铜规尺量天定万邦，工部尚书大成圆满。';
if (!charContent.includes('第118至120章兼领海东百工经略大使')) {
  charContent = charContent.replace('年方弱冠（二十岁）。', charAppendSu + '年方弱冠（二十岁）。');
}
const charNew = '\n- 金承安（原高句丽老工官、归化技术官吏）：第119章随苏白踏查沸流水，指认黑石崖富磁铁矿与白羊沟煤田，折服于大唐标准化工程规制，受任大唐海东钢铁总厂副工师。\n';
if (!charContent.includes('金承安（原高句丽老工官')) {
  charContent += charNew;
}
fs.writeFileSync('02_memories/character_state.md', charContent, 'utf8');
console.log('character_state.md updated');

// 4. 更新 world_state.md
let worldContent = fs.readFileSync('02_memories/world_state.md', 'utf8');
const worldAppend = '\n- 贞观四年元日大朝会至二月初二（辽东全捷、天子亲迎、工部尚书拜公、第二卷圆满）：正月初一太极殿大朝会捷报飞渡八百里入京，四海朝贡；二月二苏白献俘长安，李世民丹陛迎驾特拜工部尚书太子少保蓝田开国公；辽东沸流水万斤高炉与倒焰炼焦重工总厂拔地而起，两京铁轨、运河千帆与海东基地连成一体，度量公差规矩遍行万邦，大唐工科盛世全面大成。\n';
if (!worldContent.includes('贞观四年元日大朝会至二月初二')) {
  worldContent += worldAppend;
}
fs.writeFileSync('02_memories/world_state.md', worldContent, 'utf8');
console.log('world_state.md updated');

// 5. 更新 plot_tracker.md
let plotContent = fs.readFileSync('02_memories/plot_tracker.md', 'utf8');
const plotCoordOld = '- 当前剧情坐标：贞观三年除夕（平壤外郭开仓施粥万民归附，螺旋机引水冰胀裂塌内城三十丈巨石墙，大唐水陆主力会师平壤，荣留王执渊盖苏文献国降唐，全书辽东大决战胜利终局闭环）。';
const plotCoordNew = '- 当前剧情坐标：贞观四年二月初二（捷报四日飞渡两千里抵长安，李世民太极殿宣告工科平辽东；苏白领海东经略大使开辟沸流水高炉炼焦重工总厂，格物学堂定度量公差规矩；二月二特快列车抵灞桥献俘，李世民丹陛亲迎加拜工部尚书太子少保蓝田公；苏白省亲云阳老院回望木翻车，登凌烟阁以黄铜卡规量天定万邦，全书第二卷全景大圆满）。';
if (plotContent.includes(plotCoordOld)) {
  plotContent = plotContent.replace(plotCoordOld, plotCoordNew);
}
const plotItems = '    - 第118章捷报飞渡八百里：贞观四年正月初一，长安大雪四夷朝贡大朝会之际，辽东捷报飞马穿朱雀大街直入太极殿。大同江水门既通，飞轮快艇一日夜渡辽海抵登州，换乘神舟四轮驿车沿关洛铁轨与硬道日行六百里，两千里辽海关山四日即至京师。李世民手按天子剑大笑三声，宣告工科神技破敌国宗社，昔隋炀帝三伐天下崩，今苏白数日下平壤，百官山呼万岁，魏征盛赞以天工开盛世。\n    - 第119章辽东开府铸铁关：李世民特旨拜苏白兼领海东百工经略大使，佩天子剑符专总矿冶造船大权。苏白带赵长河与老矿官金承安探查沸流水，发现黑石崖千万斤露天天然富磁铁矿（含铁六成五以上）与白羊沟两丈优质炼焦肥煤层；规划设立大唐海东钢铁总厂与造船工坊，建六座千石倒焰炼焦炉、四座万斤高炉与十座水力重锻锤车间，大同门水门设皇家船坞；创设皇家格物学堂海东分堂招收五百青年工匠，以重工立根基、以度量化边夷。\n    - 第120章规尺量天定万邦：二月初二龙抬头，苏白乘特快铁轨神舟列车抵灞桥驿，长安十里红毡万民欢腾；太极殿前渊盖苏文锁解槛车献俘，李世民亲迎丹陛之上，特旨加拜苏白为正三品工部尚书、太子少保、上柱国、蓝田开国县公；苏白回蓝田云阳庄老院省亲，老木翻车仍立井旁，父母温情守望；傍晚苏白登凌烟阁之巅，俯瞰两京铁轨、运河千帆、辽东高炉与远洋巨舰，轻拨黄铜卡规，以规矩定天下、天工开盛世，全书第二卷史诗级大圆满。\n';
if (!plotContent.includes('第118章捷报飞渡八百里')) {
  plotContent += '\n' + plotItems;
}
fs.writeFileSync('02_memories/plot_tracker.md', plotContent, 'utf8');
console.log('plot_tracker.md updated');

// 6. 更新 confirmed_chapters.md
let confContent = fs.readFileSync('02_memories/confirmed_chapters.md', 'utf8');
const confItems = '- 第118章《第一百一十八章 捷报飞渡八百里》（2262字，状态：待发布）\n- 第119章《第一百一十九章 辽东开府铸铁关》（2265字，状态：待发布）\n- 第120章《第一百二十章 规尺量天定万邦》（2231字，状态：待发布）\n';
if (!confContent.includes('第118章')) {
  if (!confContent.endsWith('\n')) confContent += '\n';
  confContent += confItems;
  fs.writeFileSync('02_memories/confirmed_chapters.md', confContent, 'utf8');
  console.log('confirmed_chapters.md updated');
}

// 7. 更新 story_graph.json
const g = JSON.parse(fs.readFileSync('02_memories/story_graph.json', 'utf8'));
g.last_updated_chapter = 120;
g.updated_at = new Date().toISOString();

// 更新苏白节点
const subaiNode = g.nodes.find(n => n.id === 'char_subai');
if (subaiNode) {
  subaiNode.rank = '正三品工部尚书、太子少保、上柱国、蓝田开国县公，兼领海东百工经略大使';
  subaiNode.location = '长安太极殿 / 凌烟阁 / 蓝田云阳庄';
  subaiNode.last_updated = 120;
  subaiNode.notes += '；第118-120章领海东经略大使开辟沸流水高炉铁厂，二月初二抵灞桥献俘，李世民丹陛迎驾拜正三品工部尚书、太子少保、封蓝田开国县公；登凌烟阁以黄铜规尺量天定万邦，全书第二卷终卷大圆满。';
}

// 添加金承安节点
const charJinchengAn = {
  id: 'char_jinchengan',
  type: 'character',
  name: '金承安',
  location: '辽东沸流水铁矿',
  status: 'active',
  rank: '大唐海东钢铁总厂副工师',
  faction: '大唐工部海东经略府',
  first_chapter: 119,
  last_updated: 120,
  notes: '原高句丽老工官，第119章引路探明黑石崖磁铁矿与白羊沟煤层，折服于大唐标准化工程法度，出任副工师。'
};
if (!g.nodes.find(n => n.id === 'char_jinchengan')) g.nodes.push(charJinchengAn);

// 添加李世民丹陛迎驾关系边
const relLishiminSubaiGrand = {
  id: 'rel_lishimin_subai_grand',
  type: 'patronage',
  source: 'char_li_shimin',
  target: 'char_subai',
  since_chapter: 120,
  description: '第120章李世民丹陛亲迎苏白献俘，特旨加拜正三品工部尚书太子少保蓝田公，奠定大唐工业君臣最高同盟。'
};
if (!g.edges.find(e => e.id === 'rel_lishimin_subai_grand')) g.edges.push(relLishiminSubaiGrand);

fs.writeFileSync('02_memories/story_graph.json', JSON.stringify(g, null, 2), 'utf8');
console.log('story_graph.json updated');
