// 玩家属性管理系统
class Player {
    constructor() {
        this.name = "林逸尘";
        this.age = 16;
        this.lifespan = 80;
        this.realm = "凡人";
        this.power = 0;
        this.spiritualRoot = "未觉醒";
        this.health = 100;
        this.money = 0;
        this.items = [];
        
        // 修仙境界系统
        this.realms = [
            { name: "凡人", powerRequired: 0, lifespanBonus: 0 },
            { name: "炼气初期", powerRequired: 100, lifespanBonus: 20 },
            { name: "炼气中期", powerRequired: 300, lifespanBonus: 40 },
            { name: "炼气后期", powerRequired: 600, lifespanBonus: 60 },
            { name: "筑基初期", powerRequired: 1000, lifespanBonus: 100 },
            { name: "筑基中期", powerRequired: 2000, lifespanBonus: 150 },
            { name: "筑基后期", powerRequired: 3500, lifespanBonus: 200 },
            { name: "金丹初期", powerRequired: 5500, lifespanBonus: 300 },
            { name: "金丹中期", powerRequired: 8000, lifespanBonus: 400 },
            { name: "金丹后期", powerRequired: 12000, lifespanBonus: 500 },
            { name: "元婴初期", powerRequired: 18000, lifespanBonus: 700 },
            { name: "元婴中期", powerRequired: 25000, lifespanBonus: 900 },
            { name: "元婴后期", powerRequired: 35000, lifespanBonus: 1200 },
            { name: "化神期", powerRequired: 50000, lifespanBonus: 1500 },
            { name: "炼虚期", powerRequired: 80000, lifespanBonus: 2000 },
            { name: "合体期", powerRequired: 120000, lifespanBonus: 3000 },
            { name: "大乘期", powerRequired: 200000, lifespanBonus: 5000 },
            { name: "散仙", powerRequired: 350000, lifespanBonus: 10000 },
            { name: "真仙", powerRequired: 500000, lifespanBonus: 20000 }
        ];
        
        // 灵根类型
        this.spiritualRoots = [
            { name: "废灵根", multiplier: 0.5, description: "修炼极其困难" },
            { name: "杂灵根", multiplier: 0.8, description: "修炼缓慢" },
            { name: "单灵根", multiplier: 1.5, description: "天赋异禀" },
            { name: "异灵根", multiplier: 2.0, description: "万中无一" },
            { name: "天灵根", multiplier: 3.0, description: "天选之子" }
        ];
        
        this.currentSpiritualRoot = null;
        this.isShowingBreakthrough = false; // 防止重复显示突破消息
        this.isDisplayingBreakthrough = false; // 是否正在显示突破文本
        this.breakthroughTextSpeed = 50; // 突破消息显示速度（毫秒）
        this.pendingNextStory = null; // 等待突破确认后跳转的故事节点
    }
    
    // 更新显示
    updateDisplay() {
        document.getElementById('player-name').textContent = this.name;
        document.getElementById('player-realm').textContent = this.realm;
        document.getElementById('player-power').textContent = this.power;
        document.getElementById('player-lifespan').textContent = `${this.lifespan}年`;
        document.getElementById('player-age').textContent = `${this.age}岁`;
        document.getElementById('player-spiritual-root').textContent = this.spiritualRoot;
    }
    
    // 增加灵力
    addPower(amount) {
        const multiplier = this.currentSpiritualRoot ? this.currentSpiritualRoot.multiplier : 1;
        this.power += Math.floor(amount * multiplier);
        this.checkRealmBreakthrough();
        this.updateDisplay();
    }
    
    // 检查突破境界
    checkRealmBreakthrough() {
        const breakthroughs = [];
        let currentRealmIndex = this.realms.findIndex(r => r.name === this.realm);
        
        // 检查所有可以突破的境界
        for (let i = currentRealmIndex + 1; i < this.realms.length; i++) {
            const realm = this.realms[i];
            if (this.power >= realm.powerRequired) {
                breakthroughs.push(realm);
            } else {
                break; // 如果不能突破当前境界，就停止检查更高境界
            }
        }
        
        // 如果有突破，一次性完成所有突破
        if (breakthroughs.length > 0) {
            const finalRealm = breakthroughs[breakthroughs.length - 1];
            this.realm = finalRealm.name;
            this.lifespan = 80 + finalRealm.lifespanBonus;
            
            // 显示突破信息（合并多个突破）
            this.showBreakthroughMessage(breakthroughs);
        }
    }
    
