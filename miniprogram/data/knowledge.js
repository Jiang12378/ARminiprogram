const companions = [
  {
    id: "xqn",
    name: "小千年",
    type: "趣味型伴游",
    intro: "活泼的校园探索伙伴，适合AR互动、彩蛋提示和轻松讲解。",
    style: "轻松、亲切、带一点探索感",
    recommended: 1021,
    available: true,
    avatarImage: "/assets/characters/xqn/avatar.png",
    fullBodyImage: "/assets/characters/xqn/full-body.png",
    halfBodyImage: "/assets/characters/xqn/half-body.png",
    happyImage: "/assets/characters/xqn/happy.png",
    thinkingImage: "/assets/characters/xqn/thinking.png",
    idleFrames: [
      "/assets/characters/xqn/idle-01.png",
      "/assets/characters/xqn/idle-02.png",
      "/assets/characters/xqn/idle-03.png"
    ],
    talkFrames: [
      "/assets/characters/xqn/talk-01.png",
      "/assets/characters/xqn/talk-02.png"
    ]
  },
  {
    id: "yulan",
    name: "于兰",
    type: "知识型伴游",
    intro: "偏学术讲解风格，适合建筑历史、校史文化与深度导览。",
    style: "清晰、专业、知识密度高",
    recommended: 1211,
    available: false,
    avatarImage: "/assets/characters/yulan/avatar.png"
  },
  {
    id: "luke",
    name: "Luke",
    type: "路线型伴游",
    intro: "适合初次游览校园，偏路线建议和打卡安排。",
    style: "直接、友好、重视路径效率",
    recommended: 1100,
    available: false,
    avatarImage: "/assets/characters/luke/avatar.png"
  },
  {
    id: "hanmin",
    name: "汉民",
    type: "文化型伴游",
    intro: "侧重传统文化表达，适合人文景观与校园故事讲述。",
    style: "沉稳、古典、叙事感强",
    recommended: 269,
    available: false,
    avatarImage: "/assets/characters/hanmin/avatar.png"
  }
];

