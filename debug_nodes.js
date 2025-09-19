// 调试节点引用问题的脚本
console.log("=== 节点引用调试 ===");

// 导入story.js的内容来检查节点
const fs = require('fs');
const path = require('path');

// 读取story.js文件
const storyContent = fs.readFileSync(path.join(__dirname, 'js/story.js'), 'utf8');

// 提取所有节点名称
const nodeMatches = storyContent.match(/"[^"]+"\s*:\s*\{/g);
if (nodeMatches) {
    const nodeNames = nodeMatches.map(match => match.match(/"([^"]+)"/)[1]);
    console.log("找到的节点:", nodeNames.length);
    
    // 检查特定节点
    const checkNodes = ['immediate_cultivation', 'deep_cultivation'];
    checkNodes.forEach(nodeName => {
        const exists = nodeNames.includes(nodeName);
        console.log(`${nodeName}: ${exists ? '存在' : '不存在'}`);
    });
    
    // 检查所有nextStory引用
    const nextStoryMatches = storyContent.match(/nextStory:\s*"([^"]+)"/g);
    if (nextStoryMatches) {
        const nextStoryRefs = nextStoryMatches.map(match => match.match(/"([^"]+)"/)[1]);
        console.log("\n所有nextStory引用:");
        nextStoryRefs.forEach(ref => {
            const targetExists = nodeNames.includes(ref);
            console.log(`  ${ref}: ${targetExists ? '✓' : '✗'}`);
        });
        
        // 找到丢失的引用
        const missingRefs = nextStoryRefs.filter(ref => !nodeNames.includes(ref));
        if (missingRefs.length > 0) {
            console.log("\n丢失的节点引用:");
            missingRefs.forEach(ref => console.log(`  - ${ref}`));
        }
    }
    
    // 检查immediate_cultivation节点的选择
    const immediateCultivationMatch = storyContent.match(/"immediate_cultivation":\s*\{[\s\S]*?\n\s*\}/);
    if (immediateCultivationMatch) {
        console.log("\nimmediate_cultivation节点内容:");
        console.log(immediateCultivationMatch[0]);
        
        // 检查该节点是否有到deep_cultivation的引用
        const hasDeepCultivationRef = immediateCultivationMatch[0].includes('deep_cultivation');
        console.log(`包含deep_cultivation引用: ${hasDeepCultivationRef}`);
    }
} else {
    console.log("未找到任何节点定义");
}
