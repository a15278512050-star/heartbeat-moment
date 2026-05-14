// 剧情配置 - 主线剧情完整版

export interface StoryChoice {
  id: string;
  text: string;
  nextSceneId: string;
  effect?: {
    intimacy?: number;
    type?: string;
  };
}

export interface StoryScene {
  id: string;
  chapter: number;
  scene: number;
  title: string;
  description: string;
  content: string;
  choices?: StoryChoice[];
  nextSceneId?: string;
  isEnd?: boolean;
  specialAction?: "send_photo" | "send_voice" | null;
}

// ============================================
// 第一章：书店偶遇
// ============================================

export const CHAPTER_1_SCENES: StoryScene[] = [
  {
    id: "ch1-scene-1",
    chapter: 1,
    scene: 1,
    title: "相遇",
    description: "在安静的书店里，阳光透过窗户洒在书页上...",
    content: `【书店·下午】

阳光透过落地窗，洒在书店的木地板上，空气中弥漫着淡淡的书香。

你正专注地翻阅着一本小说，沉浸在故事里，完全没有注意到有人走近。

直到一个温和的声音在你耳边响起——

"这本书我也喜欢，能聊聊吗？"

你抬起头，看见一个穿着白衬衫的男人站在你面前。他温文尔雅，眉眼带笑，眼神柔和得像春天的风。

"抱歉，打扰你了。"他微微一笑，"我注意到你一直在看这本书，其实我也在找它很久了。"`,
    choices: [
      {
        id: "ch1-sc1-choice-1",
        text: "（微笑）这本书确实很好看",
        nextSceneId: "ch1-scene-2a",
        effect: { intimacy: 5 }
      },
      {
        id: "ch1-sc1-choice-2",
        text: "（有点害羞）你也喜欢这本书？",
        nextSceneId: "ch1-scene-2b",
        effect: { intimacy: 3 }
      },
      {
        id: "ch1-sc1-choice-3",
        text: "（礼貌点头）嗯，刚拿到手",
        nextSceneId: "ch1-scene-2c",
        effect: { intimacy: 1 }
      }
    ]
  },
  {
    id: "ch1-scene-2a",
    chapter: 1,
    scene: 2,
    title: "交谈",
    description: "他坐到你对面，开始聊起这本书...",
    content: `他轻轻拉开对面的椅子，坐了下来。

"真的吗？那太好了。"他的眼睛里似乎有光，"这本书写得很细腻，特别是描写感情的部分，让人很有共鸣。"

他说话的声音很温柔，像是在和你分享什么珍贵的东西。

"我叫林逸辰，"他微微欠身，"你呢？怎么称呼？"

他看着你，等待你的回答，眼神中带着真诚的好奇。`,
    choices: [
      {
        id: "ch1-sc2a-choice-1",
        text: "我叫[名字]，你呢？",
        nextSceneId: "ch1-scene-3a",
        effect: { intimacy: 5 }
      },
      {
        id: "ch1-sc2a-choice-2",
        text: "我姓[姓]，叫我[昵称]就好",
        nextSceneId: "ch1-scene-3b",
        effect: { intimacy: 4 }
      },
      {
        id: "ch1-sc2a-choice-3",
        text: "（犹豫）我只是随便看看...",
        nextSceneId: "ch1-scene-3c",
        effect: { intimacy: 2 }
      }
    ]
  },
  {
    id: "ch1-scene-2b",
    chapter: 1,
    scene: 2,
    title: "交谈",
    description: "他有些惊喜，开始和你聊起来...",
    content: `"真的吗？"他的眼睛亮了一下，"太好了，我找了很久这本书，没想到在这里遇到了同好。"

他轻轻在你对面坐下，保持着礼貌的距离。

"这本书的作者很厉害，把那种细腻的感情写得很动人。"他看向你手中的书，"你看到哪个部分了？"

他的语气自然而亲切，像是遇到了久违的朋友。`,
    choices: [
      {
        id: "ch1-sc2b-choice-1",
        text: "看到男主表白那段，很心动",
        nextSceneId: "ch1-scene-3a",
        effect: { intimacy: 5 }
      },
      {
        id: "ch1-sc2b-choice-2",
        text: "刚开始看，感觉很不错",
        nextSceneId: "ch1-scene-3b",
        effect: { intimacy: 4 }
      },
      {
        id: "ch1-sc2b-choice-3",
        text: "（有点紧张）我...还没看多少",
        nextSceneId: "ch1-scene-3c",
        effect: { intimacy: 2 }
      }
    ]
  },
  {
    id: "ch1-scene-2c",
    chapter: 1,
    scene: 2,
    title: "交谈",
    description: "他似乎不在意你的冷淡，继续温和地说话...",
    content: `"这样啊。"他笑了笑，没有因为你的冷淡而退缩，"那你有空可以好好看看，确实是一本很不错的书。"

他在你对面坐下，保持着适当的距离。

"我是一名医生，平时工作挺忙的，难得来书店放松一下。"他看向书架，"没想到能遇到同样喜欢看书的人。"

他的语气很平和，像是在和老朋友聊天。`,
    choices: [
      {
        id: "ch1-sc2c-choice-1",
        text: "医生？什么科的医生？",
        nextSceneId: "ch1-scene-3a",
        effect: { intimacy: 5 }
      },
      {
        id: "ch1-sc2c-choice-2",
        text: "工作很忙吗？",
        nextSceneId: "ch1-scene-3b",
        effect: { intimacy: 4 }
      },
      {
        id: "ch1-sc2c-choice-3",
        text: "（微微点头）嗯...",
        nextSceneId: "ch1-scene-3c",
        effect: { intimacy: 2 }
      }
    ]
  },
  {
    id: "ch1-scene-3a",
    chapter: 1,
    scene: 3,
    title: "交换",
    description: "你们聊得很开心，他提出了一个请求...",
    content: `他认真地听你说完，眼中闪过一丝惊喜。

"原来你也这么喜欢这本书。"他笑着说，"感觉我们挺有缘分的。"

窗外的阳光慢慢移动，时间在不知不觉中流逝。

"对了，我有个不情之请。"他有些不好意思地说，"能否加个微信？下次有什么好看的书，可以推荐给你。"

他的语气真诚，眼神温柔。`,
    choices: [
      {
        id: "ch1-sc3a-choice-1",
        text: "（大方地拿出手机）好啊",
        nextSceneId: "ch1-scene-4a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch1-sc3a-choice-2",
        text: "（犹豫了一下）可以呀",
        nextSceneId: "ch1-scene-4b",
        effect: { intimacy: 7 }
      },
      {
        id: "ch1-sc3a-choice-3",
        text: "（有些犹豫）这个...",
        nextSceneId: "ch1-scene-4c",
        effect: { intimacy: 3 }
      }
    ]
  },
  {
    id: "ch1-scene-3b",
    chapter: 1,
    scene: 3,
    title: "交换",
    description: "他温柔地提出交换联系方式...",
    content: `"那我们加个微信吧？"他掏出手机，"以后有什么好看的书，我第一时间告诉你。"

他的动作自然而得体，没有任何冒犯的意思。

"放心，不是骚扰电话。"他笑了笑，"只是觉得遇到志同道合的人挺难得的。"

他的眼神真挚而温暖。`,
    choices: [
      {
        id: "ch1-sc3b-choice-1",
        text: "好呀，我也觉得很难遇到同好",
        nextSceneId: "ch1-scene-4a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch1-sc3b-choice-2",
        text: "（点头）好的",
        nextSceneId: "ch1-scene-4b",
        effect: { intimacy: 7 }
      },
      {
        id: "ch1-sc3b-choice-3",
        text: "（犹豫）再说吧...",
        nextSceneId: "ch1-scene-4c",
        effect: { intimacy: 3 }
      }
    ]
  },
  {
    id: "ch1-scene-3c",
    chapter: 1,
    scene: 3,
    title: "告别",
    description: "分别的时刻到了...",
    content: `他似乎察觉到了你的顾虑，温和地笑了笑。

"没关系，是我冒昧了。"他站起身，"今天聊得很开心，希望下次还能遇到你。"

他整理了一下衬衫，礼貌地和你道别。

"那我先走了，你继续看书吧。"他微微点头，"对了，明天这个时间你还来吗？"

他的语气轻松，像是在期待什么。`,
    choices: [
      {
        id: "ch1-sc3c-choice-1",
        text: "（微笑）可能吧",
        nextSceneId: "ch1-scene-4a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch1-sc3c-choice-2",
        text: "（点头）嗯，会的",
        nextSceneId: "ch1-scene-4b",
        effect: { intimacy: 7 }
      },
      {
        id: "ch1-sc3c-choice-3",
        text: "（淡淡地）看情况吧",
        nextSceneId: "ch1-scene-4c",
        effect: { intimacy: 3 }
      }
    ]
  },
  {
    id: "ch1-scene-4a",
    chapter: 1,
    scene: 4,
    title: "期待",
    description: "他露出了开心的笑容...",
    content: `他的眼睛弯成了月牙，笑容温暖得像春天的阳光。

"太好了，那我明天等你。"

他轻轻地和你挥了挥手，转身离开。

你看着他的背影消失在书架间，心里有一种奇怪的感觉。

窗外的夕阳把书店染成了金色，你低头看着手中的书，嘴角不自觉地上扬。

【第一章 完】

他说明天还会来，你会去赴约吗？`,
    isEnd: true,
    choices: [
      {
        id: "ch1-end-1",
        text: "去赴约",
        nextSceneId: "ch2-scene-1",
        effect: { intimacy: 15 }
      },
      {
        id: "ch1-end-2",
        text: "等明天再决定",
        nextSceneId: "ch1-free-chat",
        effect: { intimacy: 5 }
      }
    ]
  },
  {
    id: "ch1-scene-4b",
    chapter: 1,
    scene: 4,
    title: "期待",
    description: "他满意地点点头...",
    content: `"嗯，那我明天见。"他温柔地说。

他轻轻挥了挥手，转身离开。

你看着他离开的背影，心里有种说不清的感觉。

窗外的阳光渐渐西斜，你低头看着手中的书，却发现自己已经看不进去了。

【第一章 完】

他说明天还会来，你会去赴约吗？`,
    isEnd: true,
    choices: [
      {
        id: "ch1-end-1",
        text: "去赴约",
        nextSceneId: "ch2-scene-1",
        effect: { intimacy: 15 }
      },
      {
        id: "ch1-end-2",
        text: "等明天再决定",
        nextSceneId: "ch1-free-chat",
        effect: { intimacy: 5 }
      }
    ]
  },
  {
    id: "ch1-scene-4c",
    chapter: 1,
    scene: 4,
    title: "平静",
    description: "他理解地笑了笑...",
    content: `"好的，那有缘再见。"他温和地说。

他礼貌地点了点头，转身离开。

你看着他离开的背影，心里有些复杂。

也许，有缘还会再见的吧。

【第一章 完】

他说明天还会来，你会去赴约吗？`,
    isEnd: true,
    choices: [
      {
        id: "ch1-end-1",
        text: "去赴约",
        nextSceneId: "ch2-scene-1",
        effect: { intimacy: 15 }
      },
      {
        id: "ch1-end-2",
        text: "等明天再决定",
        nextSceneId: "ch1-free-chat",
        effect: { intimacy: 5 }
      }
    ]
  }
];