const spots = [
  {
    id: "sakura_road",
    name: "樱花大道 / 老斋舍",
    shortName: "樱花大道",
    location: "文理学部樱园区域，老斋舍前方道路及台阶一带",
    tags: ["热门", "春季推荐", "历史建筑"],
    confidence: 0.92,
    coverColor: "#f7c9d9",
    coverImage: "/assets/spots/cover_yinghua_01.jpg",
    recognitionImages: [
      "/assets/spots/recognition/sakura-road/rec_yinghua_01.jpg",
      "/assets/spots/recognition/sakura-road/rec_yinghua_02.jpg",
      "/assets/spots/recognition/sakura-road/rec_yinghua_03.jpg",
      "/assets/spots/recognition/sakura-road/rec_yinghua_04.jpg",
      "/assets/spots/recognition/sakura-road/rec_yinghua_05.jpg"
    ],
    imageSourceNote: "Wikimedia Commons 有“武汉大学老斋舍前的樱花大道”相关开放图片，可根据许可要求署名使用。",
    summary: "樱花大道位于武汉大学老斋舍前，是武大最具辨识度的校园景观之一。老斋舍又称樱园宿舍，因临近樱花景观，也常被称为“樱花城堡”。",
    guideText: "欢迎来到武汉大学樱花大道。这里不仅是每年春天最受关注的赏樱地点，也是武大历史建筑与自然景观结合最紧密的空间。你眼前的老斋舍建于民国时期，建筑沿山势展开，灰色花岗岩墙面显得厚重沉稳，红色窗框和绿色琉璃瓦又让建筑具有鲜明的中式审美。每到樱花盛开时，浅粉色花枝与老建筑交织在一起，形成武大最具代表性的校园意象。",
    knowledge: [
      "老斋舍建成于 1931 年，依狮子山南坡而建。",
      "灰色花岗岩立面、拱门、台阶、红色窗框和绿色琉璃瓦共同构成武大经典视觉符号。",
      "该点位适合设置“樱花季历史”“建筑风格”“拍照打卡”三类讲解内容，也适合触发数字人彩蛋互动。"
    ],
    qa: [
      {
        q: "为什么这里叫樱花大道？",
        a: "因为道路两侧和老斋舍周边种植有大量樱花，春季开放时形成连续花廊，是武汉大学最具代表性的赏樱空间。"
      },
      {
        q: "老斋舍为什么又叫“樱花城堡”？",
        a: "老斋舍位于樱花大道旁，建筑体量较大，拱门、台阶和坡地布局使其具有类似城堡的视觉效果，因此常被称为“樱花城堡”。"
      },
      {
        q: "这里适合做什么 AR 彩蛋？",
        a: "可以设计“樱花飘落”“数字人拍照合影”“收集樱花记忆卡”等轻量互动，不需要复杂 3D 建模，也能增强沉浸感。"
      }
    ],
    map: {
      latitude: 30.5408,
      longitude: 114.3609
    }
  },
  {
    id: "old_library",
    name: "武汉大学老图书馆",
    shortName: "老图书馆",
    location: "樱园老斋舍上方，靠近武汉大学早期建筑群核心区域",
    tags: ["历史建筑", "校史记忆"],
    confidence: 0.9,
    coverColor: "#d5e7ff",
    coverImage: "/assets/spots/cover_old_library_01.jpg",
    recognitionImages: [
      "/assets/spots/recognition/old-library/rec_oldlib_01.jpg",
      "/assets/spots/recognition/old-library/rec_oldlib_02.jpg",
      "/assets/spots/recognition/old-library/rec_oldlib_03.jpg",
      "/assets/spots/recognition/old-library/rec_oldlib_04.jpg",
      "/assets/spots/recognition/old-library/rec_oldlib_05.jpg"
    ],
    imageSourceNote: "Wikimedia Commons 有“Wuhan University Old Library”相关开放图片，可根据 CC BY-SA 3.0 等许可要求署名使用。",
    summary: "老图书馆是武汉大学早期建筑群中的标志性建筑之一，建成于 1935 年，现常作为校史展示与校园文化象征来呈现。",
    guideText: "这里是武汉大学老图书馆，也是很多人心中最能代表武大精神气质的建筑之一。它建在较高地势上，拾级而上才能抵达，形成了强烈的仪式感。老图书馆不仅承担过知识保存和学习阅读的功能，也逐渐成为校园历史记忆的象征。建筑外观融合中西形式，既有现代大学建筑的功能逻辑，又通过屋顶、檐部和台基体现传统建筑意象。",
    knowledge: [
      "老图书馆建成于 1935 年，是武汉大学早期建筑群中的标志性建筑之一。",
      "它位于樱园老斋舍上方，与台阶、山势和周边建筑共同构成武大早期校园轴线的重要部分。",
      "该点位适合设置“老图书馆建筑解读”“武大校史记忆”“从樱花大道到老图书馆的空间关系”等讲解内容。"
    ],
    qa: [
      {
        q: "老图书馆为什么重要？",
        a: "它是武汉大学早期校园建筑的重要组成部分，长期承载图书馆、校史展示和校园文化象征等意义。"
      },
      {
        q: "为什么老图书馆要建在高处？",
        a: "它依托珞珈山地形展开，形成拾级而上的空间体验，也强化了校园主轴线和建筑的纪念性。"
      },
      {
        q: "这个点适合什么 AR 展示？",
        a: "可以让数字人从台阶或建筑前出现，讲解“百年武大”“老图书馆与校史”，也可以加入旧照片浮层对比。"
      }
    ],
    map: {
      latitude: 30.54083,
      longitude: 114.36111
    }
  },
  {
    id: "science_building",
    name: "武汉大学理学楼 / 老理学楼",
    shortName: "理学楼",
    location: "文理学部早期建筑群区域，位于老斋舍东侧、九一二操场附近",
    tags: ["历史建筑", "教学空间"],
    confidence: 0.89,
    coverColor: "#d9e0e8",
    coverImage: "/assets/spots/cover_science_building_01.webp",
    recognitionImages: [
      "/assets/spots/recognition/science-building/rec_science_01.webp",
      "/assets/spots/recognition/science-building/rec_science_02.webp",
      "/assets/spots/recognition/science-building/rec_science_03.webp",
      "/assets/spots/recognition/science-building/rec_science_04.webp",
      "/assets/spots/recognition/science-building/rec_science_05.webp"
    ],
    summary: "理学楼位于老斋舍东侧，是武汉大学早期建筑群中的重要教学建筑。建筑分两期建成，主体建筑具有八角墙体和拜占庭式钢筋混凝土穹顶。",
    guideText: "现在我们看到的是武汉大学理学楼。它不仅是一栋教学建筑，也是一件具有鲜明象征意味的建筑作品。理学楼最突出的特点是圆形穹顶与方形建筑体量之间的对照，这种形式常被解释为“天圆地方”的空间表达。建筑的红色窗框、灰色墙面与绿色琉璃瓦延续了武大早期建筑群的整体风格。它曾经承担理科教学、实验和标本展示等功能，见证了武大理科教育的发展。",
    knowledge: [
      "理学楼主体建筑具有八角墙体和拜占庭式钢筋混凝土穹顶，体现“天圆地方”的建筑观念。",
      "建筑内部曾设阶梯教室、标本室、模型室等教学空间。",
      "该点位适合重点讲解“建筑造型”“科学教育传统”和“早期大学教学空间”。"
    ],
    qa: [
      {
        q: "理学楼最有特点的地方是什么？",
        a: "最有特点的是圆形穹顶与方形建筑体量形成的对比，体现出“天圆地方”的建筑意象。"
      },
      {
        q: "理学楼过去主要用来做什么？",
        a: "它主要承担理科教学和实验功能，曾设置阶梯教室、标本室、模型室等教学空间。"
      },
      {
        q: "为什么它适合做 AR 识别点？",
        a: "理学楼有清晰的建筑轮廓、穹顶、红窗和灰墙等视觉特征，便于作为图像识别或样例匹配对象。"
      }
    ],
    map: {
      latitude: 30.54165,
      longitude: 114.36004
    }
  },
  {
    id: "blindness_book",
    name: "失明症漫记",
    shortName: "失明症漫记",
    location: "武汉大学图书馆馆藏图书",
    tags: ["图书识别", "馆藏导览", "文学阅读"],
    confidence: 0.91,
    coverColor: "#eef3f8",
    coverImage: "/assets/spots/cover_old_library_01.jpg",
    recognitionImages: [
      "/assets/recognition/demo/blindness_01.jpg",
      "/assets/recognition/demo/blindness_02.jpg",
      "/assets/recognition/demo/blindness_03.jpg"
    ],
    summary: "《失明症漫记》是武汉大学图书馆可用于演示图书识别与馆藏导览的书籍目标。识别成功后，系统可展示书籍信息、阅读提示和相关问答。",
    guideText: "你识别到的是《失明症漫记》。在本系统演示中，它代表武汉大学图书馆内的馆藏图书识别场景。相比建筑识别，图书识别更适合展示近距离图像比对、馆藏资料讲解和阅读推荐功能。识别成功后，数字人可以围绕书名、作者、主题、馆藏位置和延伸阅读进行讲解，让图书馆导览不仅停留在空间导航，也能延伸到具体书籍内容。",
    knowledge: [
      "该目标用于演示图书馆场景下的本地图像识别。",
      "识别对象可以是图书封面、书脊或书架中的图书局部。",
      "识别成功后适合展示馆藏介绍、阅读推荐和智能问答。"
    ],
    qa: [
      {
        q: "这本书适合做什么演示？",
        a: "它适合演示图书馆内的图书识别、馆藏讲解、阅读推荐和智能问答流程。"
      },
      {
        q: "为什么要识别一本书？",
        a: "识别一本书可以说明系统不仅能识别校园建筑，也能识别更小、更具体的文化对象，扩展到图书馆导览场景。"
      },
      {
        q: "识别成功后可以展示什么？",
        a: "可以展示书籍简介、馆藏位置、主题关键词、相关书目推荐，以及与书籍内容相关的问答。"
      }
    ],
    map: {
      latitude: 30.54083,
      longitude: 114.36111
    }
  }
];

function getSpotById(id) {
  return spots.find((item) => item.id === id) || spots[0];
}

function getCompanionById(id) {
  return companions.find((item) => item.id === id) || companions[0];
}

module.exports = {
  companions,
  spots,
  getSpotById,
  getCompanionById
};
