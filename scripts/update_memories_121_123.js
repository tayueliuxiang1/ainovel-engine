const fs = require('fs');

// 1. 更新 chapter_summaries.md
let sumContent = fs.readFileSync('02_memories/chapter_summaries.md', 'utf8');
const sumAppend = '- 第121章《第一百二十一章 紫袍入署查旧账》：贞观四年二月初五，苏白着正三品紫色朝服入工部履新，前任尚书段纶转任将作大匠兼太府寺要职，当面移交全国三桩卡脖子死局：深井矿水淹井、关西及西域急流桥梁易垮、世家书坊垄断雕版卡死格物学堂教材。苏白取出反写黄铜活字单字模打破雕版困局，与周阿牛、王木匠、赵二叔暖阁吃羊汤饼，部署搬运高炉矿渣与三厘熟紫铜板，正式开启第三卷基建与热力动力新局。\n- 第122章《第一百二十二章 铁渣石膏煮硬石》：二月初六樊川码头与浐水坊，苏白将六成水淬高炉废矿渣细磨粉、三成生石灰、半成华州生石膏粉及半成高岭白土调成天工水硬石浆；水部司主事崔文远携京兆包工头前来冷嘲热讽并立誓吃砖。两昼夜浐水激流深潭浸泡后，传统糯米三和土砖墩泡酥坍塌，而天工水硬石浆墩泛出青冷石壳、重锤砸裂青砖而灰缝纹丝不动；崔文远当场被革去水部司主事差遣，京兆采石官契尽归延寿坊，奠定西出玉门与跨海造坞的无敌筋骨。\n- 第123章《第一百二十三章 铜锅顶起千钧水》：二月十二日终南山大峪口三号深煤井积水十二丈被迫停采，传统骡马绞盘彻底失效。苏白调来秘密督造的火汽提水机：三厘紫铜穹顶大汽釜配重铁泄压铜阀、卧式水力镗刀精镗的青铜大筒、浸羊脂熟牛皮铸铁活塞与一丈六尺槐木天平横梁；炉膛烧碎煤末子煮沸水汽顶起活塞，随即拧开冷水喷淋铜管，白汽冷凝缩回千倍形成真空吸力，借天地外气重压猛压活塞翘起天平，将十二丈深井矿水连绵狂泻抽出地面；彻底解除天下深井水患，开启大唐热力机械新纪元。\n';
if (!sumContent.includes('第一百二十一章')) {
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
const techAppend = '42. 天工水硬石浆（水淬高炉矿渣水泥）、常压冷凝火汽提水机（纽科门蒸汽机雏形）与活字铜模筹备（第121-123章大成）：\n   - 天工水硬石浆：以六成水淬急冷高炉矿渣细粉（过一百二十孔铜筛）、三成生石灰、半成华州生石膏粉与半成高岭白土混匀调水，入深水激流两昼夜愈泡愈坚，铁锤砸裂青砖而灰缝不裂，彻底替代遇水易散的糯米三和土，服务渭水桥梁、海东船坞与西域铁轨基建。\n   - 常压冷凝火汽提水机：以三厘熟紫铜穹顶汽釜配重铁泄压安全阀烧碎煤末子产生白汽，经卧式镗刀精镗青铜大筒与浸羊脂牛皮铸铁活塞推动槐木天平横梁；冷水喷淋铜管使白汽骤冷缩回形成绝虚吸力，依靠天地外气重压下行做功，配合连动拨叉实现自动连续抽汲十二丈深井矿水。\n   - 活字铜模与泥模排印构想：苏白出示标准尺寸反刻黄铜单字字模，拟通过拆解单字、铁框活排彻底粉碎五姓七望世家书坊对格物学堂教材的雕版垄断。\n';
if (!techContent.includes('天工水硬石浆（水淬高炉矿渣水泥）')) {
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
const charAppendSu = '第121至123章正式身着三品紫袍入工部大堂履新，从段纶手中接过深井矿水、水下桥梁与书版垄断三大死局；以高炉废渣石膏研成天工水硬石浆革去崔文远差遣；于大峪口深井试车成功大唐首台常压冷凝火汽提水机，开启第三卷热力机械与西域大经略新纪元。';
if (!charContent.includes('第121至123章正式身着三品紫袍入工部大堂履新')) {
  charContent = charContent.replace('年方弱冠（二十岁）。', charAppendSu + '年方弱冠（二十岁）。');
}
const charNew = '\n- 段纶（转任将作大匠兼领太府寺要职）：第121章正式向新任工部尚书苏白交接工部重印与历年全国疑难积案卷宗，第122至123章亲临浐水坊与大峪口见证天工水硬石浆与火汽提水机神迹。\n- 崔文远（原工部水部司主事，博陵崔氏远支旁脉，已革职退场）：第122章带京兆包工头赴浐水坊嘲讽矿渣灰浆并立誓吞砖，两昼夜后见水硬石浆砖墩铁锤砸不碎而糯米三和土墩溃散，当场被苏白依律革去水部司差遣并收回京兆石料官采旧契，隔离退场。\n';
if (!charContent.includes('崔文远（原工部水部司主事')) {
  charContent += charNew;
}
fs.writeFileSync('02_memories/character_state.md', charContent, 'utf8');
console.log('character_state.md updated');

// 4. 更新 world_state.md
let worldContent = fs.readFileSync('02_memories/world_state.md', 'utf8');
const worldAppend = '\n- 贞观四年二月初五至十二日（第三卷开篇：紫袍入署、水硬石浆与火汽提水机问世）：苏白正三品入主工部；天工水硬石浆全面取代传统三和土投入渭水与西域桥基工程，京兆石料官采全归延寿坊公办；大峪口十二丈深煤井试车成功常压冷凝火汽提水机，全国矿业摆脱人工水力限制，开启热力机械新纪元。\n';
if (!worldContent.includes('第三卷开篇：紫袍入署')) {
  worldContent += worldAppend;
}
fs.writeFileSync('02_memories/world_state.md', worldContent, 'utf8');
console.log('world_state.md updated');

// 5. 更新 plot_tracker.md
let plotContent = fs.readFileSync('02_memories/plot_tracker.md', 'utf8');
const plotCoordOld = '- 当前剧情坐标：贞观四年二月初二（捷报四日飞渡两千里抵长安，李世民太极殿宣告工科平辽东；苏白领海东经略大使开辟沸流水高炉炼焦重工总厂，格物学堂定度量公差规矩；二月二特快列车抵灞桥献俘，李世民丹陛亲迎加拜工部尚书太子少保蓝田公；苏白省亲云阳老院回望木翻车，登凌烟阁以黄铜卡规量天定万邦，全书第二卷全景大圆满）。';
const plotCoordNew = '- 当前剧情坐标：贞观四年二月十二日（第三卷开篇：苏白紫袍履新工部清理深井水患、急流造桥与世家书版三大死局；研成水淬高炉矿渣天工水硬石浆并革去水部主事崔文远；大峪口十二丈煤井试车成功大唐首台常压冷凝火汽提水机，热力机械纪元正式开启）。';
if (plotContent.includes(plotCoordOld)) {
  plotContent = plotContent.replace(plotCoordOld, plotCoordNew);
}
const plotItems = '    - 第121章紫袍入署查旧账：贞观四年二月初五，苏白着三品紫袍入工部履新，前任尚书段纶转任将作大匠兼太府寺，移交矿井水患、水下桥基与世家书坊垄断雕版三大死局。苏白亮出黄铜单字活字模破题，暖阁与周阿牛王木匠赵二叔分吃羊肉汤饼，调集高炉废渣与熟紫铜板部署破局。\n    - 第122章铁渣石膏煮硬石：二月初六至初八，苏白以六成水淬高炉矿渣细粉配生石灰、华州生石膏与高岭白土调制成天工水硬石浆；水部司主事崔文远带包工头讥讽立誓吞砖。两昼夜浐水深潭激流冲刷后，糯米三和土墩溃散，矿渣石浆墩坚如花岗岩，重锤崩裂青砖而灰缝不毁；苏白当场革去崔文远差遣并收归石料官契。\n    - 第123章铜锅顶起千钧水：二月十二日大峪口三号深煤井积水十二丈停采，苏白运来火汽提水机。熟紫铜穹顶汽釜配重铁泄压阀烧碎煤煮出白汽，顶升精镗青铜大筒活塞；喷入冷水使白汽骤冷缩回形成真空吸力，借天地外气重压猛压活塞驱动槐木天平，将十二丈深井矿水狂泻抽出，开启大唐热力动力纪元。\n';
if (!plotContent.includes('第121章紫袍入署查旧账')) {
  plotContent += '\n' + plotItems;
}
fs.writeFileSync('02_memories/plot_tracker.md', plotContent, 'utf8');
console.log('plot_tracker.md updated');

// 6. 更新 confirmed_chapters.md
let confContent = fs.readFileSync('02_memories/confirmed_chapters.md', 'utf8');
const confItems = '- 第121章《第一百二十一章 紫袍入署查旧账》（2475字，状态：待发布）\n- 第122章《第一百二十二章 铁渣石膏煮硬石》（2588字，状态：待发布）\n- 第123章《第一百二十三章 铜锅顶起千钧水》（2734字，状态：待发布）\n';
if (!confContent.includes('第121章')) {
  if (!confContent.endsWith('\n')) confContent += '\n';
  confContent += confItems;
  fs.writeFileSync('02_memories/confirmed_chapters.md', confContent, 'utf8');
  console.log('confirmed_chapters.md updated');
}

// 7. 更新 story_graph.json
const g = JSON.parse(fs.readFileSync('02_memories/story_graph.json', 'utf8'));
g.last_updated_chapter = 123;
g.updated_at = new Date().toISOString();

// 更新苏白节点
const subaiNode = g.nodes.find(n => n.id === 'char_subai');
if (subaiNode) {
  subaiNode.location = '长安工部正堂 / 浐水坊 / 终南山大峪口';
  subaiNode.last_updated = 123;
  subaiNode.notes += '；第121-123章紫袍入主工部，创制高炉矿渣天工水硬石浆，革去崔文远水部主事，于大峪口试车成功首台常压冷凝火汽提水机。';
}

// 更新段纶节点（若存在则更新，不存在则新增）
let duanNode = g.nodes.find(n => n.id === 'char_duan_lun');
if (duanNode) {
  duanNode.rank = '将作大匠兼领太府寺要职（前任工部尚书）';
  duanNode.last_updated = 123;
  duanNode.notes += '；第121章向苏白交接工部三大疑难积案，第122-123章见证水硬石浆与火汽提水机问世。';
} else {
  g.nodes.push({
    id: 'char_duan_lun',
    type: 'character',
    name: '段纶',
    location: '长安工部 / 大峪口',
    status: 'active',
    rank: '将作大匠兼领太府寺要职',
    faction: '大唐朝廷实干重臣',
    first_chapter: 94,
    last_updated: 123,
    notes: '前任工部尚书，第121章向苏白移交工部积案，第122-123章现场见证水硬石浆与火汽提水机成功。'
  });
}

// 新增崔文远节点（已退场）
if (!g.nodes.find(n => n.id === 'char_cui_wenyuan')) {
  g.nodes.push({
    id: 'char_cui_wenyuan',
    type: 'character',
    name: '崔文远',
    location: '长安（已革职待发落）',
    status: 'removed',
    rank: '原工部水部司主事',
    faction: '博陵崔氏远支旁脉',
    first_chapter: 122,
    last_updated: 122,
    notes: '第122章嘲讽天工水硬石浆并立誓吞砖，两昼夜后眼见石浆砖墩锤砸不碎当场惨败，被苏白革去差遣并收回京兆石料官采契。'
  });
}

// 新增技术/伏笔节点：活字铜模与高压蒸汽机推进线
if (!g.nodes.find(n => n.id === 'fs_fb014_movable_type')) {
  g.nodes.push({
    id: 'fs_fb014_movable_type',
    type: 'foreshadowing',
    name: 'FB-014 活字铜模印刷打破世家典籍垄断',
    planted_chapter: 121,
    due_chapter: 130,
    resolved: false,
    status: 'open',
    last_updated: 123,
    notes: '第121章苏白出示黄铜反刻单字模并交李清晏筹划批量铸造，拟以机械造纸与铜活字排印击碎五姓七望书坊对格物学堂教材的垄断。'
  });
}

if (!g.nodes.find(n => n.id === 'fs_fb015_steam_power')) {
  g.nodes.push({
    id: 'fs_fb015_steam_power',
    type: 'foreshadowing',
    name: 'FB-015 高压双向火汽动力与铁轨车船结合',
    planted_chapter: 123,
    due_chapter: 145,
    resolved: false,
    status: 'open',
    last_updated: 123,
    notes: '第123章第一代常压冷凝火汽提水机在大峪口成功，苏白明确下一步目标为沸流水铸造厚壁高压气筒加连杆飞轮驱动列车与巨舰。'
  });
}

fs.writeFileSync('02_memories/story_graph.json', JSON.stringify(g, null, 2), 'utf8');
console.log('story_graph.json updated');
