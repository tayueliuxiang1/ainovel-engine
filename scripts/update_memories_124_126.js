const fs = require('fs');

// 1. 更新 chapter_summaries.md
let sumContent = fs.readFileSync('02_memories/chapter_summaries.md', 'utf8');
const sumAppend = '- 第124章《第一百二十四章 水碓捣浆晒百纸》：贞观四年二月十五，蓝田云阳庄外春耕兴旺，苏白与李清晏、张五爷、王木匠在白鹿原下清溪水口立起大唐官营造纸坊。抛弃冷水沤麻三月古法，改以碎麦秸稻草与破麻绳入沸水石灰草木灰碱锅煮沸四时辰去木素，再以水力连环重铁水碓捣浆，辅以杨桃藤植物胶汁悬浮及白矾镇纸，经黄铜丝网滚筒连动抄纸机吸干水分贴附中空生铁烟道大烘壁焙干成卷，一面滑腻一面坚韧，李清晏核算每刀百张死成本压至八文钱以内。\n- 第125章《第一百二十五章 铜模列阵印万卷》：二月十八日长安延寿坊百工总署西跨院成立格物官印局。周阿牛带学徒以苏白精雕的黄铜阳文祖字模压制滑石耐火泥范，浇铸八成青铅两成白锡加半成细铜粉的活字合金，严卡八分五厘底高公差；针对水墨在金属字面缩珠打滑死穴，苏白以松烟墨粉、熟桐油、黄蜂蜡配猪胆汁与烈火酒研出快干不洇油墨，配合铁轨毛毡木滚轮压印机一息印成十六页《天工三视图公差集》。对街聚珍茶楼卢茂、崔元度仍妄图靠三万方梨木雕版扼杀工部，反遭李清晏贴出百二十文套书招贴。\n- 第126章《第一百二十六章 百文官书震长安》：二月廿二日崇仁坊格物官书局开张爆卖，寒门学子、工匠与国子监秀才排起长龙，一百二十文抢购两厚册纸滑墨亮无一错字之官印新书，万套现货半日售罄。卢茂与崔元度买回拆验惊觉全书无拼版木痕且成本不足三十文，囤积的五万贯梨木雕版与高价宣麻纸瞬间沦为废柴，世家百年知识封锁轰然坍塌。正午两仪殿传来西域高昌王麴文泰勾结西突厥截断丝路拆桥填井急报，苏白请命调水硬石浆十万石、包钢铁轨五百里与火汽提水机二十座西出陇山，太宗拨现钱三十万贯令苏白总领西进筑路督运大计。\n';
if (!sumContent.includes('第一百二十四章')) {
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
const techAppend = '43. 蓝田水力滚筒连动造纸体系、锡铅合金活字压印技术与油烟快干金属印墨大成（第124-126章大成）：\n   - 水力碱煮机械造纸体系：以麦秸稻草配破麻绳入生石灰草木灰碱水煮沸四时辰脱木素，八连包铁水碓捣浆，配杨桃藤植物胶汁悬浮与白矾固色，经黄铜丝滚筒连续抄纸与生铁烟道大烘壁焙干成卷，每刀百张成本压进八文钱以内。\n   - 铜祖字模泥范铅锡活字与卡规公差系统：精雕反刻黄铜阳文祖字模压印耐火细泥范，批量翻铸八铅二锡半铜合金活字，统一严卡八分五厘底高标准公差，配合铁轨毛毡重木滚轮压印机日产两万页。\n   - 金属字面油烟快干印墨：松烟墨粉、熟桐油、黄蜂蜡配猪胆汁与烈火酒研磨成油墨，攻克水墨不沾冷滑金属字粒之千年难题，印迹锐利见水不化。\n';
if (!techContent.includes('蓝田水力滚筒连动造纸体系')) {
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
const charAppendSu = '第124至126章于蓝田白鹿原建起水力连动造纸坊压低纸价至八文钱一刀，在延寿坊设格物官印局配油烟印墨铸造铅锡活字，以百二十文一套书彻底击碎卢崔世家书局垄断；两仪殿接下西域平叛基建军令，获拨三十万贯总领天工水硬石浆、铁轨与火汽提水机西出陇山筑路督运。';
if (!charContent.includes('第124至126章于蓝田白鹿原建起水力连动造纸坊')) {
  charContent = charContent.replace('年方弱冠（二十岁）。', charAppendSu + '年方弱冠（二十岁）。');
}
const charNew = '\n- 张五爷与孙老头（少府监老纸匠与老印工）：分别坐镇蓝田官营造纸坊与延寿坊格物官印局，见证机械抄纸与油墨金属活字印书神迹，成为格物典籍普及工程的核心元老。\n- 卢茂与崔元度（范阳卢氏文渊阁与博陵崔氏博古书局东家，已破产退场）：联手囤积三万方梨木雕版与两千刀高价麻纸企图卡死格物学堂，第126章遭崇仁坊格物官书局百二十文全套精印官书正面碾压，五万贯库存瞬间沦为废柴破产，隔离退场。\n';
if (!charContent.includes('卢茂与崔元度')) {
  charContent += charNew;
}
fs.writeFileSync('02_memories/character_state.md', charContent, 'utf8');
console.log('character_state.md updated');

// 4. 更新 world_state.md
let worldContent = fs.readFileSync('02_memories/world_state.md', 'utf8');
const worldAppend = '\n- 贞观四年二月十五至廿二日（打破千年书禁与西进陇山筑路启幕）：蓝田水力机械造纸坊与延寿坊格物官印局全面投产，崇仁坊官书局百二十文一套《天工算学初阶》半日售罄万套，卢崔世家书肆全面崩盘，大唐寒门知识传播迎来爆发；西域高昌王麴文泰勾结西突厥截断丝路拆桥填井，太宗拨现钱三十万贯，命苏白率水硬石浆十万石、铁轨五百里与二十座火汽提水机西出陇山筑路平叛。\n';
if (!worldContent.includes('打破千年书禁与西进陇山筑路启幕')) {
  worldContent += worldAppend;
}
fs.writeFileSync('02_memories/world_state.md', worldContent, 'utf8');
console.log('world_state.md updated');

// 5. 更新 plot_tracker.md
let plotContent = fs.readFileSync('02_memories/plot_tracker.md', 'utf8');
const plotCoordOld = '- 当前剧情坐标：贞观四年二月十二日（第三卷开篇：苏白紫袍履新工部清理深井水患、急流造桥与世家书版三大死局；研成水淬高炉矿渣天工水硬石浆并革去水部主事崔文远；大峪口十二丈煤井试车成功大唐首台常压冷凝火汽提水机，热力机械纪元正式开启）。';
const plotCoordNew = '- 当前剧情坐标：贞观四年二月廿二日（蓝田水力机械造纸与延寿坊铜祖模铅锡活字油烟印书大成，崇仁坊百二十文官书击碎卢崔世家书局垄断；两仪殿接高昌截断丝路急报，太宗拨专款三十万贯命苏白调水硬石浆、铁轨与火汽提水机西出陇山开辟西域铁道）。';
if (plotContent.includes(plotCoordOld)) {
  plotContent = plotContent.replace(plotCoordOld, plotCoordNew);
}
const plotItems = '    - 第124章水碓捣浆晒百纸：贞观四年二月十五蓝田春耕繁忙，苏白于白鹿原下清溪口建起官营造纸坊。以碎麦秸稻草配破麻绳碱煮四时辰脱木素，八连铁水碓捣浆配杨桃藤胶与白矾水，经黄铜丝滚筒抄纸与生铁烟道大烘壁焙干成卷，每刀百张死成本压进八文钱以内。\n    - 第125章铜模列阵印万卷：二月十八延寿坊成立格物官印局，用精雕黄铜祖字模压泥范批量翻铸八铅二锡半铜活字并严卡八分五厘底高；苏白以松烟墨粉、熟桐油、黄蜂蜡配猪胆汁烈火酒研出快干油墨，配合铁轨毛毡滚轮压印机一息印成十六页三视图，日产两万页。\n    - 第126章百文官书震长安：二月廿二崇仁坊格物官书局百二十文一套《天工算学与三视图》半日抢空万套，卢茂、崔元度囤积的三万方梨木雕版与两千刀高价麻纸彻底砸成劈柴。两仪殿突发西域高昌王麴文泰断路填井急报，苏白请命带十万石水硬石浆、五百里铁轨与二十座火汽提水机西出陇山，李世民拨现钱三十万贯全面启动西进筑路远征。\n';
if (!plotContent.includes('第124章水碓捣浆晒百纸')) {
  plotContent += '\n' + plotItems;
}
fs.writeFileSync('02_memories/plot_tracker.md', plotContent, 'utf8');
console.log('plot_tracker.md updated');

// 6. 更新 confirmed_chapters.md
let confContent = fs.readFileSync('02_memories/confirmed_chapters.md', 'utf8');
const confItems = '- 第124章《第一百二十四章 水碓捣浆晒百纸》（2332字，状态：待发布）\n- 第125章《第一百二十五章 铜模列阵印万卷》（2445字，状态：待发布）\n- 第126章《第一百二十六章 百文官书震长安》（2574字，状态：待发布）\n';
if (!confContent.includes('第124章')) {
  if (!confContent.endsWith('\n')) confContent += '\n';
  confContent += confItems;
  fs.writeFileSync('02_memories/confirmed_chapters.md', confContent, 'utf8');
  console.log('confirmed_chapters.md updated');
}

// 7. 更新 story_graph.json
const g = JSON.parse(fs.readFileSync('02_memories/story_graph.json', 'utf8'));
g.last_updated_chapter = 126;
g.updated_at = new Date().toISOString();

// 更新苏白节点
const subaiNode = g.nodes.find(n => n.id === 'char_subai');
if (subaiNode) {
  subaiNode.location = '蓝田官营造纸坊 / 延寿坊格物官印局 / 两仪殿';
  subaiNode.last_updated = 126;
  subaiNode.notes += '；第124-126章建水力造纸坊与铅锡活字官印局，百二十文官书粉碎卢崔书坊垄断；两仪殿领三十万贯专款总领西出陇山筑路督运大计。';
}

// 兑现伏笔 FB-014
const fb14 = g.nodes.find(n => n.id === 'fs_fb014_movable_type');
if (fb14) {
  fb14.resolved = true;
  fb14.status = 'resolved';
  fb14.resolution_chapter = 126;
  fb14.last_updated = 126;
  fb14.notes += '；第124-126章机械造纸每刀压至八文钱，铜祖模铅锡活字加桐油猪胆汁快干油墨日印两万页，崇仁坊官书局百二十文一套半日售罄万套，卢崔世家书肆彻底崩盘，顺利完成文化普及突破。';
}

// 新增卢茂与崔元度节点（已破产退场）
if (!g.nodes.find(n => n.id === 'char_lu_mao')) {
  g.nodes.push({
    id: 'char_lu_mao',
    type: 'character',
    name: '卢茂',
    location: '长安东市文渊阁（已破产隔离）',
    status: 'bankrupt',
    rank: '范阳卢氏文渊阁大掌柜',
    faction: '五姓七望书肆联盟',
    first_chapter: 125,
    last_updated: 126,
    notes: '第125-126章联合崔元度囤积梨木雕版与麻纸企图卡死格物学堂，遭百二十文官印活字书正面碾压崩溃破产。'
  });
}

// 新增伏笔 FB-016：西出陇山玉门铁路石桥与高昌远征
if (!g.nodes.find(n => n.id === 'fs_fb016_west_railway')) {
  g.nodes.push({
    id: 'fs_fb016_west_railway',
    type: 'foreshadowing',
    name: 'FB-016 天工水硬石浆架跨河石桥与铁轨火汽机西出陇山入高昌',
    planted_chapter: 126,
    due_chapter: 145,
    resolved: false,
    status: 'open',
    last_updated: 126,
    notes: '第126章高昌王麴文泰勾结西突厥截断丝路拆桥填井，李世民拨三十万贯令苏白率十万石水硬石浆、五百里铁轨与二十座火汽提水机西出陇山直铺玉门关。'
  });
}

fs.writeFileSync('02_memories/story_graph.json', JSON.stringify(g, null, 2), 'utf8');
console.log('story_graph.json updated');