    // 显示突破信息
    showBreakthroughMessage(breakthroughs) {
        if (!breakthroughs || breakthroughs.length === 0) return;
        
        // 防止在文本显示期间重复触发
        if (this.isShowingBreakthrough) return;
        this.isShowingBreakthrough = true;
        
        let message;
        
        // 检查参数类型，如果已经是字符串则直接使用
        if (typeof breakthroughs === 'string') {
            message = breakthroughs;
        } else if (Array.isArray(breakthroughs)) {
            // 处理数组形式的突破信息
            if (breakthroughs.length === 1) {
                // 单个突破
                const realm = breakthroughs[0];
                message = `恭喜！您成功突破至${realm.name}！\n灵力大增，寿元延长至${this.lifespan}年！`;
            } else {
                // 多个连续突破
                const startRealm = breakthroughs[0].name;
                const endRealm = breakthroughs[breakthroughs.length - 1].name;
                const realmList = breakthroughs.map(r => r.name).join(' → ');
                message = `恭喜！您连续突破多个境界！\n${realmList}\n灵力暴涨，寿元延长至${this.lifespan}年！`;
            }
        } else {
            // 兜底处理，避免显示 [object Object]
            console.error("突破消息参数类型错误:", typeof breakthroughs, breakthroughs);
            message = `恭喜！您成功突破至${this.realm}！\n灵力大增，寿元延长至${this.lifespan}年！`;
        }
        
        console.log("准备显示突破消息:", message);
        
        // 显示突破消息到游戏文本区域而不是使用alert
        this.displayBreakthroughInGame(message);
        
        // 注意：不在这里重置标志，等待玩家确认后再重置
    }
    
    // 显示突破文本（打字机效果）
    displayBreakthroughText(text, container) {
        this.isDisplayingBreakthrough = true;
        
        let index = 0;
        const displayChar = () => {
            if (index < text.length) {
                if (text[index] === '\n') {
                    container.innerHTML += '<br>';
                } else {
                    container.innerHTML += text[index];
                }
                index++;
                setTimeout(displayChar, this.breakthroughTextSpeed);
            } else {
                this.isDisplayingBreakthrough = false;
                // 文本显示完成后，显示确认按钮
                this.showBreakthroughConfirmButton(container);
            }
        };
        
        displayChar();
    }
    
