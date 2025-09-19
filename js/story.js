// 故事数据结构
class StoryData {
    constructor() {
        this.currentStoryId = "start";
        this.storyNodes = this.initializeStory();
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
                        probability: 0.25,
                        result: "breakthrough_success",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.4,
                        result: "breakthrough_partial",
                        effects: { power: 200, damage: 20 }
                    },
                    {
                        probability: 0.25,
                        result: "breakthrough_failure",
                        effects: { damage: 50 }
                    },
                    {
                        probability: 0.1,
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
                    return "您成为了青云宗外门弟子，获得了宗门基础功法《青云心诀》";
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
                outcomes: [
                    {
                        probability: 0.3,
                        result: "outer_cave_quick_victory",
                        effects: { power: 100 }
                    },
                    {
                        probability: 0.4,
                        result: "outer_cave_hard_fight",
                        effects: { power: 150, damage: 30 }
                    },
                    {
                        probability: 0.2,
                        result: "outer_cave_retreat",
                        effects: { damage: 50 }
                    },
                    {
                        probability: 0.1,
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
                outcomes: [
                    {
                        probability: 0.15,
                        result: "ritual_heroic_victory",
                        effects: { power: 500 }
                    },
                    {
                        probability: 0.25,
                        result: "ritual_hard_victory",
                        effects: { power: 300, damage: 50 }
                    },
                    {
                        probability: 0.35,
                        result: "ritual_partial_success",
                        effects: { power: 150, damage: 70 }
                    },
                    {
                        probability: 0.25,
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
                outcomes: [
                    {
                        probability: 0.05,
                        result: "demon_lord_perfect_victory",
                        effects: { power: 2000 }
                    },
                    {
                        probability: 0.15,
                        result: "demon_lord_victory",
                        effects: { power: 1500, damage: 60 }
                    },
                    {
                        probability: 0.25,
                        result: "demon_lord_pyrrhic_victory",
                        effects: { power: 800, damage: 90 }
                    },
                    {
                        probability: 0.25,
                        result: "demon_lord_escape",
                        effects: { power: 200, damage: 80 }
                    },
                    {
                        probability: 0.3,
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
                        probability: 0.2,
                        result: "golden_core_success",
                        effects: { power: 5000 }
                    },
                    {
                        probability: 0.4,
                        result: "golden_core_partial",
                        effects: { power: 2000, damage: 30 }
                    },
                    {
                        probability: 0.3,
                        result: "golden_core_failure",
                        effects: { damage: 60 }
                    },
                    {
                        probability: 0.1,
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
                        probability: 0.15,
                        result: "nascent_soul_success",
                        effects: { power: 15000 }
                    },
                    {
                        probability: 0.35,
                        result: "nascent_soul_partial",
                        effects: { power: 8000, damage: 40 }
                    },
                    {
                        probability: 0.4,
                        result: "nascent_soul_failure",
                        effects: { damage: 80 }
                    },
                    {
                        probability: 0.1,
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
                        probability: 0.1,
                        result: "tribulation_perfect",
                        effects: { power: 30000 }
                    },
                    {
                        probability: 0.2,
                        result: "tribulation_success",
                        effects: { power: 20000, damage: 20 }
                    },
                    {
                        probability: 0.3,
                        result: "tribulation_partial",
                        effects: { power: 10000, damage: 60 }
                    },
                    {
                        probability: 0.4,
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
                    return "前辈英灵赐福，您的悟性大增！";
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
                    return "您获得了烈火门基础功法《烈焰心诀》";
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
                    return "您获得了幽冥谷秘传功法《幽冥鬼诀》";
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
                    return "您获得功德加持，修炼天赋大幅提升！";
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
                    return "您获得了魔窟地图和一些恢复丹药！";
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
                    return "魔窟被完全摧毁，您为附近的村民除去了一大祸害！";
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
            }
        };
    }
    
    // 获取当前故事节点
    getCurrentStory() {
        return this.storyNodes[this.currentStoryId];
    }
    
    // 设置当前故事ID
    setCurrentStoryId(storyId) {
        this.currentStoryId = storyId;
    }
    
    // 检查故事节点是否存在
    storyExists(storyId) {
        return this.storyNodes.hasOwnProperty(storyId);
    }
}
