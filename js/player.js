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
        for (let i = this.realms.length - 1; i >= 0; i--) {
            const realm = this.realms[i];
            if (this.power >= realm.powerRequired && this.realm !== realm.name) {
                this.realm = realm.name;
                this.lifespan = 80 + realm.lifespanBonus;
                
                // 显示突破信息
                if (realm.name !== "凡人") {
                    this.showBreakthroughMessage(realm.name);
                }
                break;
            }
        }
    }
    
    // 显示突破信息
    showBreakthroughMessage(newRealm) {
        const message = `恭喜！您成功突破至${newRealm}！\n灵力大增，寿元延长！`;
        setTimeout(() => {
            alert(message);
        }, 500);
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
