// 游戏核心引擎
class GameEngine {
    constructor() {
        this.player = new Player();
        this.storyData = new StoryData();
        this.isGameRunning = false;
        this.currentStoryNode = null;
        this.textDisplaySpeed = 50; // 文字显示速度（毫秒）
        this.isDisplayingText = false;
    }
    
    // 初始化游戏
    init() {
        this.player.updateDisplay();
        this.showInitialScreen();
    }
    
    // 显示初始界面
    showInitialScreen() {
        const storyText = document.getElementById('story-text');
        storyText.textContent = "欢迎来到修仙世界！请输入您的姓名：";
        
        const choicesArea = document.getElementById('choices-area');
        const continueArea = document.getElementById('continue-area');
        
        choicesArea.style.display = 'flex';
        continueArea.style.display = 'none';
        
        // 显示姓名输入界面
        choicesArea.innerHTML = `
            <div class="name-input-container">
                <input type="text" id="player-name-input" class="name-input" placeholder="请输入您的姓名" maxlength="10">
                <button class="choice-btn start-btn" onclick="gameEngine.startGameWithName()">
                    开始修仙之路
                </button>
            </div>
        `;
        
        // 给输入框添加回车事件
        const nameInput = document.getElementById('player-name-input');
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                gameEngine.startGameWithName();
            }
        });
        
        // 自动聚焦到输入框
        setTimeout(() => {
            nameInput.focus();
        }, 100);
    }
    
    // 开始游戏（带姓名）
    startGameWithName() {
        const nameInput = document.getElementById('player-name-input');
        const playerName = nameInput.value.trim();
        
        if (!playerName) {
            alert('请输入您的姓名！');
            nameInput.focus();
            return;
        }
        
        if (playerName.length < 1) {
            alert('姓名不能为空！');
            nameInput.focus();
            return;
        }
        
        this.isGameRunning = true;
        this.player.reset();
        this.player.setName(playerName);
        this.storyData.setCurrentStoryId("start");
        this.loadCurrentStory();
    }
    
    // 开始游戏
    startGame() {
        this.isGameRunning = true;
        this.player.reset();
        this.storyData.setCurrentStoryId("start");
        this.loadCurrentStory();
    }
    
    // 加载当前故事节点
    loadCurrentStory() {
        this.currentStoryNode = this.storyData.getCurrentStory();
        
        if (!this.currentStoryNode) {
            console.error("故事节点不存在:", this.storyData.currentStoryId);
            return;
        }
        
        // 检查是否是结局
        if (this.currentStoryNode.isEnding) {
            this.showEnding();
            return;
        }
        
        // 显示故事文本
        this.displayStoryText(this.currentStoryNode.text);
        
        // 执行自动动作
        if (this.currentStoryNode.autoAction) {
            const actionResult = this.currentStoryNode.autoAction();
            if (actionResult) {
                this.showAutoActionResult(actionResult);
            }
        }
        
        // 处理随机事件
        if (this.currentStoryNode.randomEvent) {
            this.handleRandomEvent();
        } else {
            // 显示选择或继续按钮
            this.showChoicesOrContinue();
        }
    }
    
    // 显示故事文本（打字机效果）
    displayStoryText(text) {
        // 处理函数形式的文本
        const actualText = typeof text === 'function' ? text() : text;
        
        const storyTextElement = document.getElementById('story-text');
        storyTextElement.innerHTML = '';
        this.isDisplayingText = true;
        
        let index = 0;
        const displayChar = () => {
            if (index < actualText.length) {
                storyTextElement.textContent += actualText[index];
                index++;
                setTimeout(displayChar, this.textDisplaySpeed);
            } else {
                this.isDisplayingText = false;
                // 添加淡入效果
                storyTextElement.classList.add('fade-in');
                setTimeout(() => {
                    storyTextElement.classList.remove('fade-in');
                }, 800);
            }
        };
        
        displayChar();
    }
    
    // 显示自动动作结果
    showAutoActionResult(result) {
        setTimeout(() => {
            const storyTextElement = document.getElementById('story-text');
            storyTextElement.innerHTML += `<br><br><span style="color: #d4af37; font-weight: bold;">${result}</span>`;
        }, 1000);
    }
    
    // 处理随机事件
    handleRandomEvent() {
        const outcomes = this.currentStoryNode.outcomes;
        
        // 检查是否需要动态调整概率
        let adjustedOutcomes = outcomes;
        if (this.currentStoryNode.dynamicDifficulty) {
            adjustedOutcomes = this.calculateDynamicProbabilities(outcomes);
        }
        
        const random = Math.random();
        let cumulativeProbability = 0;
        
        for (const outcome of adjustedOutcomes) {
            cumulativeProbability += outcome.probability;
            if (random <= cumulativeProbability) {
                // 显示调整后的概率信息（调试用）
                if (this.currentStoryNode.dynamicDifficulty) {
                    const strength = this.player.calculatePlayerStrength();
                    const strengthLevel = this.player.getStrengthLevel();
                    console.log(`玩家实力: ${strength} (${strengthLevel.level}) - 调整后死亡概率: ${Math.round(outcome.adjustedDeathRate * 100)}%`);
                }
                
                // 执行效果
                this.applyEffects(outcome.effects);
                
                // 跳转到结果故事节点
                if (outcome.result) {
                    setTimeout(() => {
                        this.storyData.setCurrentStoryId(outcome.result);
                        this.loadCurrentStory();
                    }, 2000);
                }
                break;
            }
        }
    }
    
    // 计算动态概率
    calculateDynamicProbabilities(outcomes) {
        const playerStrength = this.player.calculatePlayerStrength();
        const strengthLevel = this.player.getStrengthLevel();
        
        // 获取基础死亡率（从outcomes中推算）
        const deathOutcomes = outcomes.filter(o => o.effects && o.effects.death);
        let baseDeathRate = 0;
        deathOutcomes.forEach(outcome => {
            baseDeathRate += outcome.probability;
        });
        
        // 根据玩家实力调整死亡率
        let adjustedDeathRate = this.calculateCombatProbability(baseDeathRate, playerStrength);
        
        // 重新分配概率
        const adjustedOutcomes = [...outcomes];
        const deathRateChange = adjustedDeathRate - baseDeathRate;
        
        // 调整死亡结果的概率
        let deathProbabilityPool = adjustedDeathRate;
        const deathOutcomeCount = deathOutcomes.length;
        
        adjustedOutcomes.forEach((outcome, index) => {
            if (outcome.effects && outcome.effects.death) {
                // 平均分配死亡概率
                outcome.probability = deathProbabilityPool / deathOutcomeCount;
                outcome.adjustedDeathRate = adjustedDeathRate; // 保存调整后的死亡率用于显示
            } else {
                // 非死亡结果按比例调整
                const remainingProbability = 1 - adjustedDeathRate;
                const originalNonDeathTotal = outcomes
                    .filter(o => !o.effects || !o.effects.death)
                    .reduce((sum, o) => sum + o.probability, 0);
                
                if (originalNonDeathTotal > 0) {
                    outcome.probability = (outcome.probability / originalNonDeathTotal) * remainingProbability;
                }
            }
        });
        
        // 确保概率总和为1
        const totalProbability = adjustedOutcomes.reduce((sum, o) => sum + o.probability, 0);
        if (totalProbability !== 1) {
            adjustedOutcomes.forEach(outcome => {
                outcome.probability = outcome.probability / totalProbability;
            });
        }
        
        return adjustedOutcomes;
    }
    
    // 计算战斗概率
    calculateCombatProbability(baseDeathRate, playerStrength) {
        // 根据魔窟层级和玩家实力调整死亡率
        const storyId = this.storyData.currentStoryId;
        let difficultyMultiplier = 1.0;
        
        // 判断魔窟层级
        if (storyId.includes('outer_cave') || storyId.includes('demon_cave_frontal') || storyId.includes('demon_cave_stealth')) {
            // 外层魔窟
            if (playerStrength < 1000) {
                difficultyMultiplier = 1.5; // 死亡率+50%
            } else if (playerStrength < 3000) {
                difficultyMultiplier = 1.2; // 死亡率+20%
            } else {
                difficultyMultiplier = 0.8; // 死亡率-20%
            }
        } else if (storyId.includes('middle_cave') || storyId.includes('ritual') || storyId.includes('stop_ritual')) {
            // 中层魔窟
            if (playerStrength < 3000) {
                difficultyMultiplier = 1.6; // 死亡率+60%
            } else if (playerStrength < 8000) {
                difficultyMultiplier = 1.3; // 死亡率+30%
            } else {
                difficultyMultiplier = 0.9; // 死亡率-10%
            }
        } else if (storyId.includes('deep_cave') || storyId.includes('demon_lord') || storyId.includes('challenge')) {
            // 深层魔窟
            if (playerStrength < 8000) {
                difficultyMultiplier = 1.8; // 死亡率+80%
            } else if (playerStrength < 20000) {
                difficultyMultiplier = 1.4; // 死亡率+40%
            } else {
                difficultyMultiplier = 1.0; // 保持原有难度
            }
        }
        
        // 计算调整后的死亡率
        let adjustedDeathRate = baseDeathRate * difficultyMultiplier;
        
        // 确保死亡率在合理范围内 (5%-80%)
        return Math.min(Math.max(adjustedDeathRate, 0.05), 0.80);
    }
    
    // 显示选择或继续按钮
    showChoicesOrContinue() {
        const choicesArea = document.getElementById('choices-area');
        const continueArea = document.getElementById('continue-area');
        
        setTimeout(() => {
            if (this.currentStoryNode.choices && this.currentStoryNode.choices.length > 0) {
                // 显示选择按钮
                choicesArea.style.display = 'flex';
                continueArea.style.display = 'none';
                this.displayChoices();
            } else {
                // 显示继续按钮
                choicesArea.style.display = 'none';
                continueArea.style.display = 'block';
            }
        }, this.isDisplayingText ? 2000 : 500);
    }
    
    // 显示选择按钮
    displayChoices() {
        const choicesArea = document.getElementById('choices-area');
        choicesArea.innerHTML = '';
        
        // 检查是否需要显示实力信息
        const needStrengthInfo = this.currentStoryNode.choices.some(choice => 
            choice.riskLevel === 'extreme' || choice.riskLevel === 'high'
        );
        
        // 如果有高风险选择，显示当前实力等级
        if (needStrengthInfo) {
            const strengthLevel = this.player.getStrengthLevel();
            const strengthInfo = document.createElement('div');
            strengthInfo.className = 'strength-info';
            strengthInfo.innerHTML = `
                <span style="color: ${strengthLevel.color}; font-weight: bold;">
                    当前实力等级: ${strengthLevel.level} (${strengthLevel.description})
                </span>
                <br>
                <span style="color: #c0c0c0; font-size: 0.9em;">
                    综合战力: ${this.player.calculatePlayerStrength()}
                </span>
            `;
            choicesArea.appendChild(strengthInfo);
        }
        
        this.currentStoryNode.choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            
            // 根据风险等级添加样式和提示
            if (choice.riskLevel) {
                switch (choice.riskLevel) {
                    case 'high':
                        button.style.borderColor = '#ff6b35';
                        button.title = '高风险选择 - 请根据实力谨慎考虑';
                        break;
                    case 'extreme':
                        button.style.borderColor = '#ff0000';
                        button.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.3)';
                        button.title = '极高风险选择 - 死亡概率很高！';
                        break;
                    case 'medium':
                        button.style.borderColor = '#ffa500';
                        button.title = '中等风险选择 - 有一定危险性';
                        break;
                }
            }
            
            button.onclick = () => this.makeChoice(index);
            choicesArea.appendChild(button);
            
            // 添加动画效果
            setTimeout(() => {
                button.classList.add('fade-in');
            }, index * 100);
        });
    }
    
    // 做出选择
    makeChoice(choiceIndex) {
        if (!this.currentStoryNode || !this.currentStoryNode.choices) {
            console.error("当前故事节点无效或没有选择:", this.currentStoryNode);
            return;
        }
        
        const choice = this.currentStoryNode.choices[choiceIndex];
        if (!choice) {
            console.error("选择索引无效:", choiceIndex);
            return;
        }
        
        // 立即隐藏所有选择按钮，防止重复点击
        const choicesArea = document.getElementById('choices-area');
        choicesArea.style.display = 'none';
        
        // 显示选择结果
        const storyTextElement = document.getElementById('story-text');
        storyTextElement.innerHTML += `<br><br><span style="color: #90EE90; font-weight: bold;">您选择了: ${choice.text}</span>`;
        
        // 应用效果
        this.applyEffects(choice.effects);
        
        // 跳转到下一个故事节点
        if (choice.nextStory) {
            if (this.storyData.storyExists(choice.nextStory)) {
                setTimeout(() => {
                    this.storyData.setCurrentStoryId(choice.nextStory);
                    this.loadCurrentStory();
                }, 1000);
            } else {
                console.error("目标故事节点不存在:", choice.nextStory);
                // 显示错误信息给用户
                storyTextElement.innerHTML += `<br><br><span style="color: #ff6b35;">抱歉，故事分支出现问题。请重新开始游戏。</span>`;
            }
        }
    }
    
    // 应用效果
    applyEffects(effects) {
        if (!effects) return;
        
        // 处理死亡
        if (effects.death) {
            const deathResult = this.player.die(effects.death);
            if (deathResult && deathResult.isGameOver) {
                setTimeout(() => {
                    this.showGameOver(deathResult.ending, deathResult.finalStats);
                }, 1000);
                return;
            }
        }
        
        // 处理灵力增加
        if (effects.power) {
            this.player.addPower(effects.power);
        }
        
        // 处理年龄增加
        if (effects.age) {
            const ageResult = this.player.addAge(effects.age);
            if (ageResult && ageResult.isGameOver) {
                setTimeout(() => {
                    this.showGameOver(ageResult.ending, ageResult.finalStats);
                }, 1000);
                return;
            }
        }
        
        // 处理伤害
        if (effects.damage) {
            const damageResult = this.player.takeDamage(effects.damage);
            if (damageResult && damageResult.isGameOver) {
                setTimeout(() => {
                    this.showGameOver(damageResult.ending, damageResult.finalStats);
                }, 1000);
                return;
            }
        }
        
        // 处理治疗
        if (effects.heal) {
            this.player.heal(effects.heal);
        }
    }
    
    // 继续故事
    continueStory() {
        // 隐藏继续按钮，继续下一个故事节点
        const continueArea = document.getElementById('continue-area');
        continueArea.style.display = 'none';
        
        // 这里可以添加默认的继续逻辑
        // 暂时显示选择，实际应该根据故事逻辑来
        this.showChoicesOrContinue();
    }
    
    // 显示结局
    showEnding() {
        const storyTextElement = document.getElementById('story-text');
        this.displayStoryText(this.currentStoryNode.text);
        
        setTimeout(() => {
            const endingStats = this.player.getStatusDescription();
            const finalMessage = `
                <br><br>
                <div style="color: #d4af37; font-size: 1.1em; margin-top: 20px;">
                    <strong>最终状态：</strong><br>
                    ${endingStats.replace(/\n/g, '<br>')}
                </div>
            `;
            
            storyTextElement.innerHTML += finalMessage;
            
            // 显示重新开始按钮
            const choicesArea = document.getElementById('choices-area');
            choicesArea.style.display = 'flex';
            choicesArea.innerHTML = `
                <button class="choice-btn restart-btn" onclick="gameEngine.restartGame()">
                    重新开始修仙之路
                </button>
            `;
        }, 3000);
    }
    
    // 显示游戏结束界面
    showGameOver(endingText, finalStats) {
        const gameOverDiv = document.getElementById('game-over');
        const endingTextDiv = document.getElementById('ending-text');
        
        let statsText = '';
        if (finalStats) {
            statsText = `
                <br><strong>最终状态：</strong><br>
                姓名：${finalStats.name}<br>
                年龄：${finalStats.age}岁<br>
                境界：${finalStats.realm}<br>
                灵力：${finalStats.power}<br>
                灵根：${finalStats.spiritualRoot}
            `;
        }
        
        endingTextDiv.innerHTML = endingText + statsText;
        gameOverDiv.style.display = 'flex';
        
        // 添加渐入效果
        setTimeout(() => {
            gameOverDiv.classList.add('fade-in');
        }, 100);
    }
    
    // 重新开始游戏
    restartGame() {
        // 隐藏游戏结束界面
        const gameOverDiv = document.getElementById('game-over');
        gameOverDiv.style.display = 'none';
        gameOverDiv.classList.remove('fade-in');
        
        // 重置游戏状态
        this.isGameRunning = false;
        this.currentStoryNode = null;
        
        // 重新初始化
        this.init();
    }
    
    // 快速完成文本显示
    skipTextAnimation() {
        if (this.isDisplayingText) {
            this.textDisplaySpeed = 1;
        }
    }
    
    // 保存游戏状态
    saveGame() {
        const gameState = {
            player: {
                name: this.player.name,
                age: this.player.age,
                lifespan: this.player.lifespan,
                realm: this.player.realm,
                power: this.player.power,
                spiritualRoot: this.player.spiritualRoot,
                health: this.player.health,
                currentSpiritualRoot: this.player.currentSpiritualRoot
            },
            currentStoryId: this.storyData.currentStoryId,
            isGameRunning: this.isGameRunning
        };
        
        localStorage.setItem('xiuxianGame', JSON.stringify(gameState));
        alert('游戏已保存！');
    }
    
    // 加载游戏状态
    loadGame() {
        const savedGame = localStorage.getItem('xiuxianGame');
        if (savedGame) {
            const gameState = JSON.parse(savedGame);
            
            // 恢复玩家状态
            Object.assign(this.player, gameState.player);
            this.player.updateDisplay();
            
            // 恢复故事状态
            this.storyData.setCurrentStoryId(gameState.currentStoryId);
            this.isGameRunning = gameState.isGameRunning;
            
            if (this.isGameRunning) {
                this.loadCurrentStory();
            }
            
            alert('游戏已加载！');
        } else {
            alert('没有找到存档！');
        }
    }
}

// 初始化游戏引擎
const gameEngine = new GameEngine();

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    gameEngine.init();
});

// 键盘快捷键
document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'Enter':
        case ' ':
            // 空格键或回车键继续
            if (gameEngine.isDisplayingText) {
                gameEngine.skipTextAnimation();
            } else {
                const continueBtn = document.querySelector('.continue-btn');
                if (continueBtn && continueBtn.style.display !== 'none') {
                    gameEngine.continueStory();
                }
            }
            event.preventDefault();
            break;
            
        case 'r':
        case 'R':
            // R键重新开始
            if (event.ctrlKey) {
                gameEngine.restartGame();
                event.preventDefault();
            }
            break;
            
        case 's':
        case 'S':
            // Ctrl+S保存游戏
            if (event.ctrlKey) {
                gameEngine.saveGame();
                event.preventDefault();
            }
            break;
            
        case 'l':
        case 'L':
            // Ctrl+L加载游戏
            if (event.ctrlKey) {
                gameEngine.loadGame();
                event.preventDefault();
            }
            break;
    }
});

// 点击加速文本显示
document.addEventListener('click', (event) => {
    if (gameEngine.isDisplayingText && !event.target.matches('button')) {
        gameEngine.skipTextAnimation();
    }
});
