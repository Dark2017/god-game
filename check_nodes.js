// 节点检查脚本
const fs = require('fs');

// 读取故事文件
const storyContent = fs.readFileSync('js/story.js', 'utf8');

// 提取所有 nextStory 引用
const nextStoryMatches = [...storyContent.matchAll(/nextStory:\s*"([^"]+)"/g)];
const referencedNodes = nextStoryMatches.map(match => match[1]);

// 提取所有节点定义
const nodeDefMatches = [...storyContent.matchAll(/"([^"]+)":\s*\{[^}]*text:/g)];
const definedNodes = nodeDefMatches.map(match => match[1]);

// 找出缺失的节点
const missingNodes = referencedNodes.filter(node => !definedNodes.includes(node));
const uniqueMissingNodes = [...new Set(missingNodes)];

console.log('=== 故事节点检查报告 ===\n');
console.log(`总共引用的节点数: ${referencedNodes.length}`);
console.log(`已定义的节点数: ${definedNodes.length}`);
console.log(`缺失的节点数: ${uniqueMissingNodes.length}\n`);

if (uniqueMissingNodes.length > 0) {
    console.log('缺失的节点列表:');
    uniqueMissingNodes.forEach((node, index) => {
        const count = referencedNodes.filter(ref => ref === node).length;
        console.log(`${index + 1}. ${node} (被引用 ${count} 次)`);
    });
} else {
    console.log('✅ 所有节点都已正确定义！');
}

// 输出到文件
const report = {
    referencedNodes: [...new Set(referencedNodes)].sort(),
    definedNodes: definedNodes.sort(),
    missingNodes: uniqueMissingNodes.sort()
};

fs.writeFileSync('node_check_report.json', JSON.stringify(report, null, 2));
console.log('\n详细报告已保存到 node_check_report.json');