    // 显示突破确认按钮
    showBreakthroughConfirmButton(container) {
        const buttonHtml = `
            <br><br>
            <button id="breakthrough-confirm-btn" style="
                background: linear-gradient(45deg, #ffd700, #ffed4e);
                color: #1a1a1a;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                font-weight: bold;
                cursor: pointer;
                font-size: 14px;
                box-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
                transition: all 0.3s ease;
                animation: button-fade-in 0.5s ease-in;
            " onmouseover="this.style.transform='scale(1.05)'" 
               onmouseout="this.style.transform='scale(1)'"
               onclick="gameEngine.player.confirmBreakthrough()">
                继续修仙之路
            </button>
        `;
        
        container.innerHTML += buttonHtml;
        
        // 添加按钮淡入动画CSS
        if (!document.getElementById('button-fadein-animation-style')) {
            const style = document.createElement('style');
            style.id = 'button-fadein-animation-style';
            style.textContent = `
                @keyframes button-fade-in {
                    0% { opacity: 0; transform: translateY(10px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // 快速完成突破文本显示
    skipBreakthroughAnimation() {
        if (this.isDisplayingBreakthrough) {
            this.breakthroughTextSpeed = 1;
        }
    }
    
    // 在游戏中显示突破消息
    displayBreakthroughInGame(message) {
        // 检查游戏引擎是否正在显示文本，如果是则等待
        const waitForStoryText = () => {
            if (typeof gameEngine !== 'undefined' && gameEngine.isDisplayingText) {
                console.log("等待故事文本显示完成...");
                setTimeout(waitForStoryText, 100);
                return;
            }
            
            console.log("故事文本显示完成，开始显示突破消息");
            this.renderBreakthroughMessage(message);
        };
        
        // 开始等待故事文本完成
        waitForStoryText();
    }
    
    // 渲染突破消息到DOM（分离出来的方法）
    renderBreakthroughMessage(message) {
        const storyTextElement = document.getElementById('story-text');
        if (storyTextElement) {
            const breakthroughDiv = document.createElement('div');
            breakthroughDiv.className = 'breakthrough-message';
            breakthroughDiv.style.cssText = `
                color: #ffd700;
                font-weight: bold;
                text-align: center;
                padding: 20px;
                margin: 15px 0;
                border: 2px solid #ffd700;
                border-radius: 8px;
                background: rgba(255, 215, 0, 0.1);
                box-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
                animation: breakthrough-glow 2s ease-in-out;
            `;
            
            // 创建空的文本容器
            const textContainer = document.createElement('div');
            textContainer.className = 'breakthrough-text';
            breakthroughDiv.appendChild(textContainer);
            
            // 添加到故事文本后面
            storyTextElement.appendChild(breakthroughDiv);
            
            // 隐藏游戏控制按钮，防止玩家跳过突破消息
            this.hideGameControls();
            
            // 滚动到突破消息
            breakthroughDiv.scrollIntoView({ behavior: 'smooth' });
            
            // 添加动画效果的CSS（如果还没有的话）
            if (!document.getElementById('breakthrough-animation-style')) {
                const style = document.createElement('style');
                style.id = 'breakthrough-animation-style';
                style.textContent = `
                    @keyframes breakthrough-glow {
                        0% { transform: scale(0.8); opacity: 0; }
                        50% { transform: scale(1.05); opacity: 1; }
                        100% { transform: scale(1); opacity: 1; }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // 等待动画完成后开始显示文本
            setTimeout(() => {
                this.displayBreakthroughText(message, textContainer);
            }, 500);
        }
    }
    
    // 隐藏游戏控制按钮
    hideGameControls() {
        const choicesArea = document.getElementById('choices-area');
        const continueArea = document.getElementById('continue-area');
        
        if (choicesArea) {
            choicesArea.style.display = 'none';
        }
        if (continueArea) {
            continueArea.style.display = 'none';
        }
    }
    
    // 显示游戏控制按钮
    showGameControls() {
        // 立即重置突破标志，确保游戏可以正常显示选项
        this.isShowingBreakthrough = false;
        this.isDisplayingBreakthrough = false;
        console.log("showGameControls: 重置突破标志并恢复控制");
        
        // 这里需要根据当前游戏状态决定显示哪些控制按钮
        // 通知游戏引擎恢复正常流程
        if (typeof gameEngine !== 'undefined' && gameEngine && gameEngine.currentStoryNode) {
            console.log("showGameControls: 准备调用showChoicesOrContinue");
            // 减少延迟时间，确保快速响应
            setTimeout(() => {
                console.log("showGameControls: 调用showChoicesOrContinue");
                gameEngine.showChoicesOrContinue();
            }, 100);
        } else {
            console.error("showGameControls: gameEngine或currentStoryNode不可用");
            // 尝试强制恢复控制
            this.forceShowGameControls();
        }
    }
    
    // 强制显示游戏控制（故障恢复机制）
    forceShowGameControls() {
        console.log("强制恢复游戏控制...");
        
        // 重置所有可能的阻塞状态
        this.isShowingBreakthrough = false;
        this.isDisplayingBreakthrough = false;
        this.pendingNextStory = null;
        
        // 直接显示控制区域
        const choicesArea = document.getElementById('choices-area');
        const continueArea = document.getElementById('continue-area');
        
        if (choicesArea) {
            choicesArea.style.display = 'block';
            console.log("强制显示choices-area");
        }
        if (continueArea) {
            continueArea.style.display = 'block';
            console.log("强制显示continue-area");
        }
        
        // 如果有当前故事节点，尝试重新渲染选项
        if (typeof gameEngine !== 'undefined' && gameEngine) {
            console.log("尝试重新加载当前故事...");
            
            // 给一个短暂延迟让DOM更新
            setTimeout(() => {
                try {
                    if (gameEngine.currentStoryNode) {
                        console.log("重新显示当前故事节点的选项");
                        gameEngine.showChoicesOrContinue();
                    } else if (gameEngine.storyData && gameEngine.storyData.getCurrentStory) {
                        console.log("重新加载当前故事");
                        gameEngine.loadCurrentStory();
                    } else {
                        console.log("无法获取当前故事，显示默认继续按钮");
                        this.showDefaultContinueButton();
                    }
                } catch (error) {
                    console.error("强制恢复控制时发生错误:", error);
                    this.showDefaultContinueButton();
                }
            }, 50);
        } else {
            console.log("gameEngine不可用，显示默认继续按钮");
            this.showDefaultContinueButton();
        }
    }
    
    // 显示默认的继续按钮（最后的保险措施）
    showDefaultContinueButton() {
        console.log("显示默认继续按钮作为保险措施");
        
        const continueArea = document.getElementById('continue-area');
        if (continueArea) {
            continueArea.innerHTML = `
                <button onclick="window.location.reload()" style="
                    background: linear-gradient(45deg, #4CAF50, #45a049);
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 14px;
                    margin: 5px;
                ">
                    刷新游戏
                </button>
            `;
            continueArea.style.display = 'block';
            console.log("已显示默认继续按钮");
        }
    }
    
    // 确认突破消息
    confirmBreakthrough() {
        console.log("=== 突破确认开始 ===");
        console.log("当前isShowingBreakthrough状态:", this.isShowingBreakthrough);
        console.log("当前isDisplayingBreakthrough状态:", this.isDisplayingBreakthrough);
        console.log("待跳转节点:", this.pendingNextStory);
        
        // 保存待跳转节点信息
        const nextStory = this.pendingNextStory;
        
        // 立即强制重置所有突破相关标志
        this.isShowingBreakthrough = false;
        this.isDisplayingBreakthrough = false;
        this.pendingNextStory = null;
        
        // 立即移除突破消息DOM元素
        this.removeBreakthroughMessages();
        
        console.log("突破确认：所有状态已重置，准备恢复游戏控制");
        
        // 立即恢复游戏控制，不使用延迟
        this.resetBreakthroughState();
        
        if (nextStory) {
            console.log(`准备跳转到节点 "${nextStory}"`);
            this.executeStoryTransition(nextStory);
        } else {
            console.log("没有待跳转节点，直接恢复游戏控制");
            this.forceRestoreGameControls();
        }
        
        console.log("=== 突破确认结束 ===");
    }
    
    // 重置突破状态（强化版）
    resetBreakthroughState() {
        console.log("执行强化突破状态重置...");
        
        // 多重重置，确保状态清除
        this.isShowingBreakthrough = false;
        this.isDisplayingBreakthrough = false;
        
        // 使用 Object.defineProperty 强制设置属性
        try {
            Object.defineProperty(this, 'isShowingBreakthrough', {
                value: false,
                writable: true,
                configurable: true
            });
            Object.defineProperty(this, 'isDisplayingBreakthrough', {
                value: false,
                writable: true,
                configurable: true
            });
        } catch (e) {
            console.warn("无法使用 defineProperty 重置状态:", e);
        }
        
        console.log("强化状态重置完成 - isShowingBreakthrough:", this.isShowingBreakthrough);
        console.log("强化状态重置完成 - isDisplayingBreakthrough:", this.isDisplayingBreakthrough);
    }
    
    // 移除突破消息
    removeBreakthroughMessages() {
        console.log("开始移除突破消息...");
        
        const breakthroughMessages = document.querySelectorAll('.breakthrough-message');
        console.log("找到突破消息数量:", breakthroughMessages.length);
        
        breakthroughMessages.forEach((msg, index) => {
            console.log(`立即移除突破消息 ${index + 1}`);
            if (msg.parentNode) {
                msg.parentNode.removeChild(msg);
                console.log(`突破消息 ${index + 1} 已移除`);
            }
        });
        
        // 确保完全清除
        setTimeout(() => {
            const remainingMessages = document.querySelectorAll('.breakthrough-message');
            remainingMessages.forEach(msg => {
                if (msg.parentNode) {
                    msg.parentNode.removeChild(msg);
                }
            });
            console.log("二次清理完成");
        }, 50);
    }
    
    // 执行故事跳转
    executeStoryTransition(nextStory) {
        console.log(`开始执行故事跳转到 "${nextStory}"`);
        
        if (typeof gameEngine !== 'undefined' && gameEngine) {
            if (gameEngine.storyData && typeof gameEngine.storyData.storyExists === 'function') {
                if (gameEngine.storyData.storyExists(nextStory)) {
                    console.log(`节点 "${nextStory}" 存在，执行跳转`);
                    
                    // 最后一次确保突破状态重置
                    this.resetBreakthroughState();
                    
                    gameEngine.storyData.setCurrentStoryId(nextStory);
                    gameEngine.loadCurrentStory();
                    
                    console.log("故事跳转完成");
                } else {
                    console.error(`节点 "${nextStory}" 不存在`);
                    this.forceRestoreGameControls();
                }
            } else {
                console.error("StoryData对象未正确初始化");
                this.forceRestoreGameControls();
            }
        } else {
            console.error("GameEngine未定义或不可用");
            this.forceRestoreGameControls();
        }
    }
    
    // 处理autoAction中的突破（新增方法）
    handleAutoActionBreakthrough() {
        console.log("=== autoAction突破处理开始 ===");
        
        // 等待突破动画完成后，检查是否有待处理的选项显示
        setTimeout(() => {
            console.log("检查是否需要恢复游戏控制...");
            
            // 如果没有待跳转的故事节点，说明需要在当前节点显示选项
            if (!this.pendingNextStory && typeof gameEngine !== 'undefined' && gameEngine) {
                console.log("autoAction突破后，准备显示当前节点的选项");
                
                // 确保突破状态重置
                this.resetBreakthroughState();
                
                // 调用游戏引擎的后续处理逻辑
                if (typeof gameEngine.handlePostAutoAction === 'function') {
                    gameEngine.handlePostAutoAction();
                } else {
                    // 备用方案：直接显示选项
                    gameEngine.showChoicesOrContinue();
                }
            }
        }, 1000); // 给突破动画留出时间
    }
    
    // 强制恢复游戏控制（升级版）
    forceRestoreGameControls() {
        console.log("执行强制游戏控制恢复...");
        
        // 确保突破状态重置
        this.resetBreakthroughState();
        
        // 强制调用游戏引擎的选项显示
        if (typeof gameEngine !== 'undefined' && gameEngine) {
            console.log("调用 gameEngine.showChoicesOrContinue()");
            
            // 延迟调用，确保状态已完全重置
            setTimeout(() => {
                this.resetBreakthroughState(); // 再次重置
                gameEngine.showChoicesOrContinue();
            }, 50);
            
            // 备用恢复机制
            setTimeout(() => {
                if (this.isShowingBreakthrough || this.isDisplayingBreakthrough) {
                    console.warn("检测到状态未正确重置，执行紧急恢复");
                    this.resetBreakthroughState();
                    this.emergencyControlRestore();
                }
            }, 500);
        } else {
            console.error("GameEngine不可用，执行紧急恢复");
            this.emergencyControlRestore();
        }
    }
    
    // 紧急控制恢复
    emergencyControlRestore() {
        console.log("执行紧急控制恢复...");
        
        const choicesArea = document.getElementById('choices-area');
        const continueArea = document.getElementById('continue-area');
        
        // 强制显示继续按钮
        if (continueArea) {
            continueArea.style.display = 'block';
            continueArea.innerHTML = `
                <div style="text-align: center; margin: 20px;">
                    <p style="color: #ffd700; margin-bottom: 15px;">游戏控制已恢复</p>
                    <button onclick="gameEngine.showChoicesOrContinue()" style="
                        background: linear-gradient(45deg, #4CAF50, #45a049);
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 6px;
                        cursor: pointer;
                        font-size: 16px;
                        margin: 5px;
                    ">
                        继续游戏
                    </button>
                    <button onclick="window.location.reload()" style="
                        background: linear-gradient(45deg, #ff6b35, #ff5722);
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 6px;
                        cursor: pointer;
                        font-size: 16px;
                        margin: 5px;
                    ">
                        刷新页面
                    </button>
                </div>
            `;
            console.log("紧急控制恢复完成");
        }
        
        if (choicesArea) {
            choicesArea.style.display = 'none';
        }
    }
    
    // 觉醒灵根
    awakeSpiritualRoot(rootType = null) {
        if (!rootType) {
            // 随机觉醒灵根
            const random = Math.random();
            if (random < 0.4) {
                rootType = this.spiritualRoots[1]; // 杂灵根
            } else if (random < 0.7) {
                rootType = this.spiritualRoots[0]; // 废灵根
            } else if (random < 0.9) {
                rootType = this.spiritualRoots[2]; // 单灵根
            } else if (random < 0.98) {
                rootType = this.spiritualRoots[3]; // 异灵根
            } else {
                rootType = this.spiritualRoots[4]; // 天灵根
            }
        }
        
        this.currentSpiritualRoot = rootType;
        this.spiritualRoot = rootType.name;
        this.updateDisplay();
        
        return `您觉醒了${rootType.name}！${rootType.description}`;
    }
    
    // 增加年龄
    addAge(years) {
        this.age += years;
        this.updateDisplay();
        
        // 检查是否寿终正寝
        if (this.age >= this.lifespan) {
            return this.die("寿终正寝");
        }
        return null;
    }
    
    // 扣除生命值
    takeDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            return this.die("身死道消");
        }
        return null;
    }
    
    // 恢复生命值
    heal(amount) {
        this.health = Math.min(100, this.health + amount);
    }
    
    // 死亡处理
    die(cause) {
        const deathMessages = {
            "寿终正寝": `您在${this.age}岁时寿终正寝，修为停留在${this.realm}。虽然未能长生不老，但也算是度过了平凡而充实的一生。`,
            "身死道消": `您在修炼过程中走火入魔，最终身死道消。修仙路险恶，一步不慎便是万劫不复。`,
            "渡劫失败": `您在渡劫时被天雷轰杀，魂飞魄散。天道无情，不是每个人都能逆天而行。`,
            "被杀": `您在江湖争斗中不幸身亡。修仙界弱肉强食，实力不足终将成为他人的垫脚石。`,
            "心魔入侵": `您被心魔侵蚀，最终迷失自我。修心比修身更为重要，这是血的教训。`
        };
        
        return {
            isGameOver: true,
            ending: deathMessages[cause] || "您的修仙之路就此结束...",
            finalStats: {
                name: this.name,
                age: this.age,
                realm: this.realm,
                power: this.power,
                spiritualRoot: this.spiritualRoot
            }
        };
    }
    
    // 设置玩家姓名
    setName(name) {
        this.name = name;
        this.updateDisplay();
    }
    
    // 重置玩家数据
    reset() {
        this.name = "林逸尘";
        this.age = 16;
        this.lifespan = 80;
        this.realm = "凡人";
        this.power = 0;
        this.spiritualRoot = "未觉醒";
        this.health = 100;
        this.money = 0;
        this.items = [];
        this.currentSpiritualRoot = null;
        this.isShowingBreakthrough = false; // 重置突破状态标志
        this.isDisplayingBreakthrough = false; // 重置突破文本显示状态
        this.breakthroughTextSpeed = 50; // 重置突破文本速度
        this.pendingNextStory = null; // 重置待跳转的故事节点
        this.updateDisplay();
    }
    
    // 获取当前状态描述
    getStatusDescription() {
        const realmIndex = this.realms.findIndex(r => r.name === this.realm);
        const nextRealm = realmIndex < this.realms.length - 1 ? this.realms[realmIndex + 1] : null;
        
        let description = `当前境界：${this.realm}\n`;
        description += `灵力：${this.power}\n`;
        description += `年龄：${this.age}岁\n`;
        description += `寿命：${this.lifespan}年\n`;
        description += `灵根：${this.spiritualRoot}\n`;
        
        if (nextRealm) {
            const powerNeeded = nextRealm.powerRequired - this.power;
            description += `\n距离下一境界还需要${powerNeeded}点灵力`;
        }
        
        return description;
    }
    
    // 计算玩家综合实力
    calculatePlayerStrength() {
        const basePower = this.power;
        const realmIndex = this.realms.findIndex(r => r.name === this.realm);
        const realmBonus = realmIndex * 100;
        const rootMultiplier = this.currentSpiritualRoot ? this.currentSpiritualRoot.multiplier : 1;
        
        return Math.floor((basePower + realmBonus) * rootMultiplier);
    }
    
    // 获取当前境界索引
    getCurrentRealmIndex() {
        return this.realms.findIndex(r => r.name === this.realm);
    }
    
    // 获取实力等级描述
    getStrengthLevel() {
        const strength = this.calculatePlayerStrength();
        
        if (strength < 500) {
            return { level: "新手", description: "初入修仙", color: "#90EE90" };
        } else if (strength < 2000) {
            return { level: "入门", description: "略有小成", color: "#87CEEB" };
        } else if (strength < 8000) {
            return { level: "进阶", description: "渐入佳境", color: "#DDA0DD" };
        } else if (strength < 25000) {
            return { level: "高手", description: "实力不俗", color: "#F0E68C" };
        } else {
            return { level: "大师", description: "修为高深", color: "#FFD700" };
        }
    }
}
