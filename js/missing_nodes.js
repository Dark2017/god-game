// 剩余78个缺失节点的定义
const missingNodes = {
    // 邪道修炼相关节点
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
    
    // 修炼场所建立相关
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
            return "功德加身，修炼天赋再次提升！";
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
    
    // 指导修炼相关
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
    
    // 突破相关节点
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
    
    // 灵果相关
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
    
    // 魔窟通道选择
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
    }
};

// 导出以便其他文件使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = missingNodes;
}