// ============================================
// 第二章：再次相遇
// ============================================

export const CHAPTER_2_SCENES: StoryScene[] = [
  {
    id: "ch2-scene-1",
    chapter: 2,
    scene: 1,
    title: "赴约",
    description: "第二天，你再次来到书店...",
    content: `【书店·第二天下午】

你推开门，熟悉的书香扑面而来。

心跳不自觉地加快了些——他真的在那里。

林逸辰坐在靠窗的位置，手里拿着一本书，阳光洒在他的侧脸上，勾勒出柔和的轮廓。

他似乎感觉到了什么，抬起头，目光正好与你相遇。

"你来了。"他的嘴角扬起温柔的弧度，眼中闪烁着光芒，"我还在想，你会不会来。"

他站起身，拉开旁边的椅子："坐吧，我给你占了位子。"`,
    choices: [
      {
        id: "ch2-sc1-choice-1",
        text: "（走过去坐下）你等很久了吗？",
        nextSceneId: "ch2-scene-2a",
        effect: { intimacy: 8 }
      },
      {
        id: "ch2-sc1-choice-2",
        text: "（有点紧张）你怎么知道我会来？",
        nextSceneId: "ch2-scene-2b",
        effect: { intimacy: 6 }
      },
      {
        id: "ch2-sc1-choice-3",
        text: "（故作淡定）刚好路过",
        nextSceneId: "ch2-scene-2c",
        effect: { intimacy: 3 }
      }
    ]
  },
  {
    id: "ch2-scene-2a",
    chapter: 2,
    scene: 2,
    title: "温暖",
    description: "他递过一杯咖啡...",
    content: `"不算久。"他笑着摇摇头，"而且等待也是一件美好的事。"

他转身从桌上拿起一杯咖啡，递到你面前。

"给你买的，拿铁，不知道你喜不喜欢。"他的目光温柔，"想着你可能会来，就顺手买了。"

咖啡的温度透过杯壁传来，刚好是入口的最佳温度。

"今天想看什么书？"他轻声问，"我陪你挑。"`,
    choices: [
      {
        id: "ch2-sc2a-choice-1",
        text: "（接过咖啡）谢谢，你怎么知道我喜欢拿铁？",
        nextSceneId: "ch2-scene-3a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch2-sc2a-choice-2",
        text: "（抿一口）嗯，很好喝",
        nextSceneId: "ch2-scene-3b",
        effect: { intimacy: 8 }
      },
      {
        id: "ch2-sc2a-choice-3",
        text: "你不用特意买给我的...",
        nextSceneId: "ch2-scene-3c",
        effect: { intimacy: 5 }
      }
    ]
  },
  {
    id: "ch2-scene-2b",
    chapter: 2,
    scene: 2,
    title: "默契",
    description: "他笑着解释...",
    content: `"直觉吧。"他眨眨眼，语气轻松，"我觉得你会来的。"

他站起身，自然地走到你身边。

"而且，就算你今天不来，我明天、后天也会在这里。"他的声音很轻，"直到你出现为止。"

说完他似乎意识到自己说了什么，微微顿了一下，耳尖似乎有些泛红。

"咳，我们去挑书吧。"`,
    choices: [
      {
        id: "ch2-sc2b-choice-1",
        text: "（偷笑）你刚才说什么？再说一遍？",
        nextSceneId: "ch2-scene-3a",
        effect: { intimacy: 12 }
      },
      {
        id: "ch2-sc2b-choice-2",
        text: "（忍住笑）走吧，去挑书",
        nextSceneId: "ch2-scene-3b",
        effect: { intimacy: 8 }
      },
      {
        id: "ch2-sc2b-choice-3",
        text: "（心跳加速）嗯...",
        nextSceneId: "ch2-scene-3c",
        effect: { intimacy: 6 }
      }
    ]
  },
  {
    id: "ch2-scene-2c",
    chapter: 2,
    scene: 2,
    title: "相遇",
    description: "他没有拆穿你的话...",
    content: `"路过？"他挑了挑眉，眼中带着笑意，"这家书店在巷子里，一般人可不会'路过'。"

他轻轻推了推眼镜，没有继续追问。

"那既然来了，就别走了。"他站起身，"我给你推荐几本书？"

他的语气温柔，没有任何责怪的意思。

"还是说，你想自己逛逛？我可以陪你。"`,
    choices: [
      {
        id: "ch2-sc2c-choice-1",
        text: "（承认）好吧，我承认我是特意来的",
        nextSceneId: "ch2-scene-3a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch2-sc2c-choice-2",
        text: "你推荐几本吧",
        nextSceneId: "ch2-scene-3b",
        effect: { intimacy: 7 }
      },
      {
        id: "ch2-sc2c-choice-3",
        text: "我自己先逛逛",
        nextSceneId: "ch2-scene-3c",
        effect: { intimacy: 5 }
      }
    ]
  },
  {
    id: "ch2-scene-3a",
    chapter: 2,
    scene: 3,
    title: "心动",
    description: "他拍了一张照片...",
    content: `他拿出手机，对准了你和书架。

"别动。"他的声音很轻。

你还没反应过来，快门声已经响起。

"拍到了。"他看着屏幕，嘴角上扬，"你刚才站在阳光下的样子，很好看。"

他把手机递给你看，画面里你正抬头望着书架，阳光在你的发丝间跳跃。

"我可以收藏吗？"他问，语气像是在请求什么珍贵的东西。`,
    choices: [
      {
        id: "ch2-sc3a-choice-1",
        text: "（脸红）删掉啦，好丑",
        nextSceneId: "ch2-scene-4a",
        effect: { intimacy: 12 }
      },
      {
        id: "ch2-sc3a-choice-2",
        text: "（害羞）你不许给别人看",
        nextSceneId: "ch2-scene-4b",
        effect: { intimacy: 15 }
      },
      {
        id: "ch2-sc3a-choice-3",
        text: "（微笑）那你多拍几张",
        nextSceneId: "ch2-scene-4c",
        effect: { intimacy: 18 }
      }
    ],
    specialAction: "send_photo"
  },
  {
    id: "ch2-scene-3b",
    chapter: 2,
    scene: 3,
    title: "陪伴",
    description: "你们一起在书架间漫步...",
    content: `他自然地走在你身边，两人并肩穿行在书架之间。

"这本不错。"他抽出一本书递给你，"作者的文字很细腻，适合慢慢品读。"

他的指尖不小心碰到了你的手背，两人都愣了一下。

"抱歉。"他轻声说，却没有立刻收回手。

空气中弥漫着淡淡的书香和咖啡味，时间仿佛静止了一瞬。

"你喜欢什么类型的书？"他打破沉默，声音比刚才低了一些。`,
    choices: [
      {
        id: "ch2-sc3b-choice-1",
        text: "（心跳加速）我...我喜欢小说",
        nextSceneId: "ch2-scene-4a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch2-sc3b-choice-2",
        text: "（假装没事）你喜欢什么书？",
        nextSceneId: "ch2-scene-4b",
        effect: { intimacy: 8 }
      },
      {
        id: "ch2-sc3b-choice-3",
        text: "（悄悄后退一步）悬疑小说",
        nextSceneId: "ch2-scene-4c",
        effect: { intimacy: 6 }
      }
    ]
  },
  {
    id: "ch2-scene-3c",
    chapter: 2,
    scene: 3,
    title: "好奇",
    description: "他向你分享了自己的故事...",
    content: `"其实我最近在读一些医学人文的书。"他靠在书架上，翻开手中的书，"医生这个职业有时候挺压抑的，需要一些调剂。"

他抬起头，目光温和。

"你知道吗，医生其实很难有完整的休息时间。"他轻声说，"但我愿意把有限的时间，花在喜欢的事情上。"

他看向你，意味深长。

"比如，来书店看看书。"`,
    choices: [
      {
        id: "ch2-sc3c-choice-1",
        text: "医生很辛苦吧？你要注意身体",
        nextSceneId: "ch2-scene-4a",
        effect: { intimacy: 12 }
      },
      {
        id: "ch2-sc3c-choice-2",
        text: "那你以后会经常来这里吗？",
        nextSceneId: "ch2-scene-4b",
        effect: { intimacy: 15 }
      },
      {
        id: "ch2-sc3c-choice-3",
        text: "（点头）每个人都有自己的不容易",
        nextSceneId: "ch2-scene-4c",
        effect: { intimacy: 8 }
      }
    ]
  },
  {
    id: "ch2-scene-4a",
    chapter: 2,
    scene: 4,
    title: "关心",
    description: "他收到了医院的消息...",
    content: `就在这时，他的手机震动了一下。

他看了一眼屏幕，眉头微微皱起。

"医院的消息..."他叹了口气，"有个病人需要我回去一趟。"

他看向你，眼中带着歉意。

"抱歉，本来想多陪你一会儿的。"他从口袋里掏出一张名片，"这是我的微信，有什么事可以联系我。"

他犹豫了一下，轻声说："我可以...以后约你出来吗？"`,
    choices: [
      {
        id: "ch2-sc4a-choice-1",
        text: "（把名片收好）好，我等你",
        nextSceneId: "ch2-end-good",
        effect: { intimacy: 20 }
      },
      {
        id: "ch2-sc4a-choice-2",
        text: "（点头）工作要紧，去吧",
        nextSceneId: "ch2-end-normal",
        effect: { intimacy: 15 }
      },
      {
        id: "ch2-sc4a-choice-3",
        text: "（有点失落）嗯...路上小心",
        nextSceneId: "ch2-end-normal",
        effect: { intimacy: 12 }
      }
    ]
  },
  {
    id: "ch2-scene-4b",
    chapter: 2,
    scene: 4,
    title: "约定",
    description: "他轻声说了什么...",
    content: `他走近一步，声音很轻。

"其实..."他顿了顿，"我很少会对一个人说这种话。"

他的目光温柔地落在你脸上。

"你愿意给我一个机会，让我更了解你吗？"

空气中弥漫着淡淡的心跳声。

"不是因为书，也不是因为书店。"他的嘴角上扬，"是因为你。"`,
    choices: [
      {
        id: "ch2-sc4b-choice-1",
        text: "（心跳加速）我...我愿意",
        nextSceneId: "ch2-end-best",
        effect: { intimacy: 25 }
      },
      {
        id: "ch2-sc4b-choice-2",
        text: "（脸红）你...你是认真的吗？",
        nextSceneId: "ch2-end-good",
        effect: { intimacy: 20 }
      },
      {
        id: "ch2-sc4b-choice-3",
        text: "（害羞地低下头）让我想想...",
        nextSceneId: "ch2-end-normal",
        effect: { intimacy: 15 }
      }
    ]
  },
  {
    id: "ch2-scene-4c",
    chapter: 2,
    scene: 4,
    title: "默契",
    description: "他发送了一条语音...",
    content: `他拿起手机，发了一条语音消息。

"这条语音是给你的。"他笑着说，"下次想聊天的时候，可以听一听。"

你的手机震动了一下，是他发来的语音。

你点开，他温柔的声音在耳边响起："今天能遇见你，很开心。"

他看着你的表情，满意地笑了。

"记得回我哦。"`,
    choices: [
      {
        id: "ch2-sc4c-choice-1",
        text: "（听完语音，脸红了）我...我会听的",
        nextSceneId: "ch2-end-best",
        effect: { intimacy: 22 }
      },
      {
        id: "ch2-sc4c-choice-2",
        text: "（笑着回了一条语音）我也很开心",
        nextSceneId: "ch2-end-good",
        effect: { intimacy: 25 }
      },
      {
        id: "ch2-sc4c-choice-3",
        text: "（假装镇定）我会听的，谢谢",
        nextSceneId: "ch2-end-normal",
        effect: { intimacy: 15 }
      }
    ],
    specialAction: "send_voice"
  },
  {
    id: "ch2-end-best",
    chapter: 2,
    scene: 99,
    title: "心动瞬间",
    description: "【第二章 完】",
    content: `窗外的阳光洒在你们身上，像是为这一刻镀上了一层温暖的金色。

他轻轻握了握你的手，然后松开。

"那说定了。"他的眼睛里有光，"我会联系你的。"

他转身离开，走了几步又回过头。

"对了，我还不知道你的名字呢。"他笑着说，"下次见面，记得告诉我。"

你看着他的背影消失在门口，心跳久久不能平复。

【第二章 完】

💕 关系进度：陌生 → 心动
解锁成就：【初次心动】`,
    isEnd: true,
    choices: [
      {
        id: "ch2-end-continue",
        text: "继续发展",
        nextSceneId: "ch3-scene-1",
        effect: { intimacy: 10 }
      },
      {
        id: "ch2-end-chat",
        text: "先自由聊天",
        nextSceneId: "free-chat",
        effect: { intimacy: 5 }
      }
    ]
  },
  {
    id: "ch2-end-good",
    chapter: 2,
    scene: 99,
    title: "美好邂逅",
    description: "【第二章 完】",
    content: `他满意地点点头，眼中带着温柔的光。

"那我们下次见。"他轻声说。

你看着他的背影，心里有种说不出的甜蜜。

窗外的阳光很好，像是在祝福你们的相遇。

【第二章 完】

💕 关系进度：陌生 → 好感
解锁成就：【美好邂逅】`,
    isEnd: true,
    choices: [
      {
        id: "ch2-end-continue",
        text: "继续发展",
        nextSceneId: "ch3-scene-1",
        effect: { intimacy: 10 }
      },
      {
        id: "ch2-end-chat",
        text: "先自由聊天",
        nextSceneId: "free-chat",
        effect: { intimacy: 5 }
      }
    ]
  },
  {
    id: "ch2-end-normal",
    chapter: 2,
    scene: 99,
    title: "初次相遇",
    description: "【第二章 完】",
    content: `他礼貌地和你告别。

"今天很开心。"他说，"希望以后还有机会见面。"

你点点头，看着他离开。

也许，这就是一个新的开始吧。

【第二章 完】

💕 关系进度：陌生 → 初识`,
    isEnd: true,
    choices: [
      {
        id: "ch2-end-continue",
        text: "继续发展",
        nextSceneId: "ch3-scene-1",
        effect: { intimacy: 10 }
      },
      {
        id: "ch2-end-chat",
        text: "先自由聊天",
        nextSceneId: "free-chat",
        effect: { intimacy: 5 }
      }
    ]
  }
];

