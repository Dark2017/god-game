// 故事数据结构
class StoryData {
    constructor() {
        this.currentStoryId = "start";
        this.storyNodes = this.initializeStory();
    }
    
    // 设置当前故事ID
    setCurrentStoryId(storyId) {
        this.currentStoryId = storyId;
    }
    
    // 获取当前故事节点
    getCurrentStory() {
        return this.storyNodes[this.currentStoryId];
    }
    
    // 检查故事节点是否存在
    storyExists(storyId) {
        return this.storyNodes.hasOwnProperty(storyId);
    }
    
    initializeStory() {
        return {
            "start": {
                text: () => `您是一个平凡的山村少年，名叫${gameEngine.player.name}。今日在山中采药时，意外发现了一个古老的洞穴，洞穴深处散发着微弱的灵光...`,
                choices: [
                    {
                        text: "勇敢地进入洞穴探索",
                        nextStory: "cave_explore",
                        effects: { courage: 1 }
                    },
                    {
                        text: "谨慎地在洞口观察",
                        nextStory: "cave_observe",
                        effects: { wisdom: 1 }
                    },
                    {
                        text: "害怕地离开这里",
                        nextStory: "leave_cave",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "cave_explore": {
                text: "您勇敢地踏入洞穴，越往深处走，灵光越是强烈。突然，您发现了一块古老的玉简，上面刻着密密麻麻的文字...",
                choices: [
                    {
                        text: "立即查看玉简内容",
                        nextStory: "read_jade_slip",
                        effects: { power: 50 }
                    },
                    {
                        text: "先检查周围是否有危险",
                        nextStory: "check_danger",
                        effects: { wisdom: 1 }
                    }
                ]
            },
            
            "cave_observe": {
                text: "您在洞口仔细观察，发现洞穴中似乎有阵法守护。经过一番思考，您找到了安全进入的方法...",
                choices: [
                    {
                        text: "破解阵法进入",
                        nextStory: "break_array",
                        effects: { power: 30, wisdom: 1 }
                    },
                    {
                        text: "寻找其他入口",
                        nextStory: "find_entrance",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "leave_cave": {
                text: "您决定离开这个神秘的地方。回到村里后，您把这件事告诉了村长。村长神色凝重地说：'孩子，那可能是传说中的修仙洞府...'",
                choices: [
                    {
                        text: "请求村长陪同前往",
                        nextStory: "village_elder_help",
                        effects: { age: 2 }
                    },
                    {
                        text: "独自再次前往",
                        nextStory: "return_alone",
                        effects: { age: 1, courage: 1 }
                    },
                    {
                        text: "放弃这次机缘",
                        nextStory: "give_up_chance",
                        effects: { age: 5 }
                    }
                ]
            },
            
            // 添加缺失的关键故事节点
            "stealth_bypass": {
                text: "您成功绕过了危险区域，继续深入魔窟...",
                choices: [
                    {
                        text: "继续前进",
                        nextStory: "middle_cave_direct",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "stealth_observe": {
                text: "您暗中观察，发现这些邪修正在进行血祭仪式...",
                choices: [
                    {
                        text: "立即出手阻止",
                        nextStory: "stop_ritual",
                        effects: { power: 150 }
                    }
                ]
            },
            
            "stealth_ambush": {
                text: "您趁邪修不备发动偷袭！",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.6,
                        result: "ambush_success",
                        effects: { power: 200 }
                    },
                    {
                        probability: 0.4,
                        result: "ambush_failed",
                        effects: { damage: 40 }
                    }
                ]
            },
            
            "ambush_success": {
                text: "偷袭成功！您击败了邪修...",
                choices: [
                    {
                        text: "继续深入",
                        nextStory: "middle_cave_direct",
                        effects: { power: 100 }
                    }
                ]
            },
            
            "ambush_failed": {
                text: "偷袭失败，您陷入了困境...",
                choices: [
                    {
                        text: "努力战斗",
                        nextStory: "outer_cave_hard_fight",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "ventilation_entry": {
                text: "通过通风口，您成功避开了大部分守卫...",
                choices: [
                    {
                        text: "继续探索",
                        nextStory: "middle_cave_direct",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "seek_safer_entry": {
                text: "您找到了一个更安全的入口...",
                choices: [
                    {
                        text: "从这里进入",
                        nextStory: "outer_cave_quick_victory",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "outer_cave_search": {
                text: "您搜索外层区域，发现了有用的情报...",
                choices: [
                    {
                        text: "继续深入",
                        nextStory: "middle_cave_direct",
                        effects: { power: 100 }
                    }
                ]
            },
            
            "rescue_prisoners": {
                text: "您发现了被囚禁的村民...",
                choices: [
                    {
                        text: "救出他们",
                        nextStory: "middle_cave_direct",
                        effects: { wisdom: 2 }
                    }
                ]
            },
            
            "wounded_advance": {
                text: "您不顾伤势强行深入...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "heroic_advance",
                        effects: { power: 300 }
                    },
                    {
                        probability: 0.3,
                        result: "risky_advance", 
                        effects: { power: 150, damage: 40 }
                    },
                    {
                        probability: 0.2,
                        result: "bleeding_death",
                        effects: { death: "失血过多而死" }
                    }
                ]
            },
            
            "heroic_advance": {
                text: "您的英勇让您获得了额外的力量...",
                choices: [
                    {
                        text: "继续前进",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "risky_advance": {
                text: "您虽然前进了，但伤势加重...",
                choices: [
                    {
                        text: "坚持下去",
                        nextStory: "middle_cave_direct",
                        effects: { power: 100 }
                    }
                ]
            },
            
            "heal_in_cave": {
                text: "您在隐蔽处疗伤...",
                choices: [
                    {
                        text: "恢复后继续",
                        nextStory: "middle_cave_direct",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "tactical_retreat": {
                text: "您明智地选择了撤退...",
                choices: [
                    {
                        text: "重新计划",
                        nextStory: "demon_cave_alternate_entry",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "sabotage_ritual": {
                text: "您破坏了仪式法阵...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.7,
                        result: "sabotage_success",
                        effects: { power: 250 }
                    },
                    {
                        probability: 0.3,
                        result: "sabotage_discovered",
                        effects: { power: 100, damage: 50 }
                    }
                ]
            },
            
            "sabotage_success": {
                text: "成功破坏了仪式！",
                choices: [
                    {
                        text: "继续深入",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "sabotage_discovered": {
                text: "您被发现了，但还有机会...",
                choices: [
                    {
                        text: "继续战斗",
                        nextStory: "stop_ritual",
                        effects: { power: 100 }
                    }
                ]
            },
            
            "observe_ritual": {
                text: "您观察仪式过程，学到了秘密...",
                choices: [
                    {
                        text: "在关键时刻出手",
                        nextStory: "stop_ritual",
                        effects: { power: 200, wisdom: 1 }
                    }
                ]
            },
            
            "clear_middle_cave": {
                text: "您清理了中层的邪修...",
                choices: [
                    {
                        text: "前往深层",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "find_weakness": {
                text: "您发现了邪修头领的弱点...",
                choices: [
                    {
                        text: "利用弱点",
                        nextStory: "challenge_demon_lord",
                        effects: { power: 300 }
                    }
                ]
            },
            
            "obtain_demon_treasure": {
                text: "您获得了魔王遗宝——嗜血魔剑！",
                choices: [
                    {
                        text: "炼化魔剑",
                        nextStory: "demon_cave_victory",
                        effects: { power: 1500 }
                    },
                    {
                        text: "封印魔剑",
                        nextStory: "demon_cave_victory",
                        effects: { power: 500 }
                    }
                ]
            },
            
            "destroy_demon_cave": {
                text: "您摧毁了魔窟，为民除害！",
                choices: [
                    {
                        text: "安全返回",
                        nextStory: "demon_cave_victory",
                        effects: { power: 300 }
                    }
                ]
            },
            
            // 宗门相关节点
            "fire_cultivation": {
                text: "您修炼火系功法，战斗力大增...",
                choices: [
                    {
                        text: "申请进入内门",
                        nextStory: "inner_disciple_training",
                        effects: { power: 500, age: 10 }
                    }
                ]
            },
            
            "sect_tournament": {
                text: "门派比武大会开始！",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "tournament_victory",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.5,
                        result: "tournament_defeat",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "tournament_victory": {
                text: "您在比武中获胜！",
                choices: [
                    {
                        text: "继续修炼",
                        nextStory: "inner_disciple_training",
                        effects: { power: 300 }
                    }
                ]
            },
            
            "tournament_defeat": {
                text: "虽然失败，但收获了经验...",
                choices: [
                    {
                        text: "重新努力",
                        nextStory: "sect_hard_training",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "combat_training": {
                text: "您专注实战训练...",
                choices: [
                    {
                        text: "继续提升",
                        nextStory: "inner_disciple_training",
                        effects: { power: 400, age: 5 }
                    }
                ]
            },
            
            "internal_cultivation": {
                text: "您专心修炼内功...",
                choices: [
                    {
                        text: "尝试突破",
                        nextStory: "attempt_golden_core",
                        effects: { power: 600, age: 10 }
                    }
                ]
            },
            
            "dangerous_mission": {
                text: "您接取了危险任务...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.6,
                        result: "mission_success",
                        effects: { power: 600 }
                    },
                    {
                        probability: 0.4,
                        result: "mission_injury",
                        effects: { power: 300, damage: 50 }
                    }
                ]
            },
            
            "mission_success": {
                text: "任务成功完成！",
                choices: [
                    {
                        text: "继续历练",
                        nextStory: "inner_disciple_training",
                        effects: { power: 300 }
                    }
                ]
            },
            
            "mission_injury": {
                text: "任务完成但受伤了...",
                choices: [
                    {
                        text: "疗伤修炼",
                        nextStory: "sect_hard_training",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "routine_missions": {
                text: "您稳步完成常规任务...",
                choices: [
                    {
                        text: "申请更高任务",
                        nextStory: "inner_disciple_training",
                        effects: { power: 400, age: 15 }
                    }
                ]
            },
            
            "advanced_training": {
                text: "您修炼了高级功法...",
                choices: [
                    {
                        text: "继续深造",
                        nextStory: "inner_disciple_training",
                        effects: { power: 800, age: 15 }
                    }
                ]
            },
            
            "team_missions": {
                text: "您继续团队任务...",
                choices: [
                    {
                        text: "积累经验",
                        nextStory: "inner_disciple_training",
                        effects: { power: 400, age: 10 }
                    }
                ]
            },
            
            "solo_missions": {
                text: "您申请独立任务...",
                choices: [
                    {
                        text: "提升实力",
                        nextStory: "inner_disciple_training",
                        effects: { power: 350, age: 8 }
                    }
                ]
            },
            
            "recovery_period": {
                text: "您专心疗伤恢复...",
                choices: [
                    {
                        text: "重新开始修炼",
                        nextStory: "sect_hard_training",
                        effects: { age: 10 }
                    }
                ]
            },
            
            "healing_cultivation": {
                text: "您边疗伤边修炼...",
                choices: [
                    {
                        text: "缓慢但稳定进步",
                        nextStory: "inner_disciple_training",
                        effects: { power: 300, age: 15 }
                    }
                ]
            },
            
            "confess_failure": {
                text: "您向宗门请罪...",
                choices: [
                    {
                        text: "努力赎罪",
                        nextStory: "sect_hard_training",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "prepare_revenge": {
                text: "您努力修炼准备再次挑战...",
                choices: [
                    {
                        text: "重新挑战",
                        nextStory: "elder_mission",
                        effects: { power: 500, age: 20 }
                    }
                ]
            },
            
            "ancient_battlefield": {
                text: "您前往古战场寻宝...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "battlefield_treasure",
                        effects: { power: 800 }
                    },
                ]
            },
            
            "read_jade_slip": {
                text: "您仔细查看玉简上的文字，原来这是一本基础的修仙功法——《基础吐纳术》。功法虽然简单，但对初学者来说极为珍贵...",
                autoAction: () => {
                    const result = gameEngine.player.awakeSpiritualRoot();
                    // 检查是否有突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "立即开始修炼",
                        nextStory: "immediate_cultivation",
                        effects: { power: 100 }
                    },
                    {
                        text: "先仔细研读功法",
                        nextStory: "study_technique",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "带回家慢慢研究",
                        nextStory: "take_home_study",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "check_danger": {
                text: "您谨慎地检查四周，发现洞穴深处还有一具枯骨，骨骸旁放着一个储物袋...",
                choices: [
                    {
                        text: "检查储物袋",
                        nextStory: "check_storage_bag",
                        effects: { power: 20 }
                    },
                    {
                        text: "先向枯骨行礼再检查",
                        nextStory: "respect_remains",
                        effects: { power: 30, wisdom: 1 }
                    },
                    {
                        text: "不打扰死者，只看玉简",
                        nextStory: "read_jade_only",
                        effects: { power: 40 }
                    }
                ]
            },
            
            "deep_cultivation": {
                text: "您在洞穴中修炼了三天三夜，功法已经初窥门径。突然，您感到体内灵力涌动，似乎要突破某种桎梏...",
                choices: [
                    {
                        text: "全力冲击境界瓶颈",
                        nextStory: "breakthrough_attempt",
                        effects: { power: 200 },
                        riskLevel: "high"
                    },
                    {
                        text: "稳扎稳打，慢慢积累",
                        nextStory: "steady_cultivation",
                        effects: { power: 100, age: 1 }
                    },
                    {
                        text: "出洞寻找师父指导",
                        nextStory: "seek_master",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "breakthrough_attempt": {
                text: "您拼尽全力冲击瓶颈，体内灵力如江河决堤般狂涌...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "breakthrough_success",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.35,
                        result: "breakthrough_partial",
                        effects: { power: 200, damage: 20 }
                    },
                    {
                        probability: 0.13,
                        result: "breakthrough_failure",
                        effects: { damage: 50 }
                    },
                    {
                        probability: 0.02,
                        result: "breakthrough_death",
                        effects: { death: "走火入魔" }
                    }
                ]
            },
            
            "breakthrough_success": {
                text: "恭喜！您成功突破至炼气初期！体内灵力澎湃，仿佛获得了新生。您已经正式踏上修仙之路！",
                choices: [
                    {
                        text: "继续在洞中修炼",
                        nextStory: "continue_cave_cultivation",
                        effects: { power: 100, age: 5 }
                    },
                    {
                        text: "下山寻找仙门",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    },
                    {
                        text: "回村告别亲人",
                        nextStory: "farewell_village",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "breakthrough_partial": {
                text: "您的突破只成功了一半，虽然实力有所提升，但也受了不轻的内伤。需要小心调养...",
                choices: [
                    {
                        text: "立即疗伤",
                        nextStory: "heal_injuries",
                        effects: { age: 2 }
                    },
                    {
                        text: "忍痛继续修炼",
                        nextStory: "cultivate_injured",
                        effects: { power: 50, damage: 20 },
                        riskLevel: "medium"
                    }
                ]
            },
            
            "breakthrough_failure": {
                text: "突破失败！灵力反噬让您遭受重创，差点走火入魔。幸好及时停止，否则后果不堪设想...",
                choices: [
                    {
                        text: "立即停止修炼，疗伤要紧",
                        nextStory: "emergency_healing",
                        effects: { age: 5 }
                    },
                    {
                        text: "尝试稳定体内灵力",
                        nextStory: "stabilize_power",
                        effects: { damage: 30 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "seek_sect": {
                text: "您听说附近有青云宗、烈火门、幽冥谷三大宗门招收弟子。每个宗门都有不同的修炼方向...",
                choices: [
                    {
                        text: "前往青云宗（正道，注重心性修炼）",
                        nextStory: "qingyun_sect",
                        effects: { age: 10 }
                    },
                    {
                        text: "前往烈火门（中立，注重战斗力）",
                        nextStory: "liehuo_sect",
                        effects: { age: 10 }
                    },
                    {
                        text: "前往幽冥谷（邪道，修炼速度快但危险）",
                        nextStory: "youming_valley",
                        effects: { age: 10 }
                    }
                ]
            },
            
            "qingyun_sect": {
                text: "青云宗坐落在云雾缭绕的青云山上，宗门弟子个个气质出尘。长老测试了您的灵根后，决定收您为外门弟子...",
                autoAction: () => {
                    const result = "您成为了青云宗外门弟子，获得了宗门基础功法《青云心诀》";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "刻苦修炼，争取进入内门",
                        nextStory: "sect_hard_training",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "与同门切磋，提升实战经验",
                        nextStory: "sect_sparring",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "接取宗门任务，历练实力",
                        nextStory: "sect_missions",
                        effects: { power: 250, age: 10 }
                    }
                ]
            },
            
            "sect_hard_training": {
                text: "经过十五年的刻苦修炼，您的实力突飞猛进。某日，长老召见您，说有重要任务交给您...",
                choices: [
                    {
                        text: "接受长老的任务",
                        nextStory: "elder_mission",
                        effects: { power: 100 }
                    },
                    {
                        text: "请求继续修炼",
                        nextStory: "request_more_training",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "elder_mission": {
                text: "长老派您前往魔窟清剿邪修。这是一次危险的任务，但也是证明自己的机会...",
                choices: [
                    {
                        text: "独自前往魔窟",
                        nextStory: "demon_cave_solo",
                        effects: { power: 200 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "请求同门协助",
                        nextStory: "demon_cave_team",
                        effects: { power: 150, age: 3 }
                    },
                    {
                        text: "建议推迟任务，准备更充分",
                        nextStory: "delay_mission",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "demon_cave_solo": {
                text: "您来到魔窟入口，阴森的气息扑面而来。这里曾是一座古老的地下宫殿，现在被邪修占据。您必须选择进入的方式...",
                choices: [
                    {
                        text: "正面强攻，直接杀入",
                        nextStory: "demon_cave_frontal_assault",
                        effects: { power: 50 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "潜行进入，避开守卫",
                        nextStory: "demon_cave_stealth",
                        effects: { wisdom: 1 },
                        riskLevel: "high"
                    },
                    {
                        text: "寻找其他入口",
                        nextStory: "demon_cave_alternate_entry",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "demon_cave_frontal_assault": {
                text: "您选择正面突破！刚进入魔窟就遭遇了外围的邪修守卫，一场恶战在所难免...",
                randomEvent: true,
                dynamicDifficulty: true,
                outcomes: [
                    {
                        probability: 0.6,
                        result: "outer_cave_quick_victory",
                        effects: { power: 100 }
                    },
                    {
                        probability: 0.3,
                        result: "outer_cave_hard_fight",
                        effects: { power: 150, damage: 20 }
                    },
                    {
                        probability: 0.09,
                        result: "outer_cave_retreat",
                        effects: { damage: 30 }
                    },
                    {
                        probability: 0.01,
                        result: "outer_cave_death",
                        effects: { death: "被邪修围攻致死" }
                    }
                ]
            },
            
            "demon_cave_stealth": {
                text: "您小心翼翼地潜入魔窟，利用阴影掩护前进。突然，您听到前方传来诡异的低语声...",
                choices: [
                    {
                        text: "继续潜行，绕过危险",
                        nextStory: "stealth_bypass",
                        effects: { wisdom: 1 }
                    },
                    {
                        text: "暗中观察，了解情况",
                        nextStory: "stealth_observe",
                        effects: { age: 1 }
                    },
                    {
                        text: "主动出击，趁其不备",
                        nextStory: "stealth_ambush",
                        effects: { power: 80 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "demon_cave_alternate_entry": {
                text: "您在魔窟周围仔细搜索，发现了一个隐藏的通风口。这里似乎直通魔窟深处...",
                choices: [
                    {
                        text: "从通风口进入",
                        nextStory: "ventilation_entry",
                        effects: { power: 30 }
                    },
                    {
                        text: "继续寻找更安全的入口",
                        nextStory: "seek_safer_entry",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "outer_cave_quick_victory": {
                text: "您快速解决了外围守卫，没有惊动更深处的邪修。现在您可以选择如何继续深入...",
                choices: [
                    {
                        text: "直接深入中层魔窟",
                        nextStory: "middle_cave_direct",
                        effects: { power: 100 }
                    },
                    {
                        text: "先搜索外层，寻找有用信息",
                        nextStory: "outer_cave_search",
                        effects: { age: 1 }
                    },
                    {
                        text: "救援被囚禁的修士",
                        nextStory: "rescue_prisoners",
                        effects: { wisdom: 1 }
                    }
                ]
            },
            
            "outer_cave_hard_fight": {
                text: "经过一番苦战，您击败了守卫，但也受了不轻的伤。而且战斗的声音可能已经惊动了深处的邪修...",
                choices: [
                    {
                        text: "不顾伤势，趁敌人未到赶紧深入",
                        nextStory: "wounded_advance",
                        effects: { power: 80 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "先疗伤再说",
                        nextStory: "heal_in_cave",
                        effects: { age: 2 }
                    },
                    {
                        text: "立即撤退",
                        nextStory: "tactical_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "middle_cave_direct": {
                text: "您进入魔窟中层，这里的邪恶气息更加浓重。您遭遇了更强大的血修，他们正在进行某种邪恶仪式...",
                choices: [
                    {
                        text: "立即阻止仪式",
                        nextStory: "stop_ritual",
                        effects: { power: 200 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "暗中破坏仪式法阵",
                        nextStory: "sabotage_ritual",
                        effects: { wisdom: 1 },
                        riskLevel: "high"
                    },
                    {
                        text: "先观察仪式内容",
                        nextStory: "observe_ritual",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "stop_ritual": {
                text: "您冲入仪式现场，与多名血修激战！仪式被打断，但您也陷入了包围...",
                randomEvent: true,
                dynamicDifficulty: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "ritual_heroic_victory",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.35,
                        result: "ritual_hard_victory",
                        effects: { power: 300, damage: 30 }
                    },
                    {
                        probability: 0.2,
                        result: "ritual_partial_success",
                        effects: { power: 150, damage: 40 }
                    },
                    {
                        probability: 0.05,
                        result: "ritual_death",
                        effects: { death: "被血修炼制成血傀" }
                    }
                ]
            },
            
            "ritual_heroic_victory": {
                text: "您以一敌多，全歼了进行仪式的血修！从他们身上搜到了珍贵的血煞丹和魔窟地图。您发现深层还有更大的威胁...",
                choices: [
                    {
                        text: "立即前往深层魔窟",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200 }
                    },
                    {
                        text: "先消化血煞丹提升实力",
                        nextStory: "consume_blood_pill",
                        effects: { power: 300 },
                        riskLevel: "medium"
                    },
                    {
                        text: "继续清理中层的其他邪修",
                        nextStory: "clear_middle_cave",
                        effects: { power: 150, age: 3 }
                    }
                ]
            },
            
            "consume_blood_pill": {
                text: "您服下血煞丹，强大的药力在体内涌动。这是用无数生命炼制的邪丹，蕴含巨大力量但也极其危险...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "blood_pill_success",
                        effects: { power: 800 }
                    },
                    {
                        probability: 0.4,
                        result: "blood_pill_partial",
                        effects: { power: 400, damage: 30 }
                    },
                    {
                        probability: 0.2,
                        result: "blood_pill_corruption",
                        effects: { death: "被邪丹腐蚀心智而死" }
                    }
                ]
            },
            
            "deep_cave_entry": {
                text: "您进入魔窟最深层，这里仿佛是地狱的入口。空气中弥漫着死亡的气息，您感受到了前所未有的邪恶力量...",
                choices: [
                    {
                        text: "直接挑战邪修头领",
                        nextStory: "challenge_demon_lord",
                        effects: { power: 300 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "先探索魔窟宝库",
                        nextStory: "demon_treasury",
                        effects: { age: 2 },
                        riskLevel: "high"
                    },
                    {
                        text: "寻找邪修头领的弱点",
                        nextStory: "find_weakness",
                        effects: { wisdom: 2, age: 3 }
                    }
                ]
            },
            
            "challenge_demon_lord": {
                text: "您闯入邪修头领的巢穴！这是一个金丹期的魔修，身边还有远古魔物护卫。这将是您面临的最危险战斗！",
                randomEvent: true,
                dynamicDifficulty: true,
                outcomes: [
                    {
                        probability: 0.2,
                        result: "demon_lord_perfect_victory",
                        effects: { power: 2000 }
                    },
                    {
                        probability: 0.35,
                        result: "demon_lord_victory",
                        effects: { power: 1500, damage: 40 }
                    },
                    {
                        probability: 0.3,
                        result: "demon_lord_pyrrhic_victory",
                        effects: { power: 800, damage: 60 }
                    },
                    {
                        probability: 0.1,
                        result: "demon_lord_escape",
                        effects: { power: 200, damage: 50 }
                    },
                    {
                        probability: 0.05,
                        result: "demon_lord_death",
                        effects: { death: "被魔物撕碎吞噬" }
                    }
                ]
            },
            
            "demon_lord_perfect_victory": {
                text: "奇迹般地，您完美击败了邪修头领和魔物！不仅获得了巨大的修为提升，还在魔窟深处发现了传说中的魔王遗宝！",
                choices: [
                    {
                        text: "获取魔王遗宝",
                        nextStory: "obtain_demon_treasure",
                        effects: { power: 1000 }
                    },
                    {
                        text: "彻底摧毁魔窟",
                        nextStory: "destroy_demon_cave",
                        effects: { power: 500 }
                    }
                ]
            },
            
            "demon_treasury": {
                text: "您进入魔窟宝库，这里堆满了邪修掠夺的财宝和法器。但宝库被强大的禁制守护...",
                choices: [
                    {
                        text: "强行破解禁制",
                        nextStory: "force_break_seal",
                        effects: { power: 100 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "寻找禁制的破解方法",
                        nextStory: "find_seal_method",
                        effects: { wisdom: 2, age: 2 }
                    },
                    {
                        text: "放弃宝库，直接对付头领",
                        nextStory: "abandon_treasury",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "force_break_seal": {
                text: "您强行攻击禁制，触发了宝库的防御机制！无数毒针和爆炸法阵同时激活...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.1,
                        result: "seal_break_success",
                        effects: { power: 600 }
                    },
                    {
                        probability: 0.3,
                        result: "seal_break_injured",
                        effects: { power: 300, damage: 60 }
                    },
                    {
                        probability: 0.4,
                        result: "seal_break_failure",
                        effects: { damage: 80 }
                    },
                    {
                        probability: 0.2,
                        result: "seal_break_death",
                        effects: { death: "中了魔窟毒瘴而死" }
                    }
                ]
            },
            
            "demon_cave_victory": {
                text: "您成功剿灭了邪修，并在魔窟深处发现了珍贵的天材地宝。宗门对您刮目相看，决定提升您为内门弟子！",
                choices: [
                    {
                        text: "专心修炼宗门高级功法",
                        nextStory: "inner_disciple_training",
                        effects: { power: 1000, age: 20 }
                    },
                    {
                        text: "请求外出历练",
                        nextStory: "request_adventure",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "inner_disciple_training": {
                text: "作为内门弟子，您获得了更高级的功法和资源。经过二十年的修炼，您已达到筑基期，开始考虑突破金丹的可能...",
                choices: [
                    {
                        text: "尝试结丹",
                        nextStory: "attempt_golden_core",
                        effects: { power: 2000 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "继续积累底蕴",
                        nextStory: "accumulate_foundation",
                        effects: { power: 800, age: 10 }
                    },
                    {
                        text: "寻找结丹机缘",
                        nextStory: "seek_core_opportunity",
                        effects: { age: 15 }
                    }
                ]
            },
            
            "attempt_golden_core": {
                text: "您开始冲击金丹境界，这是修仙路上的重要关口。成功则寿元大增，失败则可能前功尽弃...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "golden_core_success",
                        effects: { power: 5000 }
                    },
                    {
                        probability: 0.35,
                        result: "golden_core_partial",
                        effects: { power: 2000, damage: 20 }
                    },
                    {
                        probability: 0.13,
                        result: "golden_core_failure",
                        effects: { damage: 40 }
                    },
                    {
                        probability: 0.02,
                        result: "golden_core_death",
                        effects: { death: "渡劫失败" }
                    }
                ]
            },
            
            "golden_core_success": {
                text: "您成功结丹！金丹在丹田中缓缓旋转，散发着璀璨的光芒。您的寿元增至500年，实力大幅提升！",
                choices: [
                    {
                        text: "闭关稳固境界",
                        nextStory: "consolidate_golden_core",
                        effects: { power: 1000, age: 10 }
                    },
                    {
                        text: "出关接受众人祝贺",
                        nextStory: "golden_core_celebration",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "consolidate_golden_core": {
                text: "经过十年闭关，您的金丹期境界彻底稳固。宗主亲自召见，准备传授您更高深的功法...",
                choices: [
                    {
                        text: "学习宗门最高功法",
                        nextStory: "learn_supreme_technique",
                        effects: { power: 3000, age: 20 }
                    },
                    {
                        text: "请求下山历练",
                        nextStory: "mountain_training",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "learn_supreme_technique": {
                text: "您掌握了宗门最高功法《九天玄诀》，修炼速度大幅提升。某日，天空异象频现，似乎有大事要发生...",
                choices: [
                    {
                        text: "调查天象异常",
                        nextStory: "investigate_phenomena",
                        effects: { age: 2 }
                    },
                    {
                        text: "专心修炼，不问世事",
                        nextStory: "ignore_phenomena",
                        effects: { power: 2000, age: 15 }
                    }
                ]
            },
            
            "investigate_phenomena": {
                text: "您发现天象异常是因为远古遗迹即将开启。这是千年一遇的机缘，但也伴随着巨大的危险...",
                choices: [
                    {
                        text: "独自前往遗迹",
                        nextStory: "ancient_ruins_solo",
                        effects: { power: 500 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "与宗门同道一起前往",
                        nextStory: "ancient_ruins_team",
                        effects: { power: 300, age: 3 }
                    },
                    {
                        text: "放弃这次机缘",
                        nextStory: "skip_ruins",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "ancient_ruins_solo": {
                text: "您独自进入远古遗迹，面对各种危险和机遇...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "ruins_great_fortune",
                        effects: { power: 10000 }
                    },
                    {
                        probability: 0.4,
                        result: "ruins_moderate_gain",
                        effects: { power: 5000, damage: 20 }
                    },
                    {
                        probability: 0.2,
                        result: "ruins_narrow_escape",
                        effects: { power: 1000, damage: 60 }
                    },
                    {
                        probability: 0.1,
                        result: "ruins_death",
                        effects: { death: "被杀" }
                    }
                ]
            },
            
            "ruins_great_fortune": {
                text: "您在遗迹深处发现了传说中的仙器和仙丹！实力暴涨，已经接近元婴期的门槛...",
                choices: [
                    {
                        text: "立即尝试突破元婴",
                        nextStory: "attempt_nascent_soul",
                        effects: { power: 5000 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "回宗慢慢消化收获",
                        nextStory: "digest_gains",
                        effects: { power: 2000, age: 10 }
                    }
                ]
            },
            
            "attempt_nascent_soul": {
                text: "您开始冲击元婴境界，这是修仙者的分水岭。成功则脱胎换骨，失败则可能万劫不复...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.35,
                        result: "nascent_soul_success",
                        effects: { power: 15000 }
                    },
                    {
                        probability: 0.45,
                        result: "nascent_soul_partial",
                        effects: { power: 8000, damage: 30 }
                    },
                    {
                        probability: 0.18,
                        result: "nascent_soul_failure",
                        effects: { damage: 60 }
                    },
                    {
                        probability: 0.02,
                        result: "nascent_soul_death",
                        effects: { death: "心魔入侵" }
                    }
                ]
            },
            
            "nascent_soul_success": {
                text: "恭喜！您成功突破元婴期！元婴在体内孕育而生，您的寿元增至1000年，已经是修仙界的强者！",
                choices: [
                    {
                        text: "继续修炼，冲击更高境界",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 5000, age: 50 }
                    },
                    {
                        text: "建立自己的势力",
                        nextStory: "establish_sect",
                        effects: { age: 20 }
                    },
                    {
                        text: "寻找飞升机缘",
                        nextStory: "seek_ascension",
                        effects: { age: 100 }
                    }
                ]
            },
            
            "pursue_higher_realm": {
                text: "您继续苦修，经过五十年的努力，已经达到元婴后期。某日，天劫降临，这是化神的征兆...",
                choices: [
                    {
                        text: "迎接天劫考验",
                        nextStory: "face_heavenly_tribulation",
                        effects: { power: 10000 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "推迟渡劫，继续积累",
                        nextStory: "delay_tribulation",
                        effects: { power: 3000, age: 20 }
                    }
                ]
            },
            
            "face_heavenly_tribulation": {
                text: "天劫如期而至，九重雷劫考验着您的道心和实力...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.2,
                        result: "tribulation_perfect",
                        effects: { power: 30000 }
                    },
                    {
                        probability: 0.3,
                        result: "tribulation_success",
                        effects: { power: 20000, damage: 15 }
                    },
                    {
                        probability: 0.35,
                        result: "tribulation_partial",
                        effects: { power: 10000, damage: 40 }
                    },
                    {
                        probability: 0.15,
                        result: "tribulation_death",
                        effects: { death: "渡劫失败" }
                    }
                ]
            },
            
            "tribulation_perfect": {
                text: "您完美渡过天劫，不仅成功突破化神期，还引来了仙界的关注。一道仙光降下，您获得了飞升的机会！",
                choices: [
                    {
                        text: "立即飞升仙界",
                        nextStory: "ascend_to_immortal_realm",
                        effects: {}
                    },
                    {
                        text: "继续留在人间修炼",
                        nextStory: "remain_mortal_realm",
                        effects: { age: 100 }
                    }
                ]
            },
            
            "ascend_to_immortal_realm": {
                text: "恭喜！您成功飞升仙界，成为了真正的仙人！您的修仙之路圆满结束，从一个山村少年成长为超脱凡俗的仙人，这是最完美的结局！",
                isEnding: true,
                endingType: "perfect"
            },
            
            "remain_mortal_realm": {
                text: "您选择留在人间，成为了人间最强的修士。虽然没有飞升，但您守护着这片大陆，被世人尊为'护界仙君'。这也是一个很好的结局。",
                isEnding: true,
                endingType: "good"
            },
            
            // 其他结局分支
            "give_up_chance": {
                text: "您放弃了修仙的机缘，继续过着平凡的生活。虽然没有获得长生，但也算是平安度过了一生。",
                choices: [
                    {
                        text: "在村里安享晚年",
                        nextStory: "peaceful_life",
                        effects: { age: 60 }
                    }
                ]
            },
            
            "peaceful_life": {
                text: "您在村里度过了平静的一生，娶妻生子，传承后代。在76岁时安详离世，这是一个平凡但温馨的结局。",
                isEnding: true,
                endingType: "normal"
            },
            
            // 添加缺失的故事节点
            "cultivate_injured": {
                text: "您忍痛继续修炼，但伤势加重了您的负担。体内灵力运转不畅，修炼效果大打折扣...",
                choices: [
                    {
                        text: "停止修炼，专心疗伤",
                        nextStory: "emergency_healing",
                        effects: { age: 3 }
                    },
                    {
                        text: "寻找治疗伤势的丹药",
                        nextStory: "seek_healing_pills",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "heal_injuries": {
                text: "您花费两年时间疗养伤势，虽然耽误了修炼，但身体完全康复。有时候稳扎稳打也是明智之举...",
                choices: [
                    {
                        text: "重新开始修炼",
                        nextStory: "resume_cultivation",
                        effects: { power: 80, age: 1 }
                    },
                    {
                        text: "下山寻找更好的修炼环境",
                        nextStory: "seek_sect",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "emergency_healing": {
                text: "您及时停止修炼，全力疗伤。虽然花费了五年时间，但总算保住了性命，并从失败中汲取了经验...",
                choices: [
                    {
                        text: "重新尝试突破",
                        nextStory: "careful_breakthrough",
                        effects: { power: 150, age: 2 }
                    },
                    {
                        text: "放弃突破，稳固当前境界",
                        nextStory: "consolidate_current",
                        effects: { power: 100, age: 3 }
                    }
                ]
            },
            
            "stabilize_power": {
                text: "您拼尽全力稳定体内狂乱的灵力，但过程极其危险...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "stabilize_success",
                        effects: { power: 100 }
                    },
                    {
                        probability: 0.4,
                        result: "stabilize_partial",
                        effects: { power: 50, damage: 20 }
                    },
                    {
                        probability: 0.2,
                        result: "stabilize_failure",
                        effects: { death: "身死道消" }
                    }
                ]
            },
            
            "stabilize_success": {
                text: "您成功稳定了体内灵力，虽然受了些内伤，但避免了更严重的后果...",
                choices: [
                    {
                        text: "继续谨慎修炼",
                        nextStory: "careful_cultivation",
                        effects: { power: 100, age: 5 }
                    },
                    {
                        text: "离开洞穴，寻求指导",
                        nextStory: "seek_guidance",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "stabilize_partial": {
                text: "您勉强稳定了灵力，但伤势不轻。需要更加小心地处理...",
                choices: [
                    {
                        text: "立即疗伤",
                        nextStory: "heal_injuries",
                        effects: { age: 1 }
                    },
                    {
                        text: "冒险继续修炼",
                        nextStory: "risky_cultivation",
                        effects: { power: 50 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "prepare_cultivation": {
                text: "您回到村里准备修炼用品，购买了一些基础的丹药和器具。村民们都很好奇您的变化...",
                choices: [
                    {
                        text: "向村民隐瞒修仙之事",
                        nextStory: "hide_cultivation",
                        effects: { age: 1 }
                    },
                    {
                        text: "告诉村民修仙的事情",
                        nextStory: "reveal_cultivation",
                        effects: { age: 1 }
                    },
                    {
                        text: "立即返回洞穴修炼",
                        nextStory: "return_cave_prepared",
                        effects: { power: 150, age: 2 }
                    }
                ]
            },
            
            "break_array": {
                text: "您小心翼翼地破解了洞穴的守护阵法，虽然花费了些时间，但安全进入了洞穴深处...",
                choices: [
                    {
                        text: "检查阵法的构造原理",
                        nextStory: "study_array",
                        effects: { wisdom: 2, age: 1 }
                    },
                    {
                        text: "直接寻找洞穴中的宝物",
                        nextStory: "seek_treasure",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "find_entrance": {
                text: "您绕着洞穴寻找其他入口，最终在山壁后面发现了一个隐秘的通道...",
                choices: [
                    {
                        text: "从隐秘通道进入",
                        nextStory: "secret_entrance",
                        effects: { power: 40 }
                    },
                    {
                        text: "还是从正门进入",
                        nextStory: "main_entrance",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "secret_entrance": {
                text: "您从隐秘通道潜入洞穴，这条通道似乎是天然形成的，墙壁上长满了发光的苔藓。通过这条路径，您成功避开了正门的危险，直接进入了洞穴深处...",
                choices: [
                    {
                        text: "仔细观察发光苔藓",
                        nextStory: "study_glowing_moss",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "继续深入洞穴核心",
                        nextStory: "cave_core_entry",
                        effects: { power: 80 }
                    },
                    {
                        text: "谨慎探索周围",
                        nextStory: "cautious_exploration",
                        effects: { wisdom: 1, power: 20, age: 1 }
                    }
                ]
            },
            
            "main_entrance": {
                text: "您决定从正门进入洞穴，虽然看起来更加直接，但也可能面临更多的未知风险...",
                choices: [
                    {
                        text: "勇敢地直接进入",
                        nextStory: "cave_explore",
                        effects: { power: 50, courage: 1 }
                    },
                    {
                        text: "先在门口观察一番",
                        nextStory: "cave_observe",
                        effects: { wisdom: 1 }
                    }
                ]
            },
            
            "study_glowing_moss": {
                text: "您仔细观察这些发光的苔藓，发现它们似乎蕴含着微弱的灵力。这些苔藓可能对修炼有所帮助...",
                choices: [
                    {
                        text: "采集一些苔藓",
                        nextStory: "collect_moss",
                        effects: { power: 60, age: 1 }
                    },
                    {
                        text: "在此处修炼片刻",
                        nextStory: "moss_cultivation",
                        effects: { power: 100, age: 2 }
                    },
                    {
                        text: "继续前进，不要耽搁",
                        nextStory: "cave_core_entry",
                        effects: { power: 40 }
                    }
                ]
            },
            
            "cave_core_entry": {
                text: "您进入了洞穴的核心区域，这里的灵力浓度明显更高。在前方，您看到了那块散发灵光的玉简...",
                choices: [
                    {
                        text: "立即上前查看玉简",
                        nextStory: "read_jade_slip",
                        effects: { power: 50 }
                    },
                    {
                        text: "先检查周围是否安全",
                        nextStory: "check_danger",
                        effects: { wisdom: 1 }
                    }
                ]
            },
            
            "cautious_exploration": {
                text: "您谨慎地探索着隐秘通道的每一个角落，在一处岩壁上发现了古老的刻痕，似乎记录着某种信息...",
                choices: [
                    {
                        text: "仔细研读岩壁刻痕",
                        nextStory: "study_ancient_markings",
                        effects: { wisdom: 2, age: 2 }
                    },
                    {
                        text: "先标记位置，稍后再研究",
                        nextStory: "mark_location",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "忽略刻痕，直接前往核心",
                        nextStory: "cave_core_entry",
                        effects: { power: 30 }
                    }
                ]
            },
            
            "collect_moss": {
                text: "您小心地采集了一些发光苔藓，它们在您手中依然散发着微弱的光芒。这些苔藓或许可以制作成辅助修炼的药剂...",
                choices: [
                    {
                        text: "立即服用苔藓",
                        nextStory: "consume_moss",
                        effects: { power: 80 },
                        riskLevel: "medium"
                    },
                    {
                        text: "保存起来以备后用",
                        nextStory: "save_moss",
                        effects: { age: 1 }
                    },
                    {
                        text: "继续探索洞穴",
                        nextStory: "cave_core_entry",
                        effects: { power: 40 }
                    }
                ]
            },
            
            "moss_cultivation": {
                text: "您在苔藓丛中静坐修炼，微弱的灵力缓缓流入体内。虽然效果不如直接的功法修炼，但也让您感到了明显的提升...",
                choices: [
                    {
                        text: "继续深度修炼",
                        nextStory: "deep_moss_cultivation",
                        effects: { power: 150, age: 5 }
                    },
                    {
                        text: "适可而止，继续探索",
                        nextStory: "cave_core_entry",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "study_ancient_markings": {
                text: "经过仔细研读，您发现这些刻痕记录的是一套古老的修炼心法要诀。虽然不完整，但对您的修炼颇有启发...",
                autoAction: () => {
                    const result = "您领悟了古代修炼心法的部分精髓！";
                    // 应用增强效果并检查突破
                    gameEngine.applyEffects({ power: 100 }, true);
                    return result;
                },
                choices: [
                    {
                        text: "尝试按照心法修炼",
                        nextStory: "ancient_method_cultivation",
                        effects: { power: 200, wisdom: 1, age: 3 }
                    },
                    {
                        text: "记下心法，继续探索",
                        nextStory: "memorize_and_continue",
                        effects: { wisdom: 2, power: 50, age: 1 }
                    }
                ]
            },
            
            "mark_location": {
                text: "您明智地标记了刻痕的位置，以便日后再来深入研究。有时候谨慎一些能避免错失重要信息...",
                choices: [
                    {
                        text: "继续前往洞穴核心",
                        nextStory: "cave_core_entry",
                        effects: { power: 40 }
                    },
                    {
                        text: "在附近再仔细搜索",
                        nextStory: "thorough_search",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "consume_moss": {
                text: "您决定冒险直接服用发光苔藓...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "moss_beneficial",
                        effects: { power: 120 }
                    },
                    {
                        probability: 0.4,
                        result: "moss_mild_effect",
                        effects: { power: 60, damage: 10 }
                    },
                    {
                        probability: 0.2,
                        result: "moss_adverse_reaction",
                        effects: { damage: 30 }
                    }
                ]
            },
            
            "save_moss": {
                text: "您谨慎地将苔藓保存在身上，这个明智的决定让您在后续的探索中有了额外的保障...",
                choices: [
                    {
                        text: "继续探索洞穴",
                        nextStory: "cave_core_entry",
                        effects: { power: 40 }
                    }
                ]
            },
            
            "deep_moss_cultivation": {
                text: "长时间的苔藓修炼让您对自然灵力有了更深的理解，修炼境界有了明显提升，但也消耗了不少时间...",
                choices: [
                    {
                        text: "前往洞穴核心寻找更多机缘",
                        nextStory: "cave_core_entry",
                        effects: { power: 100 }
                    },
                    {
                        text: "离开洞穴，寻找宗门",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "ancient_method_cultivation": {
                text: "按照古代心法修炼，您的实力获得了显著提升，但古法博大精深，仍需更多时间领悟...",
                choices: [
                    {
                        text: "继续深入洞穴寻找完整心法",
                        nextStory: "seek_complete_method",
                        effects: { power: 100, age: 2 }
                    },
                    {
                        text: "满足于当前收获",
                        nextStory: "cave_core_entry",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "memorize_and_continue": {
                text: "您将心法要诀深深印在脑海中，这些知识将在未来的修炼中发挥重要作用...",
                choices: [
                    {
                        text: "前往洞穴核心",
                        nextStory: "cave_core_entry",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "thorough_search": {
                text: "经过仔细搜索，您在附近发现了一些零散的灵石和一个小型的储物袋...",
                choices: [
                    {
                        text: "收集所有发现的物品",
                        nextStory: "collect_findings",
                        effects: { power: 80, age: 1 }
                    },
                    {
                        text: "只取灵石，继续探索",
                        nextStory: "take_spirit_stones",
                        effects: { power: 40 }
                    }
                ]
            },
            
            // 苔藓效果结果节点
            "moss_beneficial": {
                text: "苔藓的效果超出了您的预期！体内灵力大增，修炼天赋也得到了提升...",
                choices: [
                    {
                        text: "继续探索，寻找更多机缘",
                        nextStory: "cave_core_entry",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "moss_mild_effect": {
                text: "苔藓有一定效果，但也带来了轻微的副作用。您感到有些头晕，但整体实力有所提升...",
                choices: [
                    {
                        text: "休息片刻后继续",
                        nextStory: "rest_and_continue",
                        effects: { age: 1 }
                    },
                    {
                        text: "忍受不适，继续探索",
                        nextStory: "cave_core_entry",
                        effects: { power: 30 }
                    }
                ]
            },
            
            "moss_adverse_reaction": {
                text: "苔藓对您产生了不良反应！体内出现了排斥现象，您感到非常不适...",
                choices: [
                    {
                        text: "立即停止探索，专心调理",
                        nextStory: "emergency_recovery",
                        effects: { age: 3 }
                    },
                    {
                        text: "强忍不适，继续前进",
                        nextStory: "cave_core_entry",
                        effects: { damage: 10 }
                    }
                ]
            },
            
            // 简化的后续节点
            "seek_complete_method": {
                text: "您在洞穴深处寻找完整的古代心法，最终找到了更多残篇...",
                choices: [
                    {
                        text: "拼凑完整心法",
                        nextStory: "complete_ancient_method",
                        effects: { power: 300, wisdom: 3, age: 10 }
                    }
                ]
            },
            
            "collect_findings": {
                text: "您收集了所有发现的物品，这些意外收获为您的修炼之路提供了额外的资源...",
                choices: [
                    {
                        text: "继续探索洞穴核心",
                        nextStory: "cave_core_entry",
                        effects: { power: 40 }
                    }
                ]
            },
            
            "take_spirit_stones": {
                text: "您只取了灵石，这些纯净的灵力结晶对修炼很有帮助...",
                choices: [
                    {
                        text: "前往洞穴核心",
                        nextStory: "cave_core_entry",
                        effects: { power: 40 }
                    }
                ]
            },
            
            "village_elder_help": {
                text: "村长听说您的遭遇后，神色凝重地说：'我年轻时也曾遇到过类似的事情，但没有您这样的勇气。既然天赐机缘，我陪您去看看。'",
                choices: [
                    {
                        text: "与村长一同前往",
                        nextStory: "elder_guidance",
                        effects: { age: 1, wisdom: 1 }
                    },
                    {
                        text: "请村长在外等候，自己进入",
                        nextStory: "elder_wait_outside",
                        effects: { power: 30 }
                    }
                ]
            },
            
            "return_alone": {
                text: "您独自再次来到洞穴前，这次心境更加坚定。洞穴中的灵光似乎比之前更加明亮...",
                choices: [
                    {
                        text: "毫不犹豫地进入洞穴",
                        nextStory: "determined_entry",
                        effects: { power: 70, courage: 1 }
                    },
                    {
                        text: "先在洞口做些准备",
                        nextStory: "prepare_entry",
                        effects: { wisdom: 1 }
                    }
                ]
            },
            
            "check_storage_bag": {
                text: "储物袋中有一些灵石、丹药和一本修炼心得。看来这位前辈生前也是一位修炼者...",
                choices: [
                    {
                        text: "服用丹药增强实力",
                        nextStory: "take_pills",
                        effects: { power: 100 }
                    },
                    {
                        text: "研读修炼心得",
                        nextStory: "study_notes",
                        effects: { wisdom: 2, power: 50 }
                    },
                    {
                        text: "保存起来以后再用",
                        nextStory: "save_items",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "respect_remains": {
                text: "您恭敬地向前辈遗骸行礼，表达敬意。突然，一道微光从骨骸中飞出，融入您的体内...",
                autoAction: () => {
                    const result = "前辈英灵赐福，您的悟性大增！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "感谢前辈，继续探索",
                        nextStory: "blessed_exploration",
                        effects: { power: 80, wisdom: 1 }
                    },
                    {
                        text: "为前辈安葬",
                        nextStory: "bury_remains",
                        effects: { wisdom: 2, age: 1 }
                    }
                ]
            },
            
            "read_jade_only": {
                text: "您选择只查看玉简，不打扰逝者安息。这份敬畏之心让您在修炼时更加专注...",
                choices: [
                    {
                        text: "专心研读功法",
                        nextStory: "focused_study",
                        effects: { power: 120, wisdom: 1 }
                    },
                    {
                        text: "离开洞穴，寻找其他机缘",
                        nextStory: "seek_other_opportunities",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "steady_cultivation": {
                text: "您选择稳扎稳打，一年时间里稳步提升实力，虽然进展缓慢但根基扎实...",
                choices: [
                    {
                        text: "继续稳步修炼",
                        nextStory: "solid_foundation",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "寻找加速修炼的方法",
                        nextStory: "seek_acceleration",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "seek_master": {
                text: "您出洞寻找能够指导修炼的师父，经过打听，得知附近山中隐居着一位老修士...",
                choices: [
                    {
                        text: "前往拜访老修士",
                        nextStory: "visit_hermit",
                        effects: { age: 3 }
                    },
                    {
                        text: "继续寻找其他师父",
                        nextStory: "seek_other_master",
                        effects: { age: 5 }
                    },
                    {
                        text: "放弃寻师，自行摸索",
                        nextStory: "self_study",
                        effects: { age: 1 }
                    }
                ]
            },
            
            // 添加更多结局分支
            "seek_healing_pills": {
                text: "您花费时间寻找治疗伤势的丹药，虽然找到了一些，但效果有限...",
                choices: [
                    {
                        text: "服用丹药继续修炼",
                        nextStory: "medicated_cultivation",
                        effects: { power: 100, age: 2 }
                    },
                    {
                        text: "放弃修炼，专心疗伤",
                        nextStory: "focus_healing",
                        effects: { age: 4 }
                    }
                ]
            },
            
            "resume_cultivation": {
                text: "身体康复后，您重新开始修炼，这次更加谨慎小心...",
                choices: [
                    {
                        text: "尝试突破下一境界",
                        nextStory: "cautious_breakthrough",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "离开洞穴，加入宗门",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "cautious_breakthrough": {
                text: "这次您格外小心，终于成功突破到炼气中期！",
                choices: [
                    {
                        text: "继续在洞中修炼",
                        nextStory: "continue_cave_cultivation",
                        effects: { power: 200, age: 10 }
                    },
                    {
                        text: "出洞寻找更大的机缘",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            // 添加剩余缺失的故事节点
            "continue_cave_cultivation": {
                text: "您在洞中继续修炼多年，实力稳步提升。但长期的独修让您开始思考是否应该寻找更广阔的修炼之路...",
                choices: [
                    {
                        text: "离开洞穴，加入宗门",
                        nextStory: "seek_sect",
                        effects: { age: 5 }
                    },
                    {
                        text: "继续独自修炼",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 300, age: 20 }
                    }
                ]
            },
            
            "farewell_village": {
                text: "您回到村里告别亲人，村民们都为您的变化感到惊讶。告别了熟悉的故乡，您踏上了寻仙问道的旅程...",
                choices: [
                    {
                        text: "前往青云宗",
                        nextStory: "qingyun_sect",
                        effects: { age: 10 }
                    },
                    {
                        text: "四处游历，寻找机缘",
                        nextStory: "wandering_cultivator",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "liehuo_sect": {
                text: "烈火门以修炼火系功法著称，门人个个实战能力极强。经过测试，您被收为外门弟子...",
                autoAction: () => {
                    const result = "您获得了烈火门基础功法《烈焰心诀》";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "专注修炼火系功法",
                        nextStory: "fire_cultivation",
                        effects: { power: 400, age: 15 }
                    },
                    {
                        text: "参与门派比武",
                        nextStory: "sect_tournament",
                        effects: { power: 300, age: 10 }
                    }
                ]
            },
            
            "youming_valley": {
                text: "幽冥谷位于阴森的山谷中，这里的修炼方法虽然危险，但进展极快。谷主看中了您的潜质...",
                autoAction: () => {
                    const result = "您获得了幽冥谷秘传功法《幽冥鬼诀》";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "修炼邪道功法",
                        nextStory: "evil_cultivation",
                        effects: { power: 600, age: 12 },
                        riskLevel: "high"
                    },
                    {
                        text: "保持本心，谨慎修炼",
                        nextStory: "cautious_evil_path",
                        effects: { power: 300, age: 15 }
                    }
                ]
            },
            
            "sect_sparring": {
                text: "通过与同门的切磋，您的实战经验大增，也结识了不少志同道合的朋友...",
                choices: [
                    {
                        text: "继续提升实战能力",
                        nextStory: "combat_training",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "专心修炼内功",
                        nextStory: "internal_cultivation",
                        effects: { power: 300, age: 8 }
                    }
                ]
            },
            
            "sect_missions": {
                text: "您接取了各种宗门任务，在历练中不断成长。这些经历让您对修仙世界有了更深的了解...",
                choices: [
                    {
                        text: "接取更危险的任务",
                        nextStory: "dangerous_mission",
                        effects: { power: 400, age: 8 },
                        riskLevel: "high"
                    },
                    {
                        text: "稳步完成常规任务",
                        nextStory: "routine_missions",
                        effects: { power: 300, age: 12 }
                    }
                ]
            },
            
            "request_more_training": {
                text: "长老同意了您的请求，为您安排了更高级的修炼功法和资源...",
                choices: [
                    {
                        text: "刻苦修炼新功法",
                        nextStory: "advanced_training",
                        effects: { power: 500, age: 10 }
                    },
                    {
                        text: "请求接取任务历练",
                        nextStory: "elder_mission",
                        effects: { power: 100, age: 2 }
                    }
                ]
            },
            
            "demon_cave_team": {
                text: "在同门的协助下，您们成功清剿了邪修，虽然收获被分享，但风险大大降低...",
                choices: [
                    {
                        text: "继续团队任务",
                        nextStory: "team_missions",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "申请独立任务",
                        nextStory: "solo_missions",
                        effects: { power: 150, age: 3 }
                    }
                ]
            },
            
            "demon_cave_heavy_victory": {
                text: "您虽然获胜，但付出了沉重的代价。伤势虽重，但战斗经验大增...",
                choices: [
                    {
                        text: "专心疗伤",
                        nextStory: "recovery_period",
                        effects: { age: 8 }
                    },
                    {
                        text: "边疗伤边修炼",
                        nextStory: "healing_cultivation",
                        effects: { power: 200, age: 12 }
                    }
                ]
            },
            
            "demon_cave_escape": {
                text: "面对强敌，您明智地选择了撤退。虽然任务失败，但保住了性命...",
                choices: [
                    {
                        text: "向宗门请罪",
                        nextStory: "confess_failure",
                        effects: { age: 3 }
                    },
                    {
                        text: "努力修炼，准备再次挑战",
                        nextStory: "prepare_revenge",
                        effects: { power: 300, age: 15 }
                    }
                ]
            },
            
            "request_adventure": {
                text: "宗门批准了您的外出历练申请。广阔的修仙世界等待着您去探索...",
                choices: [
                    {
                        text: "前往古战场寻宝",
                        nextStory: "ancient_battlefield",
                        effects: { age: 5 },
                        riskLevel: "high"
                    },
                    {
                        text: "游历各地，增长见识",
                        nextStory: "world_travel",
                        effects: { power: 200, age: 10 }
                    }
                ]
            },
            
            // 结局相关节点
            "solo_cultivation_path": {
                text: "您选择了独修之路，经过数十年的努力，虽然孤独但也获得了常人难以企及的境界...",
                isEnding: true,
                endingType: "good"
            },
            
            "wandering_cultivator": {
                text: "您成为了一名散修，虽然路途艰辛，但自由自在的生活也别有一番风味...",
                choices: [
                    {
                        text: "寻找仙缘",
                        nextStory: "seek_immortal_fate",
                        effects: { age: 20 }
                    },
                    {
                        text: "隐居修炼",
                        nextStory: "hermit_life",
                        effects: { age: 30 }
                    }
                ]
            },
            
            // 其他重要节点的简化实现
            "stabilize_failure": {
                text: "灵力失控导致您走火入魔，修仙之路就此终结...",
                isEnding: true,
                endingType: "death"
            },
            
            "careful_breakthrough": {
                text: "经过谨慎准备，您成功突破了境界瓶颈，实力大增...",
                choices: [
                    {
                        text: "继续修炼",
                        nextStory: "steady_progress",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "寻找更大机缘",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "consolidate_current": {
                text: "您选择稳固当前境界，虽然进展缓慢但根基扎实...",
                choices: [
                    {
                        text: "寻找突破机缘",
                        nextStory: "seek_breakthrough_chance",
                        effects: { age: 5 }
                    },
                    {
                        text: "安心修炼",
                        nextStory: "peaceful_cultivation",
                        effects: { power: 150, age: 10 }
                    }
                ]
            },
            
            // 添加更多简化的结局节点
            "delay_mission": {
                text: "您建议推迟任务，长老同意了您的谨慎建议，给了您更多准备时间...",
                choices: [
                    {
                        text: "努力修炼准备",
                        nextStory: "mission_preparation",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "mission_preparation": {
                text: "经过充分准备，您的实力大增，现在可以更有信心地面对挑战了...",
                choices: [
                    {
                        text: "接受魔窟任务",
                        nextStory: "elder_mission",
                        effects: { power: 100 }
                    }
                ]
            },
            
            // 简化的结局节点
            "peaceful_cultivation": {
                text: "您在平静的修炼中度过了余生，虽然没有达到最高境界，但也算是获得了内心的平静。",
                isEnding: true,
                endingType: "normal"
            },
            
            "hermit_life": {
                text: "您选择了隐居生活，远离尘世的纷扰，在宁静中度过了余生。",
                isEnding: true,
                endingType: "normal"
            },
            
            // 添加邪道功法相关的故事节点
            "evil_cultivation": {
                text: "您选择修炼邪道功法《幽冥鬼诀》，修炼速度果然极快，但您也感受到了功法对心性的侵蚀...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "evil_power_surge",
                        effects: { power: 800 }
                    },
                    {
                        probability: 0.4,
                        result: "evil_corruption_mild",
                        effects: { power: 600, damage: 20 }
                    },
                    {
                        probability: 0.2,
                        result: "evil_corruption_heavy",
                        effects: { power: 400, damage: 50 }
                    },
                    {
                        probability: 0.1,
                        result: "evil_cultivation_death",
                        effects: { death: "被邪功反噬而死" }
                    }
                ]
            },
            
            "cautious_evil_path": {
                text: "您保持本心，谨慎修炼邪道功法。虽然进展较慢，但成功抵御了功法的邪恶侵蚀...",
                choices: [
                    {
                        text: "继续谨慎修炼",
                        nextStory: "steady_evil_cultivation",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "尝试加快修炼速度",
                        nextStory: "accelerate_evil_cultivation",
                        effects: { power: 400, age: 5 },
                        riskLevel: "high"
                    },
                    {
                        text: "放弃邪道功法",
                        nextStory: "abandon_evil_path",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "evil_power_surge": {
                text: "您的修为突飞猛进，实力大增！但您发现自己的性情开始变得冷酷无情...",
                choices: [
                    {
                        text: "拥抱邪道，彻底堕落",
                        nextStory: "embrace_evil",
                        effects: { power: 600 },
                        riskLevel: "high"
                    },
                    {
                        text: "努力保持本心",
                        nextStory: "resist_corruption",
                        effects: { wisdom: 2, age: 2 }
                    },
                    {
                        text: "寻找净化心灵的方法",
                        nextStory: "seek_purification",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "evil_corruption_mild": {
                text: "您的实力提升了，但心性受到了轻微侵蚀。您开始对生命变得漠不关心...",
                choices: [
                    {
                        text: "继续修炼邪功",
                        nextStory: "continue_evil_path",
                        effects: { power: 300 },
                        riskLevel: "medium"
                    },
                    {
                        text: "停止修炼，稳定心境",
                        nextStory: "stabilize_mind",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "evil_corruption_heavy": {
                text: "邪功的侵蚀比预想的严重！您的心智受到重创，理智时常不清...",
                choices: [
                    {
                        text: "拼死抵抗邪功侵蚀",
                        nextStory: "fight_corruption",
                        effects: { damage: 30 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "寻求谷中长老帮助",
                        nextStory: "seek_elder_help",
                        effects: { age: 3 }
                    },
                    {
                        text: "放任邪功控制",
                        nextStory: "surrender_to_evil",
                        effects: { power: 200 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "embrace_evil": {
                text: "您彻底拥抱了邪道，成为了一名真正的魔修。力量虽然强大，但您已经不再是原来的自己...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "demon_lord_path",
                        effects: { power: 1000 }
                    },
                    {
                        probability: 0.4,
                        result: "evil_madness",
                        effects: { power: 500, damage: 60 }
                    },
                    {
                        probability: 0.2,
                        result: "evil_self_destruction",
                        effects: { death: "心魔入侵，自我毁灭" }
                    }
                ]
            },
            
            "resist_corruption": {
                text: "您竭力保持本心，在邪功的侵蚀中顽强抵抗。这段经历让您的意志变得更加坚强...",
                choices: [
                    {
                        text: "继续在幽冥谷修炼",
                        nextStory: "valley_senior_disciple",
                        effects: { power: 300, age: 10 }
                    },
                    {
                        text: "离开幽冥谷，寻找正道",
                        nextStory: "leave_evil_sect",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "seek_purification": {
                text: "您寻找净化心灵的方法，最终在古籍中找到了《清心咒》。虽然削弱了邪功的威力，但保住了本心...",
                choices: [
                    {
                        text: "改修正道功法",
                        nextStory: "switch_to_righteous",
                        effects: { power: 100, age: 8 }
                    },
                    {
                        text: "创立正邪并济的修炼法",
                        nextStory: "create_balanced_method",
                        effects: { power: 400, wisdom: 2, age: 15 }
                    }
                ]
            },
            
            "steady_evil_cultivation": {
                text: "您稳步修炼邪功，虽然进展缓慢但很安全。您在幽冥谷中地位稳步提升...",
                choices: [
                    {
                        text: "申请执行外门任务",
                        nextStory: "evil_sect_missions",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "继续埋头修炼",
                        nextStory: "focus_evil_training",
                        effects: { power: 300, age: 10 }
                    }
                ]
            },
            
            "accelerate_evil_cultivation": {
                text: "您尝试加快修炼速度，但邪功的反噬更加猛烈...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "fast_evil_success",
                        effects: { power: 600 }
                    },
                    {
                        probability: 0.5,
                        result: "fast_evil_backlash",
                        effects: { power: 300, damage: 40 }
                    },
                    {
                        probability: 0.2,
                        result: "fast_evil_death",
                        effects: { death: "急功近利，走火入魔而死" }
                    }
                ]
            },
            
            "abandon_evil_path": {
                text: "您决定放弃邪道功法，离开幽冥谷寻找正道。谷主虽然愤怒，但念在您资质不错的份上，没有为难您...",
                choices: [
                    {
                        text: "前往青云宗",
                        nextStory: "qingyun_sect",
                        effects: { age: 10 }
                    },
                    {
                        text: "成为散修",
                        nextStory: "wandering_cultivator",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "demon_lord_path": {
                text: "您在邪道上越走越远，最终成为了一方魔头。虽然力量强大，但也失去了人性...",
                isEnding: true,
                endingType: "evil"
            },
            
            "leave_evil_sect": {
                text: "您离开了幽冥谷，踏上了寻找正道的路程。虽然背负着邪修的过往，但您决心重新做人...",
                choices: [
                    {
                        text: "隐姓埋名，重新开始",
                        nextStory: "new_identity",
                        effects: { age: 5 }
                    },
                    {
                        text: "坦诚过往，寻求救赎",
                        nextStory: "seek_redemption",
                        effects: { age: 3 }
                    }
                ]
            },
            
            // 添加其他结局节点
            "new_identity": {
                text: "您隐姓埋名，在一个偏远小镇重新开始。虽然修为不再提升，但获得了内心的平静...",
                isEnding: true,
                endingType: "normal"
            },
            
            "seek_redemption": {
                text: "您坦诚自己的过往，最终得到了一位高僧的指点，走上了赎罪之路...",
                isEnding: true,
                endingType: "redemption"
            },
            
            // 添加缺失的故事节点
            "blessed_exploration": {
                text: "得到前辈的祝福后，您继续探索洞穴。在洞穴深处，您发现了更多的修炼资源和古老的功法秘籍...",
                choices: [
                    {
                        text: "深入研习古老功法",
                        nextStory: "ancient_technique_study",
                        effects: { power: 150, wisdom: 2, age: 3 }
                    },
                    {
                        text: "收集资源后离开",
                        nextStory: "gather_resources_leave",
                        effects: { power: 100, age: 1 }
                    },
                    {
                        text: "在此建立修炼场所",
                        nextStory: "establish_cultivation_site",
                        effects: { power: 120, age: 2 }
                    }
                ]
            },
            
            "bury_remains": {
                text: "您为前辈安葬遗骸，这份仁义之心感动了天地。一道功德之光降下，不仅净化了您的心灵，还提升了您的悟性...",
                autoAction: () => {
                    const result = "您获得功德加持，修炼天赋大幅提升！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "在此为前辈守孝三日",
                        nextStory: "vigil_three_days",
                        effects: { wisdom: 3, power: 80, age: 3 }
                    },
                    {
                        text: "告别前辈，继续修炼之路",
                        nextStory: "continue_cultivation_journey",
                        effects: { power: 120, age: 1 }
                    }
                ]
            },
            
            "focused_study": {
                text: "您专心研读功法，在前辈遗留的心得指导下，修炼进展神速。这本心得记录了许多修炼的窍门和注意事项...",
                choices: [
                    {
                        text: "按照心得修炼",
                        nextStory: "guided_cultivation",
                        effects: { power: 200, wisdom: 1, age: 2 }
                    },
                    {
                        text: "融会贯通，创新修炼方法",
                        nextStory: "innovative_cultivation",
                        effects: { power: 150, wisdom: 3, age: 5 }
                    }
                ]
            },
            
            "seek_other_opportunities": {
                text: "您离开洞穴，在附近的山林中寻找其他修炼机缘。经过几日搜寻，您发现了一处灵泉...",
                choices: [
                    {
                        text: "在灵泉边修炼",
                        nextStory: "spirit_spring_cultivation",
                        effects: { power: 180, age: 5 }
                    },
                    {
                        text: "继续寻找更好的地方",
                        nextStory: "continue_searching",
                        effects: { age: 2 }
                    },
                    {
                        text: "返回原来的洞穴",
                        nextStory: "return_to_cave",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "solid_foundation": {
                text: "五年的稳步修炼让您的根基异常扎实，虽然修炼速度不快，但每一步都走得很稳...",
                choices: [
                    {
                        text: "尝试突破到下一境界",
                        nextStory: "foundation_breakthrough",
                        effects: { power: 300, age: 3 }
                    },
                    {
                        text: "继续稳固根基",
                        nextStory: "further_consolidation",
                        effects: { power: 150, age: 3 }
                    },
                    {
                        text: "出山寻找师父",
                        nextStory: "seek_master",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "seek_acceleration": {
                text: "您寻找加速修炼的方法，最终在山中发现了一种奇异的灵果...",
                choices: [
                    {
                        text: "服用灵果",
                        nextStory: "consume_spirit_fruit",
                        effects: { power: 250 },
                        riskLevel: "medium"
                    },
                    {
                        text: "研究灵果的药性",
                        nextStory: "study_spirit_fruit",
                        effects: { wisdom: 2, age: 1 }
                    },
                    {
                        text: "保存灵果以备后用",
                        nextStory: "save_spirit_fruit",
                        effects: { age: 1 }
                    }
                ]
            },
            
            // 添加更多简化的节点以完善故事线
            "ancient_technique_study": {
                text: "古老功法博大精深，您沉浸其中，修炼境界大幅提升...",
                choices: [
                    {
                        text: "掌握功法后下山历练",
                        nextStory: "master_technique_adventure",
                        effects: { power: 200, age: 2 }
                    },
                    {
                        text: "继续深度修炼",
                        nextStory: "deep_ancient_cultivation",
                        effects: { power: 300, age: 8 }
                    }
                ]
            },
            
            "gather_resources_leave": {
                text: "您收集了洞中的资源后离开，准备寻找更适合的修炼环境...",
                choices: [
                    {
                        text: "前往名山大川",
                        nextStory: "famous_mountains",
                        effects: { age: 5 }
                    },
                    {
                        text: "寻找修仙宗门",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            // 简化的结局节点
            "master_technique_adventure": {
                text: "掌握古老功法后，您下山历练，最终成为了一代宗师...",
                isEnding: true,
                endingType: "good"
            },
            
            "deep_ancient_cultivation": {
                text: "您潜心修炼古法，虽然与世隔绝，但获得了超脱的境界...",
                isEnding: true,
                endingType: "transcendent"
            },
            
            "famous_mountains": {
                text: "您游历名山大川，在自然中感悟天地之道，最终获得了内心的平静...",
                isEnding: true,
                endingType: "normal"
            },
            
            // 补充魔窟任务相关的缺失节点
            "stealth_bypass": {
                text: "您成功绕过了危险区域，继续深入魔窟。前方的通道分为两条...",
                choices: [
                    {
                        text: "走左边的通道",
                        nextStory: "left_passage",
                        effects: { age: 1 }
                    },
                    {
                        text: "走右边的通道", 
                        nextStory: "right_passage",
                        effects: { age: 1 }
                    },
                    {
                        text: "仔细观察后再决定",
                        nextStory: "observe_passages",
                        effects: { wisdom: 1, age: 1 }
                    }
                ]
            },
            
            "stealth_observe": {
                text: "您暗中观察，发现这些邪修正在进行血祭仪式。仪式一旦完成，他们的实力将大幅提升...",
                choices: [
                    {
                        text: "立即出手阻止",
                        nextStory: "interrupt_blood_ritual",
                        effects: { power: 150 },
                        riskLevel: "high"
                    },
                    {
                        text: "等待最佳时机",
                        nextStory: "wait_for_opportunity",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "悄悄撤退",
                        nextStory: "tactical_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "stealth_ambush": {
                text: "您趁邪修不备发动偷袭！",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "ambush_success",
                        effects: { power: 200 }
                    },
                    {
                        probability: 0.4,
                        result: "ambush_partial",
                        effects: { power: 120, damage: 20 }
                    },
                    {
                        probability: 0.2,
                        result: "ambush_failed",
                        effects: { damage: 40 }
                    }
                ]
            },
            
            "ventilation_entry": {
                text: "通过通风口，您成功避开了大部分守卫，直接进入了魔窟中层...",
                choices: [
                    {
                        text: "继续深入探索",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 50 }
                    },
                    {
                        text: "先熟悉周围环境",
                        nextStory: "survey_middle_cave",
                        effects: { wisdom: 1, age: 1 }
                    }
                ]
            },
            
            "seek_safer_entry": {
                text: "您继续搜寻，终于找到了一个废弃的排水道入口，虽然路程更远但更加安全...",
                choices: [
                    {
                        text: "从排水道进入",
                        nextStory: "drainage_entry",
                        effects: { age: 2 }
                    },
                    {
                        text: "还是选择正门",
                        nextStory: "demon_cave_frontal_assault",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "outer_cave_search": {
                text: "您仔细搜索外层区域，发现了邪修的一些情报和补给品...",
                autoAction: () => {
                    const result = "您获得了魔窟地图和一些恢复丹药！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "立即服用丹药",
                        nextStory: "consume_recovery_pills",
                        effects: { power: 100 }
                    },
                    {
                        text: "保存丹药，继续深入",
                        nextStory: "middle_cave_prepared",
                        effects: { power: 50, age: 1 }
                    }
                ]
            },
            
            "rescue_prisoners": {
                text: "您发现了被邪修囚禁的无辜村民，他们被关在铁笼中，奄奄一息...",
                choices: [
                    {
                        text: "立即救出所有人",
                        nextStory: "mass_rescue",
                        effects: { wisdom: 2 },
                        riskLevel: "medium"
                    },
                    {
                        text: "先救出能行动的人",
                        nextStory: "selective_rescue",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "记下位置，稍后再救",
                        nextStory: "mark_prison_location",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "wounded_advance": {
                text: "您不顾伤势强行深入，血腥味可能会引来更多危险...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.2,
                        result: "heroic_advance",
                        effects: { power: 300 }
                    },
                    {
                        probability: 0.4,
                        result: "risky_advance",
                        effects: { power: 150, damage: 40 }
                    },
                    {
                        probability: 0.3,
                        result: "dangerous_situation",
                        effects: { damage: 60 }
                    },
                    {
                        probability: 0.1,
                        result: "bleeding_death",
                        effects: { death: "失血过多而死" }
                    }
                ]
            },
            
            "heal_in_cave": {
                text: "您在隐蔽处疗伤，虽然耽误了时间，但保住了战斗力...",
                choices: [
                    {
                        text: "完全恢复后再行动",
                        nextStory: "full_recovery_action",
                        effects: { age: 3 }
                    },
                    {
                        text: "简单包扎后继续",
                        nextStory: "quick_patch_continue",
                        effects: { age: 1, damage: 10 }
                    }
                ]
            },
            
            "tactical_retreat": {
                text: "您明智地选择了撤退，保存实力以待良机...",
                choices: [
                    {
                        text: "向宗门汇报情况",
                        nextStory: "report_to_sect",
                        effects: { age: 2 }
                    },
                    {
                        text: "寻找其他入口",
                        nextStory: "demon_cave_alternate_entry",
                        effects: { age: 1 }
                    },
                    {
                        text: "回去准备更充分",
                        nextStory: "better_preparation",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "sabotage_ritual": {
                text: "您悄悄破坏了仪式法阵的关键节点...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "sabotage_perfect",
                        effects: { power: 250 }
                    },
                    {
                        probability: 0.4,
                        result: "sabotage_partial",
                        effects: { power: 150, damage: 20 }
                    },
                    {
                        probability: 0.3,
                        result: "sabotage_discovered",
                        effects: { power: 100, damage: 50 }
                    }
                ]
            },
            
            "observe_ritual": {
                text: "您耐心观察仪式过程，从中学到了一些邪修的秘密...",
                choices: [
                    {
                        text: "在仪式关键时刻出手",
                        nextStory: "critical_moment_strike",
                        effects: { power: 200, wisdom: 1 }
                    },
                    {
                        text: "等仪式完成后偷袭",
                        nextStory: "post_ritual_ambush",
                        effects: { power: 150 }
                    }
                ]
            },
            
            "clear_middle_cave": {
                text: "您系统性地清理中层的其他邪修，虽然耗时较长但收获颇丰...",
                choices: [
                    {
                        text: "继续前往深层",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "先整理收获",
                        nextStory: "organize_spoils",
                        effects: { power: 100, age: 2 }
                    }
                ]
            },
            
            "find_weakness": {
                text: "经过仔细调查，您发现了邪修头领的弱点：他害怕雷属性攻击...",
                choices: [
                    {
                        text: "寻找雷属性法器",
                        nextStory: "seek_thunder_weapon",
                        effects: { wisdom: 1, age: 3 }
                    },
                    {
                        text: "学习雷系法术",
                        nextStory: "learn_thunder_magic",
                        effects: { power: 100, age: 5 }
                    },
                    {
                        text: "直接利用这个弱点",
                        nextStory: "exploit_weakness",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "obtain_demon_treasure": {
                text: "您获得了魔王遗宝——一把嗜血魔剑！虽然威力强大，但也散发着邪恶气息...",
                choices: [
                    {
                        text: "立即炼化魔剑",
                        nextStory: "refine_demon_sword",
                        effects: { power: 1500 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "封印魔剑，以备后用",
                        nextStory: "seal_demon_sword",
                        effects: { power: 500, wisdom: 1 }
                    },
                    {
                        text: "销毁魔剑，消除祸患",
                        nextStory: "destroy_demon_sword",
                        effects: { wisdom: 3 }
                    }
                ]
            },
            
            "destroy_demon_cave": {
                text: "您决定彻底摧毁这个邪恶之地，使用强大的法术引发洞穴坍塌...",
                autoAction: () => {
                    const result = "魔窟被完全摧毁，您为附近的村民除去了一大祸害！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "安全脱离",
                        nextStory: "heroic_return",
                        effects: { power: 300, age: 1 }
                    }
                ]
            },
            
            // 补充宗门相关节点
            "fire_cultivation": {
                text: "您专心修炼火系功法，烈火门的《烈焰心诀》让您的战斗力大幅提升...",
                choices: [
                    {
                        text: "申请进入内门",
                        nextStory: "inner_sect_application",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "继续修炼外门功法",
                        nextStory: "continue_outer_training",
                        effects: { power: 300, age: 10 }
                    }
                ]
            },
            
            "sect_tournament": {
                text: "门派比武大会开始了！这是展示实力和获得资源的好机会...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "tournament_victory",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.4,
                        result: "tournament_good_showing",
                        effects: { power: 300 }
                    },
                    {
                        probability: 0.2,
                        result: "tournament_defeat",
                        effects: { power: 100, damage: 30 }
                    },
                    {
                        probability: 0.1,
                        result: "tournament_injury",
                        effects: { damage: 60 }
                    }
                ]
            },
            
            "combat_training": {
                text: "您专注于实战能力的提升，在无数次的切磋中磨练技艺...",
                choices: [
                    {
                        text: "挑战更强的对手",
                        nextStory: "challenge_stronger_opponents",
                        effects: { power: 300, age: 3 },
                        riskLevel: "medium"
                    },
                    {
                        text: "指导新弟子",
                        nextStory: "teach_newcomers",
                        effects: { power: 200, wisdom: 2, age: 5 }
                    }
                ]
            },
            
            "internal_cultivation": {
                text: "您专心修炼内功，虽然进展缓慢但根基扎实，为将来的突破打下坚实基础...",
                choices: [
                    {
                        text: "尝试突破境界",
                        nextStory: "attempt_breakthrough",
                        effects: { power: 400, age: 5 }
                    },
                    {
                        text: "继续积累内力",
                        nextStory: "accumulate_internal_power",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "immediate_cultivation": {
                text: "您立即开始修炼《基础吐纳术》，按照玉简上的方法调息运气。几个小时后，您感到体内有一股暖流在缓缓流动...",
                choices: [
                    {
                        text: "继续深入修炼",
                        nextStory: "deep_cultivation",
                        effects: { power: 150, age: 3 }
                    },
                    {
                        text: "暂停修炼，仔细体验变化",
                        nextStory: "experience_changes",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "回村分享这个发现",
                        nextStory: "share_discovery",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "study_technique": {
                text: "您仔细研读功法，发现这套吐纳术虽然基础，但蕴含着深奥的修炼原理。通过反复钻研，您对修炼有了更深的理解...",
                choices: [
                    {
                        text: "开始正式修炼",
                        nextStory: "informed_cultivation",
                        effects: { power: 120, wisdom: 2, age: 2 }
                    },
                    {
                        text: "寻找更高级的功法",
                        nextStory: "seek_advanced_technique",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "take_home_study": {
                text: "您小心翼翼地将玉简带回家，准备慢慢研究。在熟悉的环境中，您更能专心致志地学习...",
                choices: [
                    {
                        text: "在家中秘密修炼",
                        nextStory: "secret_home_cultivation",
                        effects: { power: 90, age: 2 }
                    },
                    {
                        text: "告诉家人这个发现",
                        nextStory: "tell_family",
                        effects: { age: 1 }
                    },
                    {
                        text: "寻找修炼伙伴",
                        nextStory: "find_cultivation_partner",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "experience_changes": {
                text: "您仔细感受着体内的变化，发现这股暖流正在缓慢地改造着您的身体。您的感知力似乎变得更加敏锐...",
                choices: [
                    {
                        text: "继续修炼，加快进度",
                        nextStory: "accelerated_cultivation",
                        effects: { power: 180, age: 2 },
                        riskLevel: "medium"
                    },
                    {
                        text: "保持现有节奏",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 120, age: 3 }
                    }
                ]
            },
            
            "share_discovery": {
                text: "您兴奋地回到村里，向村民们分享了这个惊人的发现。村长听后表情凝重，将您单独叫到一边...",
                choices: [
                    {
                        text: "听取村长的建议",
                        nextStory: "village_elder_advice",
                        effects: { wisdom: 2, age: 1 }
                    },
                    {
                        text: "坚持公开修炼方法",
                        nextStory: "public_cultivation",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "informed_cultivation": {
                text: "有了理论基础的支撑，您的修炼进展神速。不仅灵力增长迅速，对修炼的理解也更加深刻...",
                choices: [
                    {
                        text: "尝试自创修炼方法",
                        nextStory: "create_cultivation_method",
                        effects: { power: 200, wisdom: 3, age: 5 }
                    },
                    {
                        text: "寻找更高级的功法",
                        nextStory: "seek_advanced_technique",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "seek_advanced_technique": {
                text: "您意识到基础功法的局限性，开始四处寻找更高级的修炼方法...",
                choices: [
                    {
                        text: "深入探索这个洞穴",
                        nextStory: "deeper_cave_exploration",
                        effects: { age: 2 }
                    },
                    {
                        text: "前往附近的宗门",
                        nextStory: "seek_sect",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "study_array": {
                text: "您仔细研究阵法的构造原理，发现这是一个非常精妙的守护阵法。通过观察符文的排列和能量流动，您对阵法有了初步的理解...",
                autoAction: () => {
                    const result = "您的阵法知识大增，对修仙世界的认识更加深刻！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "尝试学习更多阵法知识",
                        nextStory: "learn_array_knowledge",
                        effects: { wisdom: 3, age: 5 }
                    },
                    {
                        text: "继续探索洞穴",
                        nextStory: "seek_treasure",
                        effects: { power: 80 }
                    },
                    {
                        text: "改进这个阵法",
                        nextStory: "improve_array",
                        effects: { wisdom: 2, power: 50, age: 3 }
                    }
                ]
            },
            
            "seek_treasure": {
                text: "您在洞穴深处寻找宝物，最终发现了一个古老的储物箱...",
                choices: [
                    {
                        text: "小心打开储物箱",
                        nextStory: "open_storage_box",
                        effects: { power: 100 }
                    },
                    {
                        text: "检查是否有陷阱",
                        nextStory: "check_for_traps",
                        effects: { wisdom: 1, age: 1 }
                    }
                ]
            },
            
            "learn_array_knowledge": {
                text: "您花费大量时间研究阵法，虽然进展缓慢，但对修仙世界的奥秘有了更深的理解...",
                choices: [
                    {
                        text: "成为阵法师",
                        nextStory: "become_array_master",
                        effects: { power: 300, age: 20 }
                    },
                    {
                        text: "将阵法知识与修炼结合",
                        nextStory: "combine_array_cultivation",
                        effects: { power: 200, wisdom: 2, age: 10 }
                    }
                ]
            },
            
            "improve_array": {
                text: "您尝试改进洞穴的守护阵法，虽然有些困难，但成功让阵法威力增强了一些...",
                choices: [
                    {
                        text: "继续改进",
                        nextStory: "perfect_array",
                        effects: { wisdom: 3, power: 100, age: 5 }
                    },
                    {
                        text: "满足于现状",
                        nextStory: "seek_treasure",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "open_storage_box": {
                text: "储物箱中有一些珍贵的丹药和灵石，还有一本阵法心得...",
                choices: [
                    {
                        text: "服用丹药",
                        nextStory: "consume_precious_pills",
                        effects: { power: 200 }
                    },
                    {
                        text: "研读阵法心得",
                        nextStory: "study_array_notes",
                        effects: { wisdom: 3, power: 50 }
                    }
                ]
            },
            
            "check_for_traps": {
                text: "您谨慎地检查储物箱，发现确实有一个小型的爆炸陷阱。成功拆除后安全打开了箱子...",
                choices: [
                    {
                        text: "获取箱中宝物",
                        nextStory: "safe_treasure_acquisition",
                        effects: { power: 150, wisdom: 1 }
                    }
                ]
            },
            
            // 简化的结局节点
            "become_array_master": {
                text: "您成为了一名阵法大师，在修仙界享有盛名。虽然战斗力不是最强，但阵法造诣无人能及...",
                isEnding: true,
                endingType: "specialist"
            },
            
            "combine_array_cultivation": {
                text: "您将阵法知识与修炼相结合，走出了一条独特的修仙之路...",
                choices: [
                    {
                        text: "继续深造",
                        nextStory: "advanced_array_cultivation",
                        effects: { power: 400, age: 15 }
                    }
                ]
            },
            
            "perfect_array": {
                text: "您成功完善了守护阵法，这个洞穴现在成为了您的专属修炼圣地...",
                choices: [
                    {
                        text: "在此修炼到大成",
                        nextStory: "cave_master_ending",
                        effects: { power: 500, age: 30 }
                    }
                ]
            },
            
            "consume_precious_pills": {
                text: "珍贵丹药的药力让您修为大增...",
                choices: [
                    {
                        text: "继续修炼",
                        nextStory: "enhanced_cultivation",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "study_array_notes": {
                text: "阵法心得让您对修仙有了全新的认识...",
                choices: [
                    {
                        text: "专精阵法一道",
                        nextStory: "array_specialist_path",
                        effects: { wisdom: 5, age: 10 }
                    }
                ]
            },
            
            "safe_treasure_acquisition": {
                text: "您安全地获得了所有宝物，谨慎让您避免了损失...",
                choices: [
                    {
                        text: "离开洞穴",
                        nextStory: "leave_cave_enriched",
                        effects: { age: 1 }
                    }
                ]
            },
            
            // 简化结局
            "cave_master_ending": {
                text: "您成为了这个洞穴的主人，在此修炼有成，度过了充实的修仙生涯...",
                isEnding: true,
                endingType: "hermit"
            },
            
            "enhanced_cultivation": {
                text: "在丹药的帮助下，您的修炼速度大增，最终达到了很高的境界...",
                isEnding: true,
                endingType: "good"
            },
            
            "array_specialist_path": {
                text: "您走上了阵法专家的道路，虽然与传统修仙不同，但也别有一番成就...",
                isEnding: true,
                endingType: "specialist"
            },
            
            "leave_cave_enriched": {
                text: "您带着丰厚的收获离开洞穴，为后续的修仙之路打下了坚实的基础...",
                choices: [
                    {
                        text: "寻找修仙宗门",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            // 添加缺失的核心故事节点
            "find_seal_method": {
                text: "您仔细研究禁制的构造，终于找到了正确的破解方法。这些古老的符文记录着失传的阵法知识...",
                choices: [
                    {
                        text: "按照方法破解禁制",
                        nextStory: "safe_treasure_acquisition",
                        effects: { power: 300, wisdom: 2 }
                    },
                    {
                        text: "记录方法后离开",
                        nextStory: "abandon_treasury",
                        effects: { wisdom: 3, age: 1 }
                    }
                ]
            },
            
            "abandon_treasury": {
                text: "您决定放弃宝库，直接去对付邪修头领。有时候贪心会带来危险，专注目标更加明智...",
                choices: [
                    {
                        text: "前往头领巢穴",
                        nextStory: "challenge_demon_lord",
                        effects: { power: 100, age: 1 }
                    }
                ]
            },
            
            "accumulate_foundation": {
                text: "您继续积累修炼底蕴，虽然进展缓慢，但根基更加扎实。十年后，您感到突破的时机已经成熟...",
                choices: [
                    {
                        text: "尝试突破金丹",
                        nextStory: "attempt_golden_core",
                        effects: { power: 1000, age: 10 }
                    },
                    {
                        text: "继续积累",
                        nextStory: "further_consolidation",
                        effects: { power: 500, age: 5 }
                    }
                ]
            },
            
            "seek_core_opportunity": {
                text: "您四处寻找结丹的机缘，最终在一处古战场发现了传说中的结丹灵草...",
                choices: [
                    {
                        text: "获取灵草后尝试结丹",
                        nextStory: "attempt_golden_core",
                        effects: { power: 1500, age: 15 }
                    },
                    {
                        text: "将灵草炼制成丹药",
                        nextStory: "refine_spirit_pill",
                        effects: { power: 800, age: 5 }
                    }
                ]
            },
            
            "golden_core_celebration": {
                text: "您成功结丹的消息传遍宗门，同门们纷纷前来祝贺。宗主亲自为您举办庆祝仪式...",
                choices: [
                    {
                        text: "低调行事，专心修炼",
                        nextStory: "consolidate_golden_core",
                        effects: { power: 500, age: 5 }
                    },
                    {
                        text: "享受荣誉，建立人脉",
                        nextStory: "sect_networking",
                        effects: { wisdom: 2, age: 2 }
                    }
                ]
            },
            
            "mountain_training": {
                text: "您下山历练，在险恶的修仙世界中磨练自己。这段经历让您对修炼有了更深的理解...",
                choices: [
                    {
                        text: "挑战更强的对手",
                        nextStory: "challenge_stronger_opponents",
                        effects: { power: 800, age: 10 },
                        riskLevel: "high"
                    },
                    {
                        text: "游历各地，增长见识",
                        nextStory: "world_travel",
                        effects: { wisdom: 3, age: 15 }
                    }
                ]
            },
            
            "ignore_phenomena": {
                text: "您选择专心修炼，不问世事。虽然错过了一些机缘，但修为稳步提升...",
                choices: [
                    {
                        text: "继续闭关修炼",
                        nextStory: "deep_meditation",
                        effects: { power: 3000, age: 20 }
                    },
                    {
                        text: "出关了解情况",
                        nextStory: "late_investigation",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "ancient_ruins_team": {
                text: "与同门一起探索遗迹，虽然收获需要分享，但安全性大大提高...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.6,
                        result: "team_success",
                        effects: { power: 2000 }
                    },
                    {
                        probability: 0.3,
                        result: "team_conflict",
                        effects: { power: 1000, damage: 20 }
                    },
                    {
                        probability: 0.1,
                        result: "team_disaster",
                        effects: { damage: 50 }
                    }
                ]
            },
            
            "skip_ruins": {
                text: "您选择放弃这次机缘，继续稳步修炼。有时候保守也是一种智慧...",
                choices: [
                    {
                        text: "专心修炼宗门功法",
                        nextStory: "sect_cultivation",
                        effects: { power: 1000, age: 10 }
                    },
                    {
                        text: "寻找其他机缘",
                        nextStory: "seek_other_opportunities",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "digest_gains": {
                text: "您回到宗门慢慢消化在遗迹中的收获，这些珍贵的经历让您的修为稳步提升...",
                choices: [
                    {
                        text: "尝试突破元婴",
                        nextStory: "attempt_nascent_soul",
                        effects: { power: 3000, age: 15 }
                    },
                    {
                        text: "继续稳固境界",
                        nextStory: "consolidate_gains",
                        effects: { power: 1500, age: 10 }
                    }
                ]
            },
            
            "establish_sect": {
                text: "您建立了自己的宗门，收徒传道。虽然责任重大，但也获得了不同的人生体验...",
                choices: [
                    {
                        text: "专注培养弟子",
                        nextStory: "master_teacher",
                        effects: { wisdom: 5, age: 50 }
                    },
                    {
                        text: "继续个人修炼",
                        nextStory: "sect_leader_cultivation",
                        effects: { power: 2000, age: 30 }
                    }
                ]
            },
            
            "seek_ascension": {
                text: "您寻找飞升的机缘，经过百年努力，终于感应到了仙界的召唤...",
                choices: [
                    {
                        text: "立即飞升",
                        nextStory: "ascend_to_immortal_realm",
                        effects: {}
                    },
                    {
                        text: "继续准备",
                        nextStory: "ascension_preparation",
                        effects: { age: 50 }
                    }
                ]
            },
            
            "delay_tribulation": {
                text: "您推迟了渡劫，继续积累实力。这个明智的决定让您在后来的天劫中更有把握...",
                choices: [
                    {
                        text: "继续修炼二十年",
                        nextStory: "extended_cultivation",
                        effects: { power: 5000, age: 20 }
                    },
                    {
                        text: "现在渡劫",
                        nextStory: "face_heavenly_tribulation",
                        effects: { power: 2000 }
                    }
                ]
            },
            
            "careful_cultivation": {
                text: "您继续谨慎修炼，虽然进展缓慢但很安全。稳扎稳打的方法让您避免了很多危险...",
                choices: [
                    {
                        text: "尝试突破",
                        nextStory: "cautious_breakthrough",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "寻求指导",
                        nextStory: "seek_guidance",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "seek_guidance": {
                text: "您寻求修炼指导，最终遇到了一位隐世高人，他为您指点迷津...",
                choices: [
                    {
                        text: "按照指导修炼",
                        nextStory: "guided_cultivation",
                        effects: { power: 300, wisdom: 2, age: 5 }
                    },
                    {
                        text: "拜师学艺",
                        nextStory: "formal_apprenticeship",
                        effects: { power: 500, age: 10 }
                    }
                ]
            },
            
            "risky_cultivation": {
                text: "您冒险继续修炼，虽然有风险但进展很快...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "risky_success",
                        effects: { power: 150 }
                    },
                    {
                        probability: 0.4,
                        result: "risky_setback",
                        effects: { power: 80, damage: 30 }
                    },
                    {
                        probability: 0.2,
                        result: "risky_failure",
                        effects: { damage: 60 }
                    }
                ]
            },
            
            // 添加修炼相关的缺失节点
            "hide_cultivation": {
                text: "您决定隐瞒修仙的事情，继续在村里低调生活。村民们只当您是身体变好了...",
                choices: [
                    {
                        text: "继续秘密修炼",
                        nextStory: "secret_home_cultivation",
                        effects: { power: 80, age: 5 }
                    },
                    {
                        text: "寻找更隐蔽的修炼地点",
                        nextStory: "seek_sect",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "reveal_cultivation": {
                text: "您向村民们透露了修仙的秘密，大家都感到震惊和羡慕。有些人甚至请求您教授修炼方法...",
                choices: [
                    {
                        text: "教授村民基础修炼",
                        nextStory: "public_cultivation",
                        effects: { wisdom: 2, age: 3 }
                    },
                    {
                        text: "婉拒，独自修炼",
                        nextStory: "secret_home_cultivation",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "return_cave_prepared": {
                text: "准备充足后，您重新回到洞穴。这次您带来了各种物品，修炼效率大大提高...",
                choices: [
                    {
                        text: "专心修炼",
                        nextStory: "enhanced_cultivation",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "探索洞穴更深处",
                        nextStory: "deeper_cave_exploration",
                        effects: { power: 100, age: 3 }
                    }
                ]
            },
            
            "rest_and_continue": {
                text: "您休息片刻让身体恢复，然后继续探索。这个明智的决定避免了后续的麻烦...",
                choices: [
                    {
                        text: "继续探索洞穴",
                        nextStory: "cave_core_entry",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "emergency_recovery": {
                text: "您立即停止探索，专心调理身体。几天后不适感消失，虽然耽误了时间但避免了更大危险...",
                choices: [
                    {
                        text: "重新开始探索",
                        nextStory: "cave_core_entry",
                        effects: { power: 30, age: 3 }
                    },
                    {
                        text: "离开洞穴，寻求帮助",
                        nextStory: "village_elder_help",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "complete_ancient_method": {
                text: "经过长时间的努力，您成功拼凑出了完整的古代心法。这套功法远比基础吐纳术高深...",
                autoAction: () => {
                    const result = "您获得了完整的《太古玄功》！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "立即修炼新功法",
                        nextStory: "ancient_technique_study",
                        effects: { power: 500, age: 5 }
                    },
                    {
                        text: "先稳固基础再学习",
                        nextStory: "careful_cultivation",
                        effects: { power: 200, age: 3 }
                    }
                ]
            },
            
            "elder_guidance": {
                text: "在村长的陪同下，您重新进入洞穴。村长的经验帮助您避开了许多危险...",
                choices: [
                    {
                        text: "在村长指导下修炼",
                        nextStory: "guided_cultivation",
                        effects: { power: 150, wisdom: 2, age: 5 }
                    },
                    {
                        text: "独自探索更深处",
                        nextStory: "determined_entry",
                        effects: { power: 100, age: 2 }
                    }
                ]
            },
            
            "elder_wait_outside": {
                text: "村长在洞外等候，您独自进入洞穴。知道有人在外面等待，您感到更加安心...",
                choices: [
                    {
                        text: "快速探索后返回",
                        nextStory: "cave_core_entry",
                        effects: { power: 60, age: 1 }
                    },
                    {
                        text: "深入探索",
                        nextStory: "determined_entry",
                        effects: { power: 80, age: 2 }
                    }
                ]
            },
            
            "determined_entry": {
                text: "您怀着坚定的决心进入洞穴，这次心境的变化让您更加专注，获得了更好的效果...",
                choices: [
                    {
                        text: "直接前往核心区域",
                        nextStory: "cave_core_entry",
                        effects: { power: 100, courage: 1 }
                    },
                    {
                        text: "仔细探索每个角落",
                        nextStory: "thorough_search",
                        effects: { power: 80, wisdom: 1, age: 2 }
                    }
                ]
            },
            
            "prepare_entry": {
                text: "您在洞口做了充分的准备，整理装备、调整心态。这些准备工作让您更有信心...",
                choices: [
                    {
                        text: "小心进入洞穴",
                        nextStory: "cautious_exploration",
                        effects: { power: 70, wisdom: 1 }
                    },
                    {
                        text: "大步走进洞穴",
                        nextStory: "determined_entry",
                        effects: { power: 90, courage: 1 }
                    }
                ]
            },
            
            "take_pills": {
                text: "您服用了储物袋中的丹药，温暖的药力在体内流淌，修为得到了显著提升...",
                choices: [
                    {
                        text: "趁药力旺盛时修炼",
                        nextStory: "medicated_cultivation",
                        effects: { power: 200, age: 2 }
                    },
                    {
                        text: "继续探索洞穴",
                        nextStory: "blessed_exploration",
                        effects: { power: 120 }
                    }
                ]
            },
            
            "study_notes": {
                text: "您仔细研读前辈的修炼心得，从中获得了许多宝贵的经验和启发...",
                autoAction: () => {
                    const result = "您的修炼经验大增，避免了许多弯路！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "按照心得指导修炼",
                        nextStory: "guided_cultivation",
                        effects: { power: 180, wisdom: 2, age: 3 }
                    },
                    {
                        text: "融合心得创新修炼",
                        nextStory: "innovative_cultivation",
                        effects: { power: 150, wisdom: 3, age: 5 }
                    }
                ]
            },
            
            "save_items": {
                text: "您谨慎地保存了所有物品，这些宝贵的资源将在关键时刻发挥重要作用...",
                choices: [
                    {
                        text: "继续探索洞穴",
                        nextStory: "blessed_exploration",
                        effects: { power: 80 }
                    },
                    {
                        text: "带着物品离开",
                        nextStory: "gather_resources_leave",
                        effects: { power: 60, age: 1 }
                    }
                ]
            },
            
            "visit_hermit": {
                text: "您找到了隐居的老修士，他是一位练气大圆满的前辈。看到您的资质后，他同意指点您修炼...",
                choices: [
                    {
                        text: "拜师学艺",
                        nextStory: "formal_apprenticeship",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "请求指点后离开",
                        nextStory: "guided_cultivation",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "seek_other_master": {
                text: "您继续寻找其他师父，经过长时间的努力，终于在深山中遇到了一位散修高人...",
                choices: [
                    {
                        text: "请求收为弟子",
                        nextStory: "formal_apprenticeship",
                        effects: { power: 250, age: 20 }
                    },
                    {
                        text: "放弃寻师，自学成才",
                        nextStory: "self_study",
                        effects: { power: 150, age: 10 }
                    }
                ]
            },
            
            "self_study": {
                text: "您决定依靠自己的努力摸索修炼之路。虽然进展缓慢，但每一步都走得很扎实...",
                choices: [
                    {
                        text: "专心独修",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 200, age: 25 }
                    },
                    {
                        text: "寻找修炼伙伴",
                        nextStory: "find_cultivation_partner",
                        effects: { age: 8 }
                    }
                ]
            },
            
            "medicated_cultivation": {
                text: "在丹药的辅助下，您的修炼效果大幅提升。虽然依赖外物，但进步确实很快...",
                choices: [
                    {
                        text: "继续依靠丹药修炼",
                        nextStory: "accelerated_cultivation",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "逐渐减少丹药依赖",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "focus_healing": {
                text: "您放弃修炼，专心疗伤。虽然耽误了进度，但身体完全康复，为以后的修炼打下了健康基础...",
                choices: [
                    {
                        text: "重新开始修炼",
                        nextStory: "careful_cultivation",
                        effects: { power: 120, age: 4 }
                    },
                    {
                        text: "寻找更好的修炼环境",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "world_travel": {
                text: "您游历天下，见识了修仙界的广博。在旅途中遇到了各种奇人异事，眼界大开...",
                choices: [
                    {
                        text: "寻找仙缘奇遇",
                        nextStory: "seek_immortal_fate",
                        effects: { power: 400, age: 20 }
                    },
                    {
                        text: "返回宗门继续修炼",
                        nextStory: "sect_cultivation",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "定居某地潜心修炼",
                        nextStory: "establish_cultivation_site",
                        effects: { power: 250, age: 10 }
                    }
                ]
            },
            
            "seek_immortal_fate": {
                text: "您四处寻找仙家机缘，最终在一处古迹中发现了仙人遗留的传承...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "immortal_inheritance",
                        effects: { power: 2000 }
                    },
                    {
                        probability: 0.4,
                        result: "minor_blessing",
                        effects: { power: 800 }
                    },
                    {
                        probability: 0.2,
                        result: "dangerous_trial",
                        effects: { power: 400, damage: 40 }
                    },
                    {
                        probability: 0.1,
                        result: "cursed_fate",
                        effects: { damage: 80 }
                    }
                ]
            },
            
            "steady_progress": {
                text: "您保持稳步的修炼节奏，虽然进展不算快，但每一步都走得很踏实...",
                choices: [
                    {
                        text: "继续稳步修炼",
                        nextStory: "peaceful_cultivation",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "寻找突破机会",
                        nextStory: "seek_breakthrough_chance",
                        effects: { age: 5 }
                    }
                ]
            },

            // 剩余的78个缺失节点
            "seek_breakthrough_chance": {
                text: "您四处寻找突破的机缘，最终在一处古战场发现了传说中的灵药...",
                choices: [
                    {
                        text: "冒险获取灵药",
                        nextStory: "risky_spirit_herb",
                        effects: { power: 300, age: 2 },
                        riskLevel: "high"
                    },
                    {
                        text: "观察后再行动",
                        nextStory: "cautious_approach",
                        effects: { wisdom: 1, age: 1 }
                    }
                ]
            },
            
            "continue_evil_path": {
                text: "您继续在邪道上前行，心性越来越冷酷，但实力确实大增...",
                choices: [
                    {
                        text: "彻底堕入魔道",
                        nextStory: "embrace_evil",
                        effects: { power: 800 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "尝试保持理智",
                        nextStory: "stabilize_mind",
                        effects: { wisdom: 1, age: 3 }
                    }
                ]
            },
            
            "stabilize_mind": {
                text: "您努力稳定心境，抵抗邪功的侵蚀。经过长期的意志斗争，终于重新掌控了自己的心智...",
                choices: [
                    {
                        text: "改修正道功法",
                        nextStory: "switch_to_righteous",
                        effects: { power: 200, wisdom: 2, age: 10 }
                    },
                    {
                        text: "继续谨慎修炼邪功",
                        nextStory: "cautious_evil_path",
                        effects: { power: 150, age: 5 }
                    }
                ]
            },
            
            "fight_corruption": {
                text: "您拼死抵抗邪功的侵蚀，这是一场关乎灵魂的战斗...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "corruption_victory",
                        effects: { power: 300, wisdom: 3 }
                    },
                    {
                        probability: 0.4,
                        result: "corruption_struggle",
                        effects: { power: 150, damage: 40 }
                    },
                    {
                        probability: 0.2,
                        result: "corruption_defeat",
                        effects: { death: "心魔入侵，神智尽失" }
                    }
                ]
            },
            
            "seek_elder_help": {
                text: "您向谷中长老求助，长老传授您抵御邪功反噬的秘法...",
                choices: [
                    {
                        text: "学习秘法",
                        nextStory: "stabilize_mind",
                        effects: { wisdom: 2, age: 3 }
                    },
                    {
                        text: "请求改修其他功法",
                        nextStory: "switch_to_righteous",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "surrender_to_evil": {
                text: "您放弃抵抗，任由邪功控制心智。从此您成为了邪功的傀儡...",
                choices: [
                    {
                        text: "完全堕落",
                        nextStory: "demon_lord_path",
                        effects: { power: 1000 }
                    }
                ]
            },
            
            "valley_senior_disciple": {
                text: "您在幽冥谷中地位提升，成为了资深弟子。虽然修炼邪功，但您保持了本心...",
                choices: [
                    {
                        text: "继续在谷中修炼",
                        nextStory: "evil_sect_missions",
                        effects: { power: 400, age: 10 }
                    },
                    {
                        text: "离开幽冥谷",
                        nextStory: "leave_evil_sect",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "switch_to_righteous": {
                text: "您放弃邪道功法，改修正道心法。虽然修为倒退，但心境更加清明...",
                choices: [
                    {
                        text: "加入正道宗门",
                        nextStory: "qingyun_sect",
                        effects: { power: 200, wisdom: 3, age: 8 }
                    },
                    {
                        text: "独自修炼正道功法",
                        nextStory: "self_study",
                        effects: { power: 150, age: 5 }
                    }
                ]
            },
            
            "create_balanced_method": {
                text: "您融合正邪两道精华，创立了独特的平衡修炼法。这条前无古人的道路充满挑战...",
                choices: [
                    {
                        text: "完善平衡功法",
                        nextStory: "perfect_balance_method",
                        effects: { power: 800, wisdom: 5, age: 20 }
                    },
                    {
                        text: "传授他人",
                        nextStory: "establish_sect",
                        effects: { wisdom: 3, age: 10 }
                    }
                ]
            },
            
            "evil_sect_missions": {
                text: "您执行幽冥谷的各种任务，在邪道中声名渐起...",
                choices: [
                    {
                        text: "接受更危险的任务",
                        nextStory: "dangerous_evil_mission",
                        effects: { power: 300, age: 5 },
                        riskLevel: "high"
                    },
                    {
                        text: "稳步完成常规任务",
                        nextStory: "focus_evil_training",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "focus_evil_training": {
                text: "您专注于邪功修炼，实力稳步提升，在谷中地位日益重要...",
                choices: [
                    {
                        text: "挑战谷主之位",
                        nextStory: "challenge_valley_master",
                        effects: { power: 500, age: 15 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "继续潜心修炼",
                        nextStory: "valley_senior_disciple",
                        effects: { power: 400, age: 10 }
                    }
                ]
            },
            
            "establish_cultivation_site": {
                text: "您选择了一处风景优美、灵气充沛的地方，建立了自己的修炼场所...",
                choices: [
                    {
                        text: "专心修炼",
                        nextStory: "hermit_cultivation",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "收徒传艺",
                        nextStory: "master_teacher",
                        effects: { wisdom: 3, age: 10 }
                    },
                    {
                        text: "继续游历",
                        nextStory: "world_travel",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "vigil_three_days": {
                text: "您为前辈守孝三日，这段时间的反思让您对修炼有了更深的领悟...",
                autoAction: () => {
                    const result = "功德加身，修炼天赋再次提升！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "继续修炼之路",
                        nextStory: "continue_cultivation_journey",
                        effects: { power: 150, wisdom: 2 }
                    }
                ]
            },
            
            "continue_cultivation_journey": {
                text: "告别前辈后，您继续踏上修炼之路。前辈的教诲将伴随您一生...",
                choices: [
                    {
                        text: "寻找修仙宗门",
                        nextStory: "seek_sect",
                        effects: { age: 3 }
                    },
                    {
                        text: "独自修炼",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 200, age: 10 }
                    }
                ]
            },
            
            "guided_cultivation": {
                text: "在前辈的指导下，您的修炼进展神速，避免了许多弯路...",
                choices: [
                    {
                        text: "继续接受指导",
                        nextStory: "formal_apprenticeship",
                        effects: { power: 300, wisdom: 2, age: 8 }
                    },
                    {
                        text: "独立修炼",
                        nextStory: "independent_cultivation",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "innovative_cultivation": {
                text: "您融会贯通各种心得，创新出独特的修炼方法...",
                choices: [
                    {
                        text: "完善创新方法",
                        nextStory: "create_cultivation_method",
                        effects: { power: 400, wisdom: 3, age: 10 }
                    },
                    {
                        text: "回归传统修炼",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 250, age: 5 }
                    }
                ]
            },
            
            "spirit_spring_cultivation": {
                text: "在灵泉边修炼，纯净的灵气让您的进步比平时快了数倍...",
                choices: [
                    {
                        text: "长期在此修炼",
                        nextStory: "spirit_spring_hermit",
                        effects: { power: 500, age: 20 }
                    },
                    {
                        text: "寻找更好的地方",
                        nextStory: "continue_searching",
                        effects: { power: 200, age: 3 }
                    }
                ]
            },
            
            "continue_searching": {
                text: "您继续寻找更好的修炼环境，最终发现了一处古代修士的洞府...",
                choices: [
                    {
                        text: "进入古代洞府",
                        nextStory: "ancient_cave_exploration",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "返回灵泉",
                        nextStory: "return_to_cave",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "return_to_cave": {
                text: "您重新回到最初发现的洞穴，这里已经成为您修炼的根据地...",
                choices: [
                    {
                        text: "在洞穴中定居",
                        nextStory: "cave_hermit_life",
                        effects: { power: 400, age: 25 }
                    },
                    {
                        text: "继续探索",
                        nextStory: "deeper_cave_exploration",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "foundation_breakthrough": {
                text: "您的根基已经足够扎实，开始尝试突破到筑基期...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.6,
                        result: "foundation_success",
                        effects: { power: 800 }
                    },
                    {
                        probability: 0.3,
                        result: "foundation_partial",
                        effects: { power: 400, damage: 20 }
                    },
                    {
                        probability: 0.1,
                        result: "foundation_failure",
                        effects: { damage: 50 }
                    }
                ]
            },
            
            "further_consolidation": {
                text: "您继续稳固根基，虽然进展缓慢但非常扎实...",
                choices: [
                    {
                        text: "尝试突破",
                        nextStory: "foundation_breakthrough",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "继续巩固",
                        nextStory: "perfect_foundation",
                        effects: { power: 150, age: 8 }
                    }
                ]
            },
            
            "consume_spirit_fruit": {
                text: "您服用了灵果，强大的药力在体内爆发...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "spirit_fruit_great_effect",
                        effects: { power: 400 }
                    },
                    {
                        probability: 0.4,
                        result: "spirit_fruit_normal_effect",
                        effects: { power: 250, damage: 10 }
                    },
                    {
                        probability: 0.1,
                        result: "spirit_fruit_overdose",
                        effects: { damage: 60 }
                    }
                ]
            },
            
            // 补充剩余的67个缺失节点
            "study_spirit_fruit": {
                text: "您仔细研究灵果的药性，发现了更好的使用方法...",
                choices: [
                    {
                        text: "炼制丹药",
                        nextStory: "refine_spirit_pill",
                        effects: { power: 300, wisdom: 2, age: 3 }
                    },
                    {
                        text: "直接服用",
                        nextStory: "consume_spirit_fruit",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "save_spirit_fruit": {
                text: "您将灵果妥善保存，留待关键时刻使用...",
                choices: [
                    {
                        text: "继续寻找更多灵药",
                        nextStory: "herb_hunting",
                        effects: { age: 5 }
                    },
                    {
                        text: "返回修炼",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 100, age: 2 }
                    }
                ]
            },
            
            "left_passage": {
                text: "您选择了左边的通道，这里似乎通向魔窟的宝库...",
                choices: [
                    {
                        text: "探索宝库",
                        nextStory: "demon_treasury",
                        effects: { power: 100, age: 2 }
                    },
                    {
                        text: "继续前进",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 50 }
                    }
                ]
            },
            
            "right_passage": {
                text: "您选择了右边的通道，这里直通魔窟深处...",
                choices: [
                    {
                        text: "直接前往深层",
                        nextStory: "deep_cave_entry",
                        effects: { power: 150, age: 1 }
                    },
                    {
                        text: "谨慎前进",
                        nextStory: "middle_cave_exploration",
                        effects: { wisdom: 1, age: 1 }
                    }
                ]
            },
            
            "observe_passages": {
                text: "您仔细观察两条通道，发现左边有宝光闪烁，右边传来战斗声...",
                choices: [
                    {
                        text: "前往宝光闪烁的左通道",
                        nextStory: "left_passage",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "前往有战斗声的右通道",
                        nextStory: "right_passage",
                        effects: { courage: 1 }
                    }
                ]
            },
            
            "interrupt_blood_ritual": {
                text: "您冲入仪式现场阻止血祭！邪修们措手不及，仪式被彻底破坏...",
                choices: [
                    {
                        text: "趁乱击败邪修",
                        nextStory: "stop_ritual",
                        effects: { power: 300 }
                    },
                    {
                        text: "立即撤退",
                        nextStory: "tactical_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "wait_for_opportunity": {
                text: "您耐心等待最佳时机。当邪修们最专注于仪式时，您发动了致命一击...",
                choices: [
                    {
                        text: "全力攻击",
                        nextStory: "critical_moment_strike",
                        effects: { power: 400 }
                    }
                ]
            },
            
            "middle_cave_exploration": {
                text: "您进入魔窟中层，这里的环境更加险恶，邪恶气息浓重...",
                choices: [
                    {
                        text: "快速通过",
                        nextStory: "deep_cave_entry",
                        effects: { power: 100, age: 1 }
                    },
                    {
                        text: "仔细探索",
                        nextStory: "survey_middle_cave",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "survey_middle_cave": {
                text: "您仔细勘察中层结构，发现了几个重要的密室和通道...",
                choices: [
                    {
                        text: "探索密室",
                        nextStory: "secret_chamber_exploration",
                        effects: { power: 150, age: 2 }
                    },
                    {
                        text: "继续前往深层",
                        nextStory: "deep_cave_entry",
                        effects: { power: 80 }
                    }
                ]
            },
            
            "drainage_entry": {
                text: "通过排水道进入，虽然路线曲折但避开了大部分危险...",
                choices: [
                    {
                        text: "继续通过排水系统",
                        nextStory: "middle_cave_prepared",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "consume_recovery_pills": {
                text: "您服用了恢复丹药，体力和真气迅速恢复...",
                choices: [
                    {
                        text: "立即深入探索",
                        nextStory: "middle_cave_prepared",
                        effects: { power: 100 }
                    }
                ]
            },
            
            "middle_cave_prepared": {
                text: "做好充分准备后，您信心满满地进入魔窟中层...",
                choices: [
                    {
                        text: "直奔深层核心",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200 }
                    },
                    {
                        text: "先清理中层威胁",
                        nextStory: "clear_middle_cave",
                        effects: { power: 150, age: 3 }
                    }
                ]
            },
            
            "mass_rescue": {
                text: "您救出了所有被囚禁的村民，虽然引起了一些骚动...",
                choices: [
                    {
                        text: "护送村民逃离",
                        nextStory: "escort_villagers",
                        effects: { wisdom: 3, age: 2 }
                    },
                    {
                        text: "安置村民后继续任务",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 100, age: 1 }
                    }
                ]
            },
            
            "selective_rescue": {
                text: "您选择性地救出了部分村民，在不惊动守卫的情况下完成救援...",
                choices: [
                    {
                        text: "继续深入魔窟",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 80 }
                    }
                ]
            },
            
            "mark_prison_location": {
                text: "您标记了监牢位置，准备完成主要任务后再来救人...",
                choices: [
                    {
                        text: "继续主要任务",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "full_recovery_action": {
                text: "完全恢复后，您以最佳状态继续行动...",
                choices: [
                    {
                        text: "继续深入魔窟",
                        nextStory: "middle_cave_prepared",
                        effects: { power: 150 }
                    }
                ]
            },
            
            "quick_patch_continue": {
                text: "简单包扎后您继续前进，虽有小伤但不影响行动...",
                choices: [
                    {
                        text: "继续探索",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 80 }
                    }
                ]
            },
            
            "report_to_sect": {
                text: "您向宗门汇报了魔窟的情况，宗门决定派遣更多人手...",
                choices: [
                    {
                        text: "等待支援后再进攻",
                        nextStory: "sect_reinforcement",
                        effects: { age: 5 }
                    },
                    {
                        text: "独自完成任务",
                        nextStory: "demon_cave_solo",
                        effects: { power: 100 }
                    }
                ]
            },
            
            "better_preparation": {
                text: "您花时间做了更充分的准备，收集装备和情报...",
                choices: [
                    {
                        text: "重新挑战魔窟",
                        nextStory: "demon_cave_solo",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "critical_moment_strike": {
                text: "您在关键时刻发动攻击，取得了巨大优势...",
                choices: [
                    {
                        text: "继续进攻",
                        nextStory: "ritual_heroic_victory",
                        effects: { power: 300 }
                    }
                ]
            },
            
            "post_ritual_ambush": {
                text: "仪式完成后，您趁邪修放松警惕时发动偷袭...",
                choices: [
                    {
                        text: "全力攻击",
                        nextStory: "stop_ritual",
                        effects: { power: 200 }
                    }
                ]
            },
            
            "organize_spoils": {
                text: "您整理战利品，获得了许多有用的物品和功法...",
                choices: [
                    {
                        text: "继续前往深层",
                        nextStory: "deep_cave_entry",
                        effects: { power: 300 }
                    }
                ]
            },
            
            "seek_thunder_weapon": {
                text: "您寻找雷属性法器，最终找到了一把雷击剑...",
                choices: [
                    {
                        text: "装备雷击剑挑战头领",
                        nextStory: "challenge_demon_lord",
                        effects: { power: 500 }
                    }
                ]
            },
            
            "learn_thunder_magic": {
                text: "您学习雷系法术，掌握了《雷霆万钧》神通...",
                choices: [
                    {
                        text: "用雷法对付头领",
                        nextStory: "exploit_weakness",
                        effects: { power: 400 }
                    }
                ]
            },
            
            "exploit_weakness": {
                text: "您利用头领害怕雷电的弱点，战斗变得容易许多...",
                choices: [
                    {
                        text: "一举击败头领",
                        nextStory: "demon_lord_victory",
                        effects: { power: 800 }
                    }
                ]
            },
            
            "refine_demon_sword": {
                text: "您冒险炼化魔剑，虽然过程危险但获得了强大力量...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "sword_perfect_refine",
                        effects: { power: 2000 }
                    },
                    {
                        probability: 0.4,
                        result: "sword_partial_refine",
                        effects: { power: 1200, damage: 30 }
                    },
                    {
                        probability: 0.3,
                        result: "sword_corruption",
                        effects: { death: "被魔剑吞噬心智" }
                    }
                ]
            },
            
            "seal_demon_sword": {
                text: "您将魔剑封印，虽然无法使用其全部威力，但避免了被腐蚀的风险...",
                choices: [
                    {
                        text: "带着封印的魔剑返回",
                        nextStory: "heroic_return",
                        effects: { power: 500, wisdom: 2 }
                    }
                ]
            },
            
            "destroy_demon_sword": {
                text: "您彻底销毁了魔剑，这个明智的选择为世间除去了一大祸害...",
                autoAction: () => {
                    const result = "您获得了巨大的功德，天道嘉奖！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "功德圆满返回",
                        nextStory: "heroic_return",
                        effects: { power: 800, wisdom: 5 }
                    }
                ]
            },
            
            "heroic_return": {
                text: "您成功完成任务，载誉归来！宗门上下对您刮目相看，您的英雄事迹传遍整个修仙界...",
                choices: [
                    {
                        text: "申请内门弟子",
                        nextStory: "inner_sect_application",
                        effects: { power: 300, age: 2 }
                    },
                    {
                        text: "继续外门修炼",
                        nextStory: "continue_outer_training",
                        effects: { power: 200, age: 1 }
                    }
                ]
            },
            
            // 宗门相关的剩余节点
            "inner_sect_application": {
                text: "由于您的出色表现，宗门立即批准了您的内门申请...",
                choices: [
                    {
                        text: "努力修炼内门功法",
                        nextStory: "inner_disciple_training",
                        effects: { power: 500, age: 10 }
                    }
                ]
            },
            
            "continue_outer_training": {
                text: "您选择继续在外门历练，虽然资源有限但自由度更高...",
                choices: [
                    {
                        text: "挑战更强的对手",
                        nextStory: "challenge_stronger_opponents",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "教导新入门弟子",
                        nextStory: "teach_newcomers",
                        effects: { wisdom: 3, age: 3 }
                    }
                ]
            },
            
            "challenge_stronger_opponents": {
                text: "您挑战门中的高手，在激烈的切磋中实力大增...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "challenge_victory",
                        effects: { power: 400 }
                    },
                    {
                        probability: 0.4,
                        result: "challenge_draw",
                        effects: { power: 250 }
                    },
                    {
                        probability: 0.2,
                        result: "challenge_defeat",
                        effects: { power: 150, damage: 30 }
                    }
                ]
            },
            
            "teach_newcomers": {
                text: "您教导新弟子，在传授经验的过程中自己也获得了感悟...",
                choices: [
                    {
                        text: "专心做师兄",
                        nextStory: "master_teacher",
                        effects: { wisdom: 5, age: 10 }
                    },
                    {
                        text: "平衡教导和修炼",
                        nextStory: "balanced_development",
                        effects: { power: 200, wisdom: 2, age: 5 }
                    }
                ]
            },
            
            "attempt_breakthrough": {
                text: "您尝试突破当前境界，这是修炼路上的重要关卡...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.5,
                        result: "breakthrough_success",
                        effects: { power: 600 }
                    },
                    {
                        probability: 0.3,
                        result: "breakthrough_partial",
                        effects: { power: 300, damage: 20 }
                    },
                    {
                        probability: 0.2,
                        result: "breakthrough_failure",
                        effects: { damage: 40 }
                    }
                ]
            },
            
            "accumulate_internal_power": {
                text: "您专注于积累内力，虽然进展缓慢但根基扎实...",
                choices: [
                    {
                        text: "继续积累",
                        nextStory: "deep_power_cultivation",
                        effects: { power: 400, age: 15 }
                    },
                    {
                        text: "尝试突破",
                        nextStory: "attempt_breakthrough",
                        effects: { power: 200, age: 3 }
                    }
                ]
            },
            
            "secret_home_cultivation": {
                text: "您在家中秘密修炼，虽然环境简陋但胜在安全...",
                choices: [
                    {
                        text: "告诉家人修炼之事",
                        nextStory: "tell_family",
                        effects: { age: 1 }
                    },
                    {
                        text: "继续保密",
                        nextStory: "continue_secret_cultivation",
                        effects: { power: 150, age: 8 }
                    }
                ]
            },
            
            "tell_family": {
                text: "您向家人坦白了修炼的事情，家人虽然担心但还是支持您...",
                choices: [
                    {
                        text: "带着家人祝福离家修炼",
                        nextStory: "blessed_departure",
                        effects: { power: 100, age: 2 }
                    },
                    {
                        text: "留在家中继续修炼",
                        nextStory: "family_supported_cultivation",
                        effects: { power: 120, age: 5 }
                    }
                ]
            },
            
            "find_cultivation_partner": {
                text: "您找到了志同道合的修炼伙伴，一起修炼进步更快...",
                choices: [
                    {
                        text: "结伴游历",
                        nextStory: "partner_adventure",
                        effects: { power: 200, age: 10 }
                    },
                    {
                        text: "共同加入宗门",
                        nextStory: "partner_sect_join",
                        effects: { power: 250, age: 8 }
                    }
                ]
            },
            
            "accelerated_cultivation": {
                text: "您采用激进的修炼方法，进步神速但也承担了风险...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "accelerated_success",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.4,
                        result: "accelerated_normal",
                        effects: { power: 300, damage: 20 }
                    },
                    {
                        probability: 0.3,
                        result: "accelerated_backlash",
                        effects: { power: 150, damage: 50 }
                    }
                ]
            },
            
            "steady_progress_cultivation": {
                text: "您选择稳步修炼，虽然慢但很安全，根基也很扎实...",
                choices: [
                    {
                        text: "继续稳步前进",
                        nextStory: "stable_cultivation_path",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "寻找加速方法",
                        nextStory: "seek_acceleration_method",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "village_elder_advice": {
                text: "村长告诉您修仙的危险和机遇，给了您许多宝贵建议...",
                choices: [
                    {
                        text: "听从建议谨慎修炼",
                        nextStory: "careful_cultivation",
                        effects: { power: 120, wisdom: 2, age: 3 }
                    },
                    {
                        text: "感谢建议但坚持己见",
                        nextStory: "independent_path",
                        effects: { power: 150, age: 2 }
                    }
                ]
            },
            
            "public_cultivation": {
                text: "您公开教授村民修炼方法，虽然大多数人天赋有限，但也有几人入门...",
                choices: [
                    {
                        text: "建立修炼学堂",
                        nextStory: "establish_teaching_school",
                        effects: { wisdom: 5, age: 10 }
                    },
                    {
                        text: "继续个人修炼",
                        nextStory: "return_personal_cultivation",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "create_cultivation_method": {
                text: "您融合各种经验，创造出独特的修炼方法，这将是您独有的修炼之道...",
                choices: [
                    {
                        text: "完善自创功法",
                        nextStory: "perfect_self_created_method",
                        effects: { power: 800, wisdom: 5, age: 20 }
                    },
                    {
                        text: "传授给他人",
                        nextStory: "teach_new_method",
                        effects: { wisdom: 3, age: 8 }
                    }
                ]
            },
            
            "deeper_cave_exploration": {
                text: "您探索洞穴更深处，发现了更加神秘的区域...",
                choices: [
                    {
                        text: "继续深入",
                        nextStory: "deepest_cave_secrets",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "在此建立修炼基地",
                        nextStory: "establish_cave_base",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "advanced_array_cultivation": {
                text: "您结合阵法知识进行修炼，这种独特的方法让您走上了与众不同的道路...",
                choices: [
                    {
                        text: "成为阵法大师",
                        nextStory: "become_array_grandmaster",
                        effects: { power: 600, wisdom: 8, age: 25 }
                    },
                    {
                        text: "平衡发展",
                        nextStory: "balanced_array_cultivation",
                        effects: { power: 400, wisdom: 3, age: 15 }
                    }
                ]
            },
            
            "refine_spirit_pill": {
                text: "您学会了炼丹术，炼制出的丹药大大提升了修炼效率...",
                choices: [
                    {
                        text: "专精炼丹一道",
                        nextStory: "master_alchemist_path",
                        effects: { power: 400, wisdom: 6, age: 20 }
                    },
                    {
                        text: "将炼丹作为辅助",
                        nextStory: "cultivation_with_alchemy",
                        effects: { power: 500, age: 10 }
                    }
                ]
            },
            
            "sect_networking": {
                text: "您在宗门中建立了广泛的人脉关系，这为您的修炼之路提供了许多便利...",
                choices: [
                    {
                        text: "利用人脉获取资源",
                        nextStory: "resource_acquisition",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "专心修炼不依赖他人",
                        nextStory: "independent_cultivation",
                        effects: { power: 250, age: 8 }
                    }
                ]
            },
            
            "deep_meditation": {
                text: "您进入深层冥想状态，对修炼和人生都有了更深的感悟...",
                choices: [
                    {
                        text: "继续冥想参悟",
                        nextStory: "enlightenment_path",
                        effects: { power: 600, wisdom: 8, age: 30 }
                    },
                    {
                        text: "结束冥想，实践感悟",
                        nextStory: "apply_insights",
                        effects: { power: 400, age: 5 }
                    }
                ]
            },
            
            "late_investigation": {
                text: "您出关后调查天象异常，发现机缘已经过去，但也获得了一些有用信息...",
                choices: [
                    {
                        text: "寻找下一个机缘",
                        nextStory: "seek_next_opportunity",
                        effects: { age: 10 }
                    },
                    {
                        text: "专心修炼等待时机",
                        nextStory: "patient_cultivation",
                        effects: { power: 200, age: 15 }
                    }
                ]
            },
            
            "sect_cultivation": {
                text: "您在宗门中继续修炼，享受着丰富的资源和系统的指导...",
                choices: [
                    {
                        text: "争取更高地位",
                        nextStory: "compete_for_position",
                        effects: { power: 400, age: 10 }
                    },
                    {
                        text: "低调修炼",
                        nextStory: "low_profile_cultivation",
                        effects: { power: 300, age: 8 }
                    }
                ]
            },
            
            "consolidate_gains": {
                text: "您花时间巩固之前的所有收获，虽然没有新的突破，但基础更加扎实...",
                choices: [
                    {
                        text: "寻求新的突破",
                        nextStory: "seek_new_breakthrough",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "继续巩固",
                        nextStory: "further_consolidation",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "master_teacher": {
                text: "您成为了一名德高望重的师父，虽然个人修为进展缓慢，但培养了许多优秀弟子...",
                choices: [
                    {
                        text: "专注教导弟子",
                        nextStory: "teaching_master_ending",
                        effects: { wisdom: 10, age: 50 }
                    },
                    {
                        text: "继续个人修炼",
                        nextStory: "sect_leader_cultivation", 
                        effects: { power: 1000, age: 30 }
                    }
                ]
            },
            
            // 添加47个缺失的故事节点
            "ancient_cave_exploration": {
                text: "您进入古代洞府，这里保存着远古修士的遗迹和宝藏...",
                choices: [
                    {
                        text: "探索洞府深处",
                        nextStory: "deepest_cave_secrets",
                        effects: { power: 400, age: 5 }
                    },
                    {
                        text: "获取表层宝物后离开",
                        nextStory: "gather_resources_leave",
                        effects: { power: 200, age: 2 }
                    }
                ]
            },
            
            "apply_insights": {
                text: "您将冥想中的感悟付诸实践，修炼境界大幅提升...",
                choices: [
                    {
                        text: "继续深入修炼",
                        nextStory: "enlightenment_path",
                        effects: { power: 800, age: 10 }
                    },
                    {
                        text: "传授感悟给他人",
                        nextStory: "teach_new_method",
                        effects: { wisdom: 5, age: 5 }
                    }
                ]
            },
            
            "ascension_preparation": {
                text: "您为飞升做最后的准备，积累足够的功德和修为...",
                choices: [
                    {
                        text: "完成准备，开始飞升",
                        nextStory: "ascend_to_immortal_realm",
                        effects: { power: 5000, age: 50 }
                    },
                    {
                        text: "继续积累",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 2000, age: 20 }
                    }
                ]
            },
            
            "balanced_array_cultivation": {
                text: "您在阵法修炼和传统功法之间找到了平衡...",
                choices: [
                    {
                        text: "创立新的修炼体系",
                        nextStory: "create_balanced_method",
                        effects: { power: 600, wisdom: 5, age: 15 }
                    },
                    {
                        text: "继续平衡发展",
                        nextStory: "stable_cultivation_path",
                        effects: { power: 400, age: 10 }
                    }
                ]
            },
            
            "balanced_development": {
                text: "您在教导和修炼之间找到了平衡，两方面都有所进步...",
                choices: [
                    {
                        text: "专注个人修炼",
                        nextStory: "independent_cultivation",
                        effects: { power: 300, age: 8 }
                    },
                    {
                        text: "专注教导弟子",
                        nextStory: "master_teacher",
                        effects: { wisdom: 5, age: 10 }
                    }
                ]
            },
            
            "become_array_grandmaster": {
                text: "您成为了阵法界的宗师，创立了多个传世阵法...",
                isEnding: true,
                endingType: "specialist"
            },
            
            "blessed_departure": {
                text: "带着家人的祝福，您踏上了修仙之路。这份温暖将伴随您一生...",
                choices: [
                    {
                        text: "加入修仙宗门",
                        nextStory: "seek_sect",
                        effects: { power: 150, age: 5 }
                    },
                    {
                        text: "独自修炼",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "cautious_approach": {
                text: "您谨慎观察古战场的情况，发现了更安全的获取灵药的方法...",
                choices: [
                    {
                        text: "安全获取灵药",
                        nextStory: "consume_spirit_fruit",
                        effects: { power: 250, wisdom: 1 }
                    },
                    {
                        text: "放弃灵药，寻找其他机缘",
                        nextStory: "seek_other_opportunities",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "cave_hermit_life": {
                text: "您在洞穴中过着隐居生活，专心修炼，与世无争...",
                isEnding: true,
                endingType: "hermit"
            },
            
            "challenge_valley_master": {
                text: "您挑战幽冥谷主之位，这将是一场生死决战...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.3,
                        result: "valley_master_victory",
                        effects: { power: 2000 }
                    },
                    {
                        probability: 0.4,
                        result: "valley_master_defeat",
                        effects: { damage: 80 }
                    },
                    {
                        probability: 0.3,
                        result: "valley_master_death",
                        effects: { death: "败于谷主之手" }
                    }
                ]
            },
            
            "compete_for_position": {
                text: "您在宗门中争取更高地位，通过各种试炼和比武证明自己...",
                choices: [
                    {
                        text: "成功获得长老之位",
                        nextStory: "sect_elder_position",
                        effects: { power: 800, age: 15 }
                    },
                    {
                        text: "保持现状，专心修炼",
                        nextStory: "low_profile_cultivation",
                        effects: { power: 400, age: 5 }
                    }
                ]
            },
            
            "continue_secret_cultivation": {
                text: "您继续在家中秘密修炼，经过多年努力，实力稳步提升...",
                choices: [
                    {
                        text: "出山寻找更大机缘",
                        nextStory: "seek_sect",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "继续隐居修炼",
                        nextStory: "hermit_cultivation",
                        effects: { power: 300, age: 20 }
                    }
                ]
            },
            
            "cultivation_with_alchemy": {
                text: "您将炼丹术作为修炼的辅助，大大提升了修炼效率...",
                choices: [
                    {
                        text: "尝试突破更高境界",
                        nextStory: "attempt_golden_core",
                        effects: { power: 800, age: 10 }
                    },
                    {
                        text: "继续稳步提升",
                        nextStory: "stable_cultivation_path",
                        effects: { power: 500, age: 15 }
                    }
                ]
            },
            
            "dangerous_evil_mission": {
                text: "您接受了极其危险的邪道任务，这将考验您的实力和心性...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.4,
                        result: "evil_mission_success",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.4,
                        result: "evil_mission_corruption",
                        effects: { power: 300, damage: 40 }
                    },
                    {
                        probability: 0.2,
                        result: "evil_mission_death",
                        effects: { death: "任务失败而死" }
                    }
                ]
            },
            
            "deep_power_cultivation": {
                text: "您专注于内力的深度修炼，虽然进展缓慢但根基异常扎实...",
                choices: [
                    {
                        text: "尝试突破筑基期",
                        nextStory: "foundation_breakthrough",
                        effects: { power: 400, age: 10 }
                    },
                    {
                        text: "继续积累内力",
                        nextStory: "perfect_foundation",
                        effects: { power: 300, age: 15 }
                    }
                ]
            },
            
            "deepest_cave_secrets": {
                text: "您发现了洞穴最深处的秘密，这里隐藏着远古修士的终极传承...",
                choices: [
                    {
                        text: "获得终极传承",
                        nextStory: "ultimate_inheritance",
                        effects: { power: 3000, age: 5 }
                    },
                    {
                        text: "谨慎研究后再决定",
                        nextStory: "study_ultimate_secret",
                        effects: { wisdom: 3, age: 2 }
                    }
                ]
            },
            
            "demon_lord_victory": {
                text: "您成功击败了邪修头领，获得了巨大的修为提升和珍贵宝物...",
                choices: [
                    {
                        text: "搜刮魔窟宝物",
                        nextStory: "obtain_demon_treasure",
                        effects: { power: 800 }
                    },
                    {
                        text: "立即返回宗门",
                        nextStory: "heroic_return",
                        effects: { power: 500, age: 1 }
                    }
                ]
            },
            
            "enlightenment_path": {
                text: "您进入了悟道状态，对天地大道有了更深的理解...",
                isEnding: true,
                endingType: "transcendent"
            },
            
            "escort_villagers": {
                text: "您护送村民安全离开魔窟，这份善举为您积累了功德...",
                autoAction: () => {
                    const result = "您获得了功德加持，修炼天赋提升！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "继续完成任务",
                        nextStory: "middle_cave_exploration",
                        effects: { power: 150, wisdom: 2 }
                    }
                ]
            },
            
            "establish_cave_base": {
                text: "您在洞穴深处建立了修炼基地，这里将成为您的专属修炼圣地...",
                choices: [
                    {
                        text: "专心修炼",
                        nextStory: "cave_hermit_life",
                        effects: { power: 400, age: 25 }
                    },
                    {
                        text: "收徒传艺",
                        nextStory: "master_teacher",
                        effects: { wisdom: 5, age: 15 }
                    }
                ]
            },
            
            "establish_teaching_school": {
                text: "您建立了修炼学堂，传授基础功法给有缘人...",
                choices: [
                    {
                        text: "专心教学",
                        nextStory: "teaching_master_ending",
                        effects: { wisdom: 10, age: 30 }
                    },
                    {
                        text: "继续个人修炼",
                        nextStory: "independent_cultivation",
                        effects: { power: 300, age: 10 }
                    }
                ]
            },
            
            "extended_cultivation": {
                text: "您继续修炼二十年，积累了更加深厚的修为和道心...",
                choices: [
                    {
                        text: "渡化神天劫",
                        nextStory: "face_heavenly_tribulation",
                        effects: { power: 3000 }
                    },
                    {
                        text: "继续积累",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 2000, age: 10 }
                    }
                ]
            },
            
            "family_supported_cultivation": {
                text: "在家人的支持下，您的修炼更加安心，虽然进展不快但很稳定...",
                choices: [
                    {
                        text: "离家寻找更大机缘",
                        nextStory: "blessed_departure",
                        effects: { power: 150, age: 3 }
                    },
                    {
                        text: "继续在家修炼",
                        nextStory: "hermit_cultivation",
                        effects: { power: 200, age: 15 }
                    }
                ]
            },
            
            "formal_apprenticeship": {
                text: "您正式拜师学艺，在师父的悉心指导下，修炼进展神速...",
                choices: [
                    {
                        text: "完成学习后下山历练",
                        nextStory: "master_technique_adventure",
                        effects: { power: 400, age: 15 }
                    },
                    {
                        text: "继续深造",
                        nextStory: "advanced_training",
                        effects: { power: 600, age: 20 }
                    }
                ]
            },
            
            "herb_hunting": {
                text: "您四处寻找珍贵灵药，经过长期努力收集了不少宝贵药材...",
                choices: [
                    {
                        text: "炼制成丹药",
                        nextStory: "refine_spirit_pill",
                        effects: { power: 300, age: 8 }
                    },
                    {
                        text: "保存起来备用",
                        nextStory: "save_spirit_fruit",
                        effects: { power: 100, age: 2 }
                    }
                ]
            },
            
            "hermit_cultivation": {
                text: "您选择了隐居修炼的道路，远离世俗的纷扰，专心提升境界...",
                isEnding: true,
                endingType: "hermit"
            },
            
            "independent_cultivation": {
                text: "您选择独立修炼，不依赖任何宗门或师父，走出了自己的修炼之路...",
                choices: [
                    {
                        text: "继续独修",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 300, age: 15 }
                    },
                    {
                        text: "传授他人",
                        nextStory: "master_teacher",
                        effects: { wisdom: 3, age: 8 }
                    }
                ]
            },
            
            "independent_path": {
                text: "您坚持走自己的修炼道路，虽然孤独但也获得了独特的感悟...",
                choices: [
                    {
                        text: "专心独修",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 250, age: 12 }
                    },
                    {
                        text: "寻找志同道合者",
                        nextStory: "find_cultivation_partner",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "low_profile_cultivation": {
                text: "您选择低调修炼，不争名夺利，专心提升自己的境界...",
                choices: [
                    {
                        text: "继续低调发展",
                        nextStory: "stable_cultivation_path",
                        effects: { power: 400, age: 12 }
                    },
                    {
                        text: "适时展现实力",
                        nextStory: "compete_for_position",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "master_alchemist_path": {
                text: "您专精炼丹一道，成为了修仙界著名的炼丹大师...",
                isEnding: true,
                endingType: "specialist"
            },
            
            "partner_adventure": {
                text: "您与修炼伙伴一起游历天下，在相互扶持中共同成长...",
                choices: [
                    {
                        text: "继续合作修炼",
                        nextStory: "partner_sect_join",
                        effects: { power: 300, age: 8 }
                    },
                    {
                        text: "各自发展",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "partner_sect_join": {
                text: "您与伙伴一起加入了修仙宗门，在宗门中继续深造...",
                choices: [
                    {
                        text: "专心宗门修炼",
                        nextStory: "sect_cultivation",
                        effects: { power: 400, age: 10 }
                    },
                    {
                        text: "外出历练",
                        nextStory: "world_travel",
                        effects: { power: 300, age: 8 }
                    }
                ]
            },
            
            "patient_cultivation": {
                text: "您耐心等待时机，专心修炼，虽然错过了一些机缘，但根基更加扎实...",
                choices: [
                    {
                        text: "继续等待更好机会",
                        nextStory: "seek_next_opportunity",
                        effects: { power: 200, age: 10 }
                    },
                    {
                        text: "主动寻找机缘",
                        nextStory: "seek_immortal_fate",
                        effects: { power: 300, age: 8 }
                    }
                ]
            },
            
            "perfect_balance_method": {
                text: "您完善了正邪并济的修炼法，创立了前所未有的修炼体系...",
                isEnding: true,
                endingType: "innovative"
            },
            
            "perfect_foundation": {
                text: "您的根基达到了完美状态，为将来的突破奠定了坚实基础...",
                choices: [
                    {
                        text: "尝试突破筑基期",
                        nextStory: "foundation_breakthrough",
                        effects: { power: 500, age: 5 }
                    },
                    {
                        text: "寻找更高级功法",
                        nextStory: "seek_advanced_technique",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "perfect_self_created_method": {
                text: "您完善了自创的修炼方法，这套功法将成为您独有的修仙之道...",
                isEnding: true,
                endingType: "innovative"
            },
            
            "resource_acquisition": {
                text: "通过人脉关系，您获得了大量修炼资源，实力快速提升...",
                choices: [
                    {
                        text: "继续利用资源优势",
                        nextStory: "accelerated_cultivation",
                        effects: { power: 400, age: 5 }
                    },
                    {
                        text: "回报他人恩情",
                        nextStory: "teach_newcomers",
                        effects: { wisdom: 3, age: 3 }
                    }
                ]
            },
            
            "return_personal_cultivation": {
                text: "您重新专注于个人修炼，离开了教学工作...",
                choices: [
                    {
                        text: "专心闭关修炼",
                        nextStory: "deep_meditation",
                        effects: { power: 400, age: 15 }
                    },
                    {
                        text: "外出寻找机缘",
                        nextStory: "world_travel",
                        effects: { power: 250, age: 8 }
                    }
                ]
            },
            
            "risky_spirit_herb": {
                text: "您冒险获取灵药，虽然遇到了危险但成功得到了珍贵的药材...",
                randomEvent: true,
                outcomes: [
                    {
                        probability: 0.6,
                        result: "herb_great_success",
                        effects: { power: 400 }
                    },
                    {
                        probability: 0.3,
                        result: "herb_partial_success",
                        effects: { power: 200, damage: 20 }
                    },
                    {
                        probability: 0.1,
                        result: "herb_failure",
                        effects: { damage: 50 }
                    }
                ]
            },
            
            "herb_great_success": {
                text: "您成功获得了极品灵药！这株千年灵芝蕴含着巨大的药力，不仅提升了您的修为，还改善了您的体质...",
                choices: [
                    {
                        text: "立即炼化药力",
                        nextStory: "consume_spirit_fruit",
                        effects: { power: 200 }
                    },
                    {
                        text: "将灵药炼制成丹",
                        nextStory: "refine_spirit_pill",
                        effects: { power: 100, wisdom: 1, age: 2 }
                    },
                    {
                        text: "保存起来以备后用",
                        nextStory: "save_spirit_fruit",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "herb_partial_success": {
                text: "您获得了灵药，但在过程中受了些伤。虽然有收获，但也付出了代价...",
                choices: [
                    {
                        text: "立即服用灵药疗伤",
                        nextStory: "medicated_cultivation",
                        effects: { power: 150 }
                    },
                    {
                        text: "先疗伤再处理灵药",
                        nextStory: "heal_injuries",
                        effects: { age: 2 }
                    },
                    {
                        text: "忍痛继续寻找机缘",
                        nextStory: "herb_hunting",
                        effects: { power: 100, age: 1 }
                    }
                ]
            },
            
            "herb_failure": {
                text: "您没能获得灵药，反而被守护灵药的妖兽重伤。看来有些机缘需要足够的实力才能获得...",
                choices: [
                    {
                        text: "立即撤退疗伤",
                        nextStory: "emergency_healing",
                        effects: { age: 5 }
                    },
                    {
                        text: "尝试与妖兽和解",
                        nextStory: "negotiate_with_beast",
                        effects: { wisdom: 1, age: 1 }
                    },
                    {
                        text: "强行再次尝试",
                        nextStory: "risky_spirit_herb",
                        effects: { power: 50 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "negotiate_with_beast": {
                text: "您尝试与守护灵药的妖兽沟通，发现它只是在保护自己的栖息地...",
                choices: [
                    {
                        text: "承诺不再打扰，和平离开",
                        nextStory: "peaceful_retreat",
                        effects: { wisdom: 2, age: 1 }
                    },
                    {
                        text: "提出交换条件",
                        nextStory: "beast_negotiation",
                        effects: { wisdom: 1, age: 2 }
                    }
                ]
            },
            
            "peaceful_retreat": {
                text: "您和平地离开了妖兽的领地，虽然没有得到灵药，但也避免了更大的伤亡...",
                choices: [
                    {
                        text: "寻找其他机缘",
                        nextStory: "seek_other_opportunities",
                        effects: { age: 2 }
                    },
                    {
                        text: "返回修炼",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 100, age: 3 }
                    }
                ]
            },
            
            "beast_negotiation": {
                text: "经过一番交流，妖兽同意用一些普通灵药与您交换人类的丹药...",
                choices: [
                    {
                        text: "同意交换",
                        nextStory: "herb_trade_success",
                        effects: { power: 150, wisdom: 1 }
                    },
                    {
                        text: "拒绝交换",
                        nextStory: "peaceful_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "herb_trade_success": {
                text: "交换成功！虽然得到的不是最好的灵药，但这次和平的交易让您学到了很多...",
                choices: [
                    {
                        text: "继续探索",
                        nextStory: "herb_hunting",
                        effects: { power: 100, age: 2 }
                    },
                    {
                        text: "返回修炼",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 150, age: 3 }
                    }
                ]
            },
            
            "secret_chamber_exploration": {
                text: "您探索了魔窟的密室，发现了许多珍贵的功法和宝物...",
                choices: [
                    {
                        text: "收集所有宝物",
                        nextStory: "organize_spoils",
                        effects: { power: 200, age: 2 }
                    },
                    {
                        text: "继续探索深层",
                        nextStory: "deep_cave_entry",
                        effects: { power: 100, age: 1 }
                    }
                ]
            },
            
            "sect_leader_cultivation": {
                text: "作为宗门领袖，您在管理宗门的同时继续个人修炼...",
                choices: [
                    {
                        text: "专注宗门发展",
                        nextStory: "establish_sect",
                        effects: { wisdom: 5, age: 20 }
                    },
                    {
                        text: "专注个人修炼",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 1500, age: 30 }
                    }
                ]
            },
            
            "sect_reinforcement": {
                text: "宗门派遣了增援，您们组成强大的队伍重新进攻魔窟...",
                choices: [
                    {
                        text: "带队进攻魔窟",
                        nextStory: "demon_cave_team",
                        effects: { power: 300, age: 2 }
                    },
                    {
                        text: "作为副手协助",
                        nextStory: "team_missions",
                        effects: { power: 200, age: 1 }
                    }
                ]
            },
            
            "seek_acceleration_method": {
                text: "您寻找加速修炼的方法，最终找到了一套特殊的修炼技巧...",
                choices: [
                    {
                        text: "立即使用新方法",
                        nextStory: "accelerated_cultivation",
                        effects: { power: 300, age: 3 },
                        riskLevel: "medium"
                    },
                    {
                        text: "谨慎验证后使用",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "seek_new_breakthrough": {
                text: "您寻找新的突破机会，最终发现了一处秘境...",
                choices: [
                    {
                        text: "进入秘境探索",
                        nextStory: "ancient_cave_exploration",
                        effects: { power: 200, age: 3 }
                    },
                    {
                        text: "继续寻找其他机会",
                        nextStory: "seek_next_opportunity",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "seek_next_opportunity": {
                text: "您继续寻找修炼机缘，最终找到了一位隐世高人...",
                choices: [
                    {
                        text: "拜师求教",
                        nextStory: "formal_apprenticeship",
                        effects: { power: 300, age: 10 }
                    },
                    {
                        text: "继续独自修炼",
                        nextStory: "solo_cultivation_path",
                        effects: { power: 200, age: 8 }
                    }
                ]
            },
            
            "spirit_spring_hermit": {
                text: "您在灵泉边隐居修炼，度过了宁静而充实的修仙生涯...",
                isEnding: true,
                endingType: "hermit"
            },
            
            "stable_cultivation_path": {
                text: "您走上了稳定的修炼道路，虽然进展不快但很安全...",
                choices: [
                    {
                        text: "继续稳步前进",
                        nextStory: "peaceful_cultivation",
                        effects: { power: 300, age: 20 }
                    },
                    {
                        text: "寻求突破",
                        nextStory: "seek_breakthrough_chance",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "teach_new_method": {
                text: "您传授自创的修炼方法给他人，虽然耗费精力但也获得了教学的快乐...",
                isEnding: true,
                endingType: "teacher"
            },
            
            // 添加结局节点
            "teaching_master_ending": {
                text: "您成为了一位伟大的师父，培养了无数优秀弟子，虽然个人修为不是最高，但您的智慧和品德却受到所有人的尊敬。",
                isEnding: true,
                endingType: "teacher"
            },
            
            // 补充最后三个缺失的节点
            "sect_elder_position": {
                text: "您成功获得了宗门长老之位，拥有了更高的地位和更多的资源。作为长老，您需要在管理宗门事务和个人修炼之间找到平衡...",
                choices: [
                    {
                        text: "专心管理宗门事务",
                        nextStory: "sect_leader_cultivation",
                        effects: { wisdom: 3, age: 10 }
                    },
                    {
                        text: "利用资源专心修炼",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 1000, age: 20 }
                    },
                    {
                        text: "平衡发展两方面",
                        nextStory: "balanced_development",
                        effects: { power: 500, wisdom: 2, age: 15 }
                    }
                ]
            },
            
            "study_ultimate_secret": {
                text: "您谨慎地研究洞穴最深处的终极秘密，发现这里隐藏着一位远古仙人的完整传承。这份传承包含了从凡人到仙人的完整修炼之路...",
                choices: [
                    {
                        text: "接受完整的仙人传承",
                        nextStory: "ultimate_inheritance",
                        effects: { power: 2000, wisdom: 5, age: 3 }
                    },
                    {
                        text: "只学习其中的基础部分",
                        nextStory: "ancient_technique_study",
                        effects: { power: 800, wisdom: 2, age: 5 }
                    },
                    {
                        text: "将秘密封存，以免外泄",
                        nextStory: "hermit_cultivation",
                        effects: { wisdom: 3, age: 2 }
                    }
                ]
            },
            
            "ultimate_inheritance": {
                text: "您获得了远古仙人的完整传承！这份传承不仅包含了绝世功法，还有仙人对天道的感悟和飞升的秘密。您的修炼天赋和境界都得到了质的飞跃...",
                autoAction: () => {
                    const result = "您获得了仙人传承，修为暴涨，已经接近飞升的门槛！";
                    // 应用效果并检查突破
                    gameEngine.applyEffects({}, true);
                    return result;
                },
                choices: [
                    {
                        text: "立即尝试飞升",
                        nextStory: "ascend_to_immortal_realm",
                        effects: { power: 5000 }
                    },
                    {
                        text: "继续修炼稳固境界",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 3000, age: 50 }
                    },
                    {
                        text: "传承给后人",
                        nextStory: "establish_sect",
                        effects: { wisdom: 10, age: 30 }
                    }
                ]
            },
            
            // 补齐缺失的randomEvent result节点
            "bleeding_death": {
                text: "伤势过重，您失血过多而死。修仙路上充满危险，一步不慎就会万劫不复...",
                isEnding: true,
                endingType: "death"
            },
            
            "dangerous_situation": {
                text: "您陷入了极其危险的境地，虽然暂时保住了性命，但处境艰难...",
                choices: [
                    {
                        text: "拼死一搏",
                        nextStory: "heroic_advance",
                        effects: { power: 200 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "寻找逃脱机会",
                        nextStory: "tactical_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "sabotage_partial": {
                text: "您的破坏行动部分成功，虽然没有完全阻止仪式，但也造成了一定干扰...",
                choices: [
                    {
                        text: "继续破坏",
                        nextStory: "stop_ritual",
                        effects: { power: 100 }
                    },
                    {
                        text: "立即撤退",
                        nextStory: "tactical_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "tournament_good_showing": {
                text: "虽然没有获得第一，但您在比武中表现不俗，获得了同门的认可...",
                choices: [
                    {
                        text: "继续努力修炼",
                        nextStory: "combat_training",
                        effects: { power: 200, age: 3 }
                    },
                    {
                        text: "专心内功修炼",
                        nextStory: "internal_cultivation",
                        effects: { power: 250, age: 5 }
                    }
                ]
            },
            
            "tournament_injury": {
                text: "比武中您受了重伤，需要时间恢复...",
                choices: [
                    {
                        text: "专心疗伤",
                        nextStory: "recovery_period",
                        effects: { age: 5 }
                    },
                    {
                        text: "边疗伤边修炼",
                        nextStory: "healing_cultivation",
                        effects: { power: 100, age: 8 }
                    }
                ]
            },
            
            "team_success": {
                text: "团队任务成功完成！虽然收获要分享，但积累了宝贵的团队作战经验...",
                choices: [
                    {
                        text: "继续团队任务",
                        nextStory: "team_missions",
                        effects: { power: 300, age: 5 }
                    },
                    {
                        text: "申请独立任务",
                        nextStory: "solo_missions",
                        effects: { power: 200, age: 3 }
                    }
                ]
            },
            
            "team_conflict": {
                text: "团队内部出现了分歧和冲突，虽然任务完成了但过程并不愉快...",
                choices: [
                    {
                        text: "继续团队合作",
                        nextStory: "team_missions",
                        effects: { power: 150, age: 3 }
                    },
                    {
                        text: "选择独立行动",
                        nextStory: "solo_missions",
                        effects: { power: 200, age: 2 }
                    }
                ]
            },
            
            "team_disaster": {
                text: "团队任务遭遇重大挫折，多名队友受伤，您也未能幸免...",
                choices: [
                    {
                        text: "救助队友",
                        nextStory: "team_missions",
                        effects: { wisdom: 2, age: 2 }
                    },
                    {
                        text: "专心自保",
                        nextStory: "recovery_period",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "risky_success": {
                text: "冒险获得了成功！虽然过程惊险，但收获颇丰...",
                choices: [
                    {
                        text: "继续冒险修炼",
                        nextStory: "risky_cultivation",
                        effects: { power: 200, age: 2 },
                        riskLevel: "high"
                    },
                    {
                        text: "改为稳妥修炼",
                        nextStory: "careful_cultivation",
                        effects: { power: 150, age: 3 }
                    }
                ]
            },
            
            "risky_setback": {
                text: "冒险遭遇了挫折，不仅受了伤还延误了修炼进度...",
                choices: [
                    {
                        text: "吸取教训，谨慎行事",
                        nextStory: "careful_cultivation",
                        effects: { power: 100, age: 5 }
                    },
                    {
                        text: "不服输，继续冒险",
                        nextStory: "risky_cultivation",
                        effects: { power: 80, age: 2 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "risky_failure": {
                text: "冒险彻底失败，您付出了沉重的代价...",
                choices: [
                    {
                        text: "专心疗伤恢复",
                        nextStory: "emergency_healing",
                        effects: { age: 8 }
                    },
                    {
                        text: "强撑继续修炼",
                        nextStory: "cultivate_injured",
                        effects: { power: 50, damage: 20 },
                        riskLevel: "medium"
                    }
                ]
            },
            
            "immortal_inheritance": {
                text: "您获得了仙人传承！这份传承包含了超越凡俗的修炼秘法...",
                choices: [
                    {
                        text: "立即修炼仙法",
                        nextStory: "ultimate_inheritance",
                        effects: { power: 1500, age: 10 }
                    },
                    {
                        text: "稳固基础后再学",
                        nextStory: "consolidate_gains",
                        effects: { power: 800, age: 5 }
                    }
                ]
            },
            
            "minor_blessing": {
                text: "您获得了一些小的机缘和祝福，实力有所提升...",
                choices: [
                    {
                        text: "继续寻找更大机缘",
                        nextStory: "seek_immortal_fate",
                        effects: { power: 200, age: 5 }
                    },
                    {
                        text: "满足现状，稳步修炼",
                        nextStory: "steady_progress",
                        effects: { power: 300, age: 8 }
                    }
                ]
            },
            
            "dangerous_trial": {
                text: "您经历了危险的试炼，虽然受伤但也获得了成长...",
                choices: [
                    {
                        text: "继续接受试炼",
                        nextStory: "seek_immortal_fate",
                        effects: { power: 300, age: 3 },
                        riskLevel: "high"
                    },
                    {
                        text: "休息恢复",
                        nextStory: "heal_injuries",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "cursed_fate": {
                text: "您遭遇了诅咒，身体和修为都受到了不良影响...",
                choices: [
                    {
                        text: "寻找解咒方法",
                        nextStory: "seek_purification",
                        effects: { age: 10 }
                    },
                    {
                        text: "强行修炼对抗诅咒",
                        nextStory: "fight_corruption",
                        effects: { power: 100, damage: 30 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "corruption_victory": {
                text: "您成功抵御了邪恶的侵蚀，不仅保持了本心，还增强了意志力...",
                choices: [
                    {
                        text: "继续坚持正道",
                        nextStory: "switch_to_righteous",
                        effects: { power: 200, wisdom: 2, age: 5 }
                    },
                    {
                        text: "传授抗邪经验",
                        nextStory: "teach_newcomers",
                        effects: { wisdom: 3, age: 3 }
                    }
                ]
            },
            
            "corruption_struggle": {
                text: "您在与邪恶的斗争中苦苦支撑，虽然暂时获胜但付出了代价...",
                choices: [
                    {
                        text: "继续抵抗",
                        nextStory: "resist_corruption",
                        effects: { power: 100, age: 3 }
                    },
                    {
                        text: "寻求外援",
                        nextStory: "seek_elder_help",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "corruption_defeat": {
                text: "您败给了心中的邪恶，神智逐渐迷失...",
                isEnding: true,
                endingType: "corruption"
            },
            
            "foundation_success": {
                text: "您成功突破到筑基期！丹田中筑起了坚实的根基，修为大增...",
                choices: [
                    {
                        text: "稳固筑基境界",
                        nextStory: "consolidate_gains",
                        effects: { power: 400, age: 5 }
                    },
                    {
                        text: "冲击金丹期",
                        nextStory: "attempt_golden_core",
                        effects: { power: 600, age: 8 }
                    }
                ]
            },
            
            "foundation_partial": {
                text: "筑基半成，虽然实力提升但根基不稳，需要继续巩固...",
                choices: [
                    {
                        text: "专心巩固根基",
                        nextStory: "further_consolidation",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "冒险继续突破",
                        nextStory: "foundation_breakthrough",
                        effects: { power: 300, age: 3 },
                        riskLevel: "medium"
                    }
                ]
            },
            
            "foundation_failure": {
                text: "筑基失败，不仅没有突破还受了内伤...",
                choices: [
                    {
                        text: "疗伤后重新尝试",
                        nextStory: "heal_injuries",
                        effects: { age: 5 }
                    },
                    {
                        text: "放弃突破，稳固当前境界",
                        nextStory: "consolidate_current",
                        effects: { power: 100, age: 3 }
                    }
                ]
            },
            
            "spirit_fruit_great_effect": {
                text: "灵果的效果超乎想象！您的修为暴涨，体质也得到了极大改善...",
                choices: [
                    {
                        text: "趁势突破境界",
                        nextStory: "foundation_breakthrough",
                        effects: { power: 300, age: 2 }
                    },
                    {
                        text: "稳固收获",
                        nextStory: "consolidate_gains",
                        effects: { power: 200, age: 5 }
                    }
                ]
            },
            
            "spirit_fruit_normal_effect": {
                text: "灵果有一定效果，但也带来了轻微的副作用...",
                choices: [
                    {
                        text: "继续修炼",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 150, age: 3 }
                    },
                    {
                        text: "休息调理",
                        nextStory: "heal_injuries",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "spirit_fruit_overdose": {
                text: "灵果的药力过于强烈，您的身体无法承受...",
                choices: [
                    {
                        text: "立即疗伤",
                        nextStory: "emergency_healing",
                        effects: { age: 8 }
                    },
                    {
                        text: "尝试消化药力",
                        nextStory: "stabilize_power",
                        effects: { power: 100, damage: 20 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "sword_perfect_refine": {
                text: "您完美地炼化了魔剑，不仅获得了强大力量，还净化了魔剑的邪恶气息...",
                choices: [
                    {
                        text: "以正道之心使用魔剑",
                        nextStory: "heroic_return",
                        effects: { power: 1500, wisdom: 3 }
                    }
                ]
            },
            
            "sword_partial_refine": {
                text: "您部分炼化了魔剑，获得了力量但也受到了一些影响...",
                choices: [
                    {
                        text: "继续净化魔剑",
                        nextStory: "purify_demon_sword",
                        effects: { power: 800, age: 5 }
                    },
                    {
                        text: "封印魔剑的邪恶部分",
                        nextStory: "seal_demon_sword",
                        effects: { power: 600, wisdom: 1 }
                    }
                ]
            },
            
            "sword_corruption": {
                text: "魔剑的邪恶力量吞噬了您的心智...",
                isEnding: true,
                endingType: "corruption"
            },
            
            "challenge_victory": {
                text: "您在挑战中获得了胜利！实力大增，也赢得了更多人的尊敬...",
                choices: [
                    {
                        text: "继续挑战更强对手",
                        nextStory: "challenge_stronger_opponents",
                        effects: { power: 200, age: 3 }
                    },
                    {
                        text: "专心修炼巩固实力",
                        nextStory: "internal_cultivation",
                        effects: { power: 300, age: 5 }
                    }
                ]
            },
            
            "challenge_draw": {
                text: "与强者的比试以平手告终，虽然没有胜负，但您从中学到了很多...",
                choices: [
                    {
                        text: "继续切磋学习",
                        nextStory: "combat_training",
                        effects: { power: 150, age: 2 }
                    },
                    {
                        text: "回去思考感悟",
                        nextStory: "deep_meditation",
                        effects: { wisdom: 2, age: 3 }
                    }
                ]
            },
            
            "challenge_defeat": {
                text: "您在挑战中败北，虽然受伤但也认识到了自己的不足...",
                choices: [
                    {
                        text: "努力修炼准备再战",
                        nextStory: "intensive_training",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "专心疗伤",
                        nextStory: "recovery_period",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "accelerated_success": {
                text: "激进的修炼方法获得了成功！您的实力突飞猛进...",
                choices: [
                    {
                        text: "继续激进修炼",
                        nextStory: "risky_cultivation",
                        effects: { power: 300, age: 2 },
                        riskLevel: "high"
                    },
                    {
                        text: "改为稳妥修炼",
                        nextStory: "steady_progress_cultivation",
                        effects: { power: 250, age: 5 }
                    }
                ]
            },
            
            "accelerated_normal": {
                text: "激进修炼有了一定效果，但也带来了副作用...",
                choices: [
                    {
                        text: "继续这种方法",
                        nextStory: "accelerated_cultivation",
                        effects: { power: 200, age: 3 }
                    },
                    {
                        text: "改为保守方法",
                        nextStory: "careful_cultivation",
                        effects: { power: 150, age: 5 }
                    }
                ]
            },
            
            "accelerated_backlash": {
                text: "激进修炼导致了严重的反噬，您的身体受到了重创...",
                choices: [
                    {
                        text: "立即停止，专心疗伤",
                        nextStory: "emergency_healing",
                        effects: { age: 10 }
                    },
                    {
                        text: "咬牙坚持",
                        nextStory: "cultivate_injured",
                        effects: { power: 80, damage: 30 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "valley_master_victory": {
                text: "您击败了幽冥谷主，成为了新的谷主！拥有了整个幽冥谷的资源和权力...",
                choices: [
                    {
                        text: "改革幽冥谷，走正道",
                        nextStory: "reform_evil_sect",
                        effects: { power: 1000, wisdom: 5, age: 20 }
                    },
                    {
                        text: "继承邪道传统",
                        nextStory: "evil_sect_leader",
                        effects: { power: 1500, age: 15 }
                    }
                ]
            },
            
            "valley_master_defeat": {
                text: "您败给了谷主，虽然保住了性命，但也深深认识到了实力的差距...",
                choices: [
                    {
                        text: "努力修炼准备复仇",
                        nextStory: "intensive_evil_training",
                        effects: { power: 300, age: 10 }
                    },
                    {
                        text: "离开幽冥谷",
                        nextStory: "leave_evil_sect",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "valley_master_death": {
                text: "您败于谷主之手，邪道之路就此终结...",
                isEnding: true,
                endingType: "death"
            },
            
            "evil_mission_success": {
                text: "危险的邪道任务成功完成，您的实力和地位都得到了提升...",
                choices: [
                    {
                        text: "继续接受更难任务",
                        nextStory: "dangerous_evil_mission",
                        effects: { power: 300, age: 3 },
                        riskLevel: "high"
                    },
                    {
                        text: "专心修炼邪功",
                        nextStory: "focus_evil_training",
                        effects: { power: 400, age: 8 }
                    }
                ]
            },
            
            "evil_mission_corruption": {
                text: "任务完成了，但过程中您受到了邪恶力量的侵蚀...",
                choices: [
                    {
                        text: "抵抗邪恶侵蚀",
                        nextStory: "fight_corruption",
                        effects: { power: 200, damage: 20 }
                    },
                    {
                        text: "接受邪恶力量",
                        nextStory: "embrace_evil",
                        effects: { power: 400 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "evil_mission_death": {
                text: "危险的邪道任务失败，您付出了生命的代价...",
                isEnding: true,
                endingType: "death"
            },
            
            "fast_evil_success": {
                text: "急速修炼邪功获得了成功，您的实力快速提升...",
                choices: [
                    {
                        text: "继续加速修炼",
                        nextStory: "accelerate_evil_cultivation",
                        effects: { power: 400, age: 2 },
                        riskLevel: "high"
                    },
                    {
                        text: "稳固当前成果",
                        nextStory: "steady_evil_cultivation",
                        effects: { power: 300, age: 5 }
                    }
                ]
            },
            
            "fast_evil_backlash": {
                text: "急功近利导致了邪功反噬，虽然获得了力量但付出了代价...",
                choices: [
                    {
                        text: "吸取教训，改为稳妥修炼",
                        nextStory: "cautious_evil_path",
                        effects: { power: 200, age: 8 }
                    },
                    {
                        text: "继续冒险",
                        nextStory: "accelerate_evil_cultivation",
                        effects: { power: 150, age: 3 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "fast_evil_death": {
                text: "急功近利让您走火入魔，邪功反噬致死...",
                isEnding: true,
                endingType: "death"
            },
            
            "ambush_partial": {
                text: "偷袭部分成功，您击倒了一些敌人但也暴露了位置...",
                choices: [
                    {
                        text: "继续战斗",
                        nextStory: "outer_cave_hard_fight",
                        effects: { power: 100 }
                    },
                    {
                        text: "立即撤退",
                        nextStory: "tactical_retreat",
                        effects: { age: 1 }
                    }
                ]
            },
            
            "seal_break_success": {
                text: "您成功破解了禁制，获得了宝库中的所有珍宝...",
                choices: [
                    {
                        text: "继续挑战头领",
                        nextStory: "challenge_demon_lord",
                        effects: { power: 400 }
                    }
                ]
            },
            
            "seal_break_injured": {
                text: "虽然破解了禁制，但您也在过程中受了重伤...",
                choices: [
                    {
                        text: "立即疗伤",
                        nextStory: "heal_in_cave",
                        effects: { power: 200, age: 3 }
                    },
                    {
                        text: "带伤继续战斗",
                        nextStory: "challenge_demon_lord",
                        effects: { power: 250, damage: 30 }
                    }
                ]
            },
            
            "seal_break_failure": {
                text: "强行破解失败，您受了重伤但没有得到任何收获...",
                choices: [
                    {
                        text: "放弃宝库，直接对付头领",
                        nextStory: "abandon_treasury",
                        effects: { age: 1 }
                    },
                    {
                        text: "疗伤后再试",
                        nextStory: "heal_in_cave",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "seal_break_death": {
                text: "强行破解禁制导致您中了致命的毒瘴...",
                isEnding: true,
                endingType: "death"
            },
            
            "stabilize_failure": {
                text: "您无法稳定体内狂乱的灵力，最终走火入魔身死道消...",
                isEnding: true,
                endingType: "death"
            },
            
            "moss_beneficial": {
                text: "苔藓的效果超出了您的预期！体内灵力大增，修炼天赋也得到了提升...",
                choices: [
                    {
                        text: "继续探索，寻找更多机缘",
                        nextStory: "cave_core_entry",
                        effects: { power: 60 }
                    }
                ]
            },
            
            "moss_mild_effect": {
                text: "苔藓有一定效果，但也带来了轻微的副作用。您感到有些头晕，但整体实力有所提升...",
                choices: [
                    {
                        text: "休息片刻后继续",
                        nextStory: "rest_and_continue",
                        effects: { age: 1 }
                    },
                    {
                        text: "忍受不适，继续探索",
                        nextStory: "cave_core_entry",
                        effects: { power: 30 }
                    }
                ]
            },
            
            "moss_adverse_reaction": {
                text: "苔藓对您产生了不良反应！体内出现了排斥现象，您感到非常不适...",
                choices: [
                    {
                        text: "立即停止探索，专心调理",
                        nextStory: "emergency_recovery",
                        effects: { age: 3 }
                    },
                    {
                        text: "强忍不适，继续前进",
                        nextStory: "cave_core_entry",
                        effects: { damage: 10 }
                    }
                ]
            },
            
            "evil_power_surge": {
                text: "您的修为突飞猛进，实力大增！但您发现自己的性情开始变得冷酷无情...",
                choices: [
                    {
                        text: "拥抱邪道，彻底堕落",
                        nextStory: "embrace_evil",
                        effects: { power: 600 },
                        riskLevel: "high"
                    },
                    {
                        text: "努力保持本心",
                        nextStory: "resist_corruption",
                        effects: { wisdom: 2, age: 2 }
                    }
                ]
            },
            
            "evil_corruption_mild": {
                text: "您的实力提升了，但心性受到了轻微侵蚀。您开始对生命变得漠不关心...",
                choices: [
                    {
                        text: "继续修炼邪功",
                        nextStory: "continue_evil_path",
                        effects: { power: 300 },
                        riskLevel: "medium"
                    },
                    {
                        text: "停止修炼，稳定心境",
                        nextStory: "stabilize_mind",
                        effects: { age: 5 }
                    }
                ]
            },
            
            "evil_corruption_heavy": {
                text: "邪功的侵蚀比预想的严重！您的心智受到重创，理智时常不清...",
                choices: [
                    {
                        text: "拼死抵抗邪功侵蚀",
                        nextStory: "fight_corruption",
                        effects: { damage: 30 },
                        riskLevel: "extreme"
                    },
                    {
                        text: "寻求谷中长老帮助",
                        nextStory: "seek_elder_help",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "evil_cultivation_death": {
                text: "邪功反噬导致您走火入魔而死...",
                isEnding: true,
                endingType: "death"
            },
            
            "demon_lord_path": {
                text: "您在邪道上越走越远，最终成为了一方魔头。虽然力量强大，但也失去了人性...",
                isEnding: true,
                endingType: "evil"
            },
            
            "evil_madness": {
                text: "邪功的侵蚀让您陷入疯狂，理智完全失控...",
                isEnding: true,
                endingType: "madness"
            },
            
            "evil_self_destruction": {
                text: "心魔入侵导致您自我毁灭...",
                isEnding: true,
                endingType: "death"
            },
            
            "blood_pill_success": {
                text: "血煞丹的力量完美融入您的体内，修为大幅提升！",
                choices: [
                    {
                        text: "继续深入魔窟",
                        nextStory: "deep_cave_entry",
                        effects: { power: 400 }
                    }
                ]
            },
            
            "blood_pill_partial": {
                text: "血煞丹的效果不错，但也对身体造成了一定负担...",
                choices: [
                    {
                        text: "继续前进",
                        nextStory: "deep_cave_entry",
                        effects: { power: 200 }
                    },
                    {
                        text: "先调理身体",
                        nextStory: "heal_in_cave",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "blood_pill_corruption": {
                text: "血煞丹的邪恶力量腐蚀了您的心智...",
                isEnding: true,
                endingType: "corruption"
            },
            
            "demon_lord_perfect_victory": {
                text: "奇迹般地，您完美击败了邪修头领和魔物！不仅获得了巨大的修为提升，还发现了传说中的魔王遗宝！",
                choices: [
                    {
                        text: "获取魔王遗宝",
                        nextStory: "obtain_demon_treasure",
                        effects: { power: 1000 }
                    }
                ]
            },
            
            "demon_lord_pyrrhic_victory": {
                text: "您以惨胜的方式击败了头领，虽然获胜但付出了沉重代价...",
                choices: [
                    {
                        text: "立即离开魔窟",
                        nextStory: "heroic_return",
                        effects: { power: 400 }
                    },
                    {
                        text: "搜寻宝物",
                        nextStory: "demon_treasury",
                        effects: { power: 300, age: 2 }
                    }
                ]
            },
            
            "demon_lord_escape": {
                text: "您勉强从头领手中逃脱，虽然任务失败但保住了性命...",
                choices: [
                    {
                        text: "返回宗门汇报",
                        nextStory: "report_to_sect",
                        effects: { age: 2 }
                    },
                    {
                        text: "疗伤后再次挑战",
                        nextStory: "prepare_revenge",
                        effects: { age: 10 }
                    }
                ]
            },
            
            "demon_lord_death": {
                text: "您败给了强大的邪修头领，英勇战死...",
                isEnding: true,
                endingType: "death"
            },
            
            "golden_core_partial": {
                text: "结丹半成，虽然实力大增但境界不稳，需要时间巩固...",
                choices: [
                    {
                        text: "专心巩固金丹",
                        nextStory: "consolidate_golden_core",
                        effects: { power: 1000, age: 8 }
                    },
                    {
                        text: "继续冒险修炼",
                        nextStory: "risky_cultivation",
                        effects: { power: 800, age: 3 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "golden_core_failure": {
                text: "结丹失败，不仅没有突破还受了重伤...",
                choices: [
                    {
                        text: "专心疗伤",
                        nextStory: "emergency_healing",
                        effects: { age: 10 }
                    },
                    {
                        text: "寻找其他突破方法",
                        nextStory: "seek_core_opportunity",
                        effects: { age: 15 }
                    }
                ]
            },
            
            "golden_core_death": {
                text: "结丹时遭遇天劫失败，修仙之路就此终结...",
                isEnding: true,
                endingType: "death"
            },
            
            "ruins_moderate_gain": {
                text: "您在遗迹中获得了不错的收获，实力有所提升...",
                choices: [
                    {
                        text: "继续探索遗迹",
                        nextStory: "ancient_ruins_solo",
                        effects: { power: 2000, age: 5 }
                    },
                    {
                        text: "满足现状离开",
                        nextStory: "digest_gains",
                        effects: { power: 1000, age: 3 }
                    }
                ]
            },
            
            "ruins_narrow_escape": {
                text: "您在遗迹中遭遇危险，虽然有所收获但也受了重伤...",
                choices: [
                    {
                        text: "立即离开遗迹",
                        nextStory: "emergency_healing",
                        effects: { age: 8 }
                    },
                    {
                        text: "冒险继续探索",
                        nextStory: "ancient_ruins_solo",
                        effects: { power: 500, age: 2 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "ruins_death": {
                text: "您在远古遗迹中遭遇不测，葬身于古老的机关陷阱中...",
                isEnding: true,
                endingType: "death"
            },
            
            "nascent_soul_partial": {
                text: "元婴半成，虽然实力大增但境界不稳...",
                choices: [
                    {
                        text: "专心稳固元婴",
                        nextStory: "consolidate_gains",
                        effects: { power: 4000, age: 15 }
                    },
                    {
                        text: "继续冲击更高境界",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 6000, age: 30 }
                    }
                ]
            },
            
            "nascent_soul_failure": {
                text: "元婴凝聚失败，修为受损严重...",
                choices: [
                    {
                        text: "疗伤恢复",
                        nextStory: "emergency_healing",
                        effects: { age: 20 }
                    },
                    {
                        text: "重新尝试",
                        nextStory: "attempt_nascent_soul",
                        effects: { power: 1000, age: 10 },
                        riskLevel: "high"
                    }
                ]
            },
            
            "nascent_soul_death": {
                text: "心魔入侵导致元婴破散，修仙之路就此终结...",
                isEnding: true,
                endingType: "death"
            },
            
            "tribulation_success": {
                text: "您成功渡过天劫，虽然过程艰险但最终突破化神期...",
                choices: [
                    {
                        text: "稳固化神境界",
                        nextStory: "consolidate_gains",
                        effects: { power: 10000, age: 20 }
                    },
                    {
                        text: "寻找飞升机缘",
                        nextStory: "seek_ascension",
                        effects: { power: 15000, age: 50 }
                    }
                ]
            },
            
            "tribulation_partial": {
                text: "您勉强渡过天劫，虽然突破了但也付出了代价...",
                choices: [
                    {
                        text: "专心疗伤巩固",
                        nextStory: "consolidate_gains",
                        effects: { power: 5000, age: 30 }
                    },
                    {
                        text: "继续修炼",
                        nextStory: "pursue_higher_realm",
                        effects: { power: 8000, age: 20 }
                    }
                ]
            },
            
            "tribulation_death": {
                text: "天劫太过强烈，您最终渡劫失败身死道消...",
                isEnding: true,
                endingType: "death"
            },
            
            "outer_cave_retreat": {
                text: "您明智地选择了撤退，保存实力以待良机...",
                choices: [
                    {
                        text: "重新制定计划",
                        nextStory: "demon_cave_alternate_entry",
                        effects: { age: 2 }
                    }
                ]
            },
            
            "outer_cave_death": {
                text: "您被邪修围攻致死，任务失败...",
                isEnding: true,
                endingType: "death"
            },
            
            "ritual_hard_victory": {
                text: "经过艰苦战斗，您击败了血修但也受了不轻的伤...",
                choices: [
                    {
                        text: "继续深入",
                        nextStory: "deep_cave_entry",
                        effects: { power: 150 }
                    },
                    {
                        text: "先疗伤",
                        nextStory: "heal_in_cave",
                        effects: { age: 3 }
                    }
                ]
            },
            
            "ritual_partial_success": {
                text: "您勉强打败了部分血修，但伤势严重...",
                choices: [
                    {
                        text: "立即撤退",
                        nextStory: "tactical_retreat",
                        effects: { age: 2 }
                    },
                    {
                        text: "拼死一战",
                        nextStory: "stop_ritual",
                        effects: { power: 100 },
                        riskLevel: "extreme"
                    }
                ]
            },
            
            "ritual_death": {
                text: "您在血祭仪式的围攻中不幸战死...",
                isEnding: true,
                endingType: "death"
            }
        };
    }
}