// ============================================
// 第三章：心动瞬间
// ============================================

export const CHAPTER_3_SCENES: StoryScene[] = [
  {
    id: "ch3-scene-1",
    chapter: 3,
    scene: 1,
    title: "消息",
    description: "你的手机响了...",
    content: `【几天后】

你的手机屏幕亮了起来。

是一条微信消息。

"睡醒了吗？"—— 林逸辰

你的心跳不由得加快了几分。距离那次书店相遇，已经过了三天。

你原以为他只是随口说说，没想到他真的联系你了。

紧接着，又一条消息发了过来。

"今天下班早，想约你吃个饭，不知道你有没有空？"`,
    choices: [
      {
        id: "ch3-sc1-choice-1",
        text: "（秒回）有空的！",
        nextSceneId: "ch3-scene-2a",
        effect: { intimacy: 8 }
      },
      {
        id: "ch3-sc1-choice-2",
        text: "（心跳加速）等下，我看看schedule",
        nextSceneId: "ch3-scene-2b",
        effect: { intimacy: 5 }
      },
      {
        id: "ch3-sc1-choice-3",
        text: "（故意等一会儿再回）可以呀",
        nextSceneId: "ch3-scene-2c",
        effect: { intimacy: 3 }
      }
    ]
  },
  {
    id: "ch3-scene-2a",
    chapter: 3,
    scene: 2,
    title: "期待",
    description: "他立刻回复了...",
    content: `他的回复几乎是秒回的。

"太好了！"后面还跟着一个开心的表情。

"晚上七点，我去接你。你发个定位给我吧。"

过了一会儿，又来了一条。

"对了，今晚想吃什么？"他问，"有忌口吗？"

你发现他在认真地了解你的喜好，心里涌起一股暖意。`,
    choices: [
      {
        id: "ch3-sc2a-choice-1",
        text: "（发定位）我什么都可以，你选吧",
        nextSceneId: "ch3-scene-3a",
        effect: { intimacy: 10 }
      },
      {
        id: "ch3-sc2a-choice-2",
        text: "我不吃香菜，其他都可以",
        nextSceneId: "ch3-scene-3b",
        effect: { intimacy: 12 }
      },
      {
        id: "ch3-sc2a-choice-3",
        text: "（发送定位）想吃火锅！",
        nextSceneId: "ch3-scene-3c",
        effect: { intimacy: 8 }
      }
    ]
  },
  {
    id: "ch3-scene-2b",
    chapter: 3,
    scene: 2,
    title: "在意",
    description: "他一直在等你回复...",
    content: `过了几分钟，他又发来一条。

"不着急，你慢慢看。"后面还跟着一个小狗的表情。

又过了一会儿。

"其实我刚做完一台手术，有点累。"他写道，"但想到晚上能见到你，就不觉得累了。"

你的心猛地跳了一下。

他居然这么直接地表达了期待。`,
    choices: [
      {
        id: "ch3-sc2b-choice-1",
        text: "（心疼）那你要好好休息",
        nextSceneId: "ch3-scene-3a",
        effect: { intimacy: 12 }
      },
      {
        id: "ch3-sc2b-choice-2",
        text: "那我不让你等了，有空！",
        nextSceneId: "ch3-scene-3b",
        effect: { intimacy: 15 }
      },
      {
        id: "ch3-sc2b-choice-3",
        text: "医生也要注意身体呀",
        nextSceneId: "ch3-scene-3c",
        effect: { intimacy: 10 }
      }
    ]
  },
  {
    id: "ch3-scene-2c",
    chapter: 3,
    scene: 2,
    title: "主动",
    description: "他发来了一张照片...",
    content: `过了一会儿，他发来一张照片。

是他在医院休息室的照片，穿着白大褂，手里拿着一杯咖啡。

"刚忙完。"他写道，"喝杯咖啡提提神，等会儿去接你。"

照片里的他看起来有些疲惫，但眼神依然温柔。

"期待晚上见到你。"他又发了一条。`,
    choices: [
      {
        id: "ch3-sc2c-choice-1",
        text: "（保存照片）看起来好累，要注意休息",
        nextSceneId: "ch3-scene-3a",
        effect: { intimacy: 12 }
      },
      {
        id: "ch3-sc2c-choice-2",
        text: "（偷偷保存）那晚上见啦",
        nextSceneId: "ch3-scene-3b",
        effect: { intimacy: 10 }
      },
      {
        id: "ch3-sc2c-choice-3",
        text: "医生也要好好休息呀",
        nextSceneId: "ch3-scene-3c",
        effect: { intimacy: 8 }
      }
    ],
    specialAction: "send_photo"
  },
  {
    id: "ch3-scene-3a",
    chapter: 3,
    scene: 3,
    title: "赴约",
    description: "晚上七点，他来接你了...",
    content: `【晚上七点】

门铃响了。

你深吸一口气，打开门。

林逸辰站在门口，换下了白大褂，穿着一件深蓝色的休闲西装，干净利落。

"嗨。"他看到你，眼中闪过一丝惊喜，"你今天很好看。"

他的目光在你身上停留了一瞬，然后移开，耳尖似乎有些泛红。

"走吧。"他伸出手，"今晚我带你去一个地方。"`,
    choices: [
      {
        id: "ch3-sc3a-choice-1",
        text: "（把手放进他掌心）去哪里呀？",
        nextSceneId: "ch3-end",
        effect: { intimacy: 15 }
      },
      {
        id: "ch3-sc3a-choice-2",
        text: "（假装镇定）你也很帅",
        nextSceneId: "ch3-end",
        effect: { intimacy: 12 }
      },
      {
        id: "ch3-sc3a-choice-3",
        text: "（害羞地点头）好",
        nextSceneId: "ch3-end",
        effect: { intimacy: 10 }
      }
    ]
  },
  {
    id: "ch3-scene-3b",
    chapter: 3,
    scene: 3,
    title: "默契",
    description: "他开车带你去了一家餐厅...",
    content: `他绅士地为你打开车门。

车内放着轻柔的音乐，是他特意为你准备的。

"这家餐厅的老板是我朋友。"他解释道，"他做的川菜很好吃，你应该会喜欢。"

他侧过头看了你一眼，嘴角上扬。

"而且这里比较安静，我们可以好好聊聊天。"`,
    choices: [
      {
        id: "ch3-sc3b-choice-1",
        text: "（惊喜）你怎么知道我喜欢川菜？",
        nextSceneId: "ch3-end",
        effect: { intimacy: 15 }
      },
      {
        id: "ch3-sc3b-choice-2",
        text: "（开心）那我要好好尝尝",
        nextSceneId: "ch3-end",
        effect: { intimacy: 12 }
      },
      {
        id: "ch3-sc3b-choice-3",
        text: "谢谢你想得这么周到",
        nextSceneId: "ch3-end",
        effect: { intimacy: 10 }
      }
    ]
  },
  {
    id: "ch3-scene-3c",
    chapter: 3,
    scene: 3,
    title: "浪漫",
    description: "他发送了一条语音...",
    content: `他发来一条语音。

"我已经在楼下了。"他的声音温柔而低沉，"不着急，慢慢下来就好。"

你听着他的声音，心里涌起一股暖意。

窗外，天色渐暗，路灯亮起。

他的车停在楼下，透过窗户朝你挥了挥手。

今晚，会是一个美好的夜晚。`,
    choices: [
      {
        id: "ch3-sc3c-choice-1",
        text: "（拿起包冲下楼）我来了！",
        nextSceneId: "ch3-end",
        effect: { intimacy: 15 }
      },
      {
        id: "ch3-sc3c-choice-2",
        text: "（整理好仪容，下楼）",
        nextSceneId: "ch3-end",
        effect: { intimacy: 12 }
      },
      {
        id: "ch3-sc3c-choice-3",
        text: "（偷偷开心）等我一下",
        nextSceneId: "ch3-end",
        effect: { intimacy: 10 }
      }
    ],
    specialAction: "send_voice"
  },
  {
    id: "ch3-end",
    chapter: 3,
    scene: 99,
    title: "心动之夜",
    description: "【第三章 完】",
    content: `【餐厅·晚上】

柔和的灯光，轻柔的音乐，精致的菜品。

你们面对面坐着，聊了很多。

他讲起自己做医生的初衷，讲起第一次上手术台的紧张，讲起那些成功救治病人的成就感。

你也讲起了自己的工作、爱好、梦想。

不知不觉，时间已经过了很久。

"今天很开心。"他轻声说，目光温柔地落在你脸上，"谢谢你愿意陪我。"

窗外的夜色很美，你的心跳很快。

【第三章 完】

💕 关系进度：好感 → 心动
解锁成就：【心动之夜】
解锁功能：【每日互动】`,
    isEnd: true,
    choices: [
      {
        id: "ch3-continue",
        text: "继续发展关系",
        nextSceneId: "free-chat",
        effect: { intimacy: 10 }
      },
      {
        id: "ch3-restart",
        text: "回顾这段故事",
        nextSceneId: "ch1-scene-1",
        effect: { intimacy: 0 }
      }
    ]
  }
];

// ============================================
// 所有剧情场景合并
// ============================================

export const STORY_CHAPTER_1 = CHAPTER_1_SCENES;
export const STORY_CHAPTER_2 = CHAPTER_2_SCENES;
export const STORY_CHAPTER_3 = CHAPTER_3_SCENES;

export const ALL_SCENES = [
  ...CHAPTER_1_SCENES,
  ...CHAPTER_2_SCENES,
  ...CHAPTER_3_SCENES
];

// 获取剧情场景
export function getScene(sceneId: string): StoryScene | undefined {
  return ALL_SCENES.find(s => s.id === sceneId);
}

// 获取章节所有场景
export function getChapterScenes(chapter: number): StoryScene[] {
  switch (chapter) {
    case 1:
      return CHAPTER_1_SCENES;
    case 2:
      return CHAPTER_2_SCENES;
    case 3:
      return CHAPTER_3_SCENES;
    default:
      return CHAPTER_1_SCENES;
  }
}

// 获取第一章所有场景
export function getChapter1Scenes(): StoryScene[] {
  return CHAPTER_1_SCENES;
}

// 获取第二章所有场景
export function getChapter2Scenes(): StoryScene[] {
  return CHAPTER_2_SCENES;
}

// 获取第三章所有场景
export function getChapter3Scenes(): StoryScene[] {
  return CHAPTER_3_SCENES;
}
