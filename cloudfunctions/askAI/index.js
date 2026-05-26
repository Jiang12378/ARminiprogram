const cloud = require("wx-server-sdk");
const https = require("https");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const knowledge = {
  sakura_road: {
    name: "樱花大道 / 老斋舍",
    summary: "樱花大道位于武汉大学老斋舍前，是武大最具辨识度的校园景观之一。老斋舍建成于 1931 年，常被称为“樱花城堡”。",
    facts: [
      "春季樱花盛开时，浅粉色花枝与老建筑交织，形成武大代表性校园意象。",
      "适合设置“樱花季历史”“建筑风格”“拍照打卡”和数字人彩蛋互动。"
    ]
  },
  old_library: {
    name: "武汉大学老图书馆",
    summary: "老图书馆是武汉大学早期建筑群中的标志性建筑之一，建成于 1935 年，现常作为校史展示与校园文化象征来呈现。",
    facts: [
      "老图书馆建在较高地势上，拾级而上才能抵达，形成强烈的仪式感。",
      "适合讲解建筑解读、武大校史记忆和从樱花大道到老图书馆的空间关系。"
    ]
  },
  science_building: {
    name: "武汉大学理学楼 / 老理学楼",
    summary: "理学楼位于老斋舍东侧，是武汉大学早期建筑群中的重要教学建筑，主体建筑具有八角墙体和拜占庭式钢筋混凝土穹顶。",
    facts: [
      "圆形穹顶与方形建筑体量之间的对照，常被解释为“天圆地方”的空间表达。",
      "曾承担理科教学、实验和标本展示等功能，适合讲解科学教育传统。"
    ]
  }
};

function requestJson(url, apiKey, payload) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const req = https.request({
      hostname: parsedUrl.hostname,
      path: `${parsedUrl.pathname}${parsedUrl.search}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      }
    }, (res) => {
      let raw = "";
      res.on("data", (chunk) => {
        raw += chunk;
      });
      res.on("end", () => {
        try {
          const data = JSON.parse(raw || "{}");
          if (res.statusCode < 200 || res.statusCode >= 300) {
            reject(new Error(data.error && data.error.message ? data.error.message : `AI API status ${res.statusCode}`));
            return;
          }
          resolve(data);
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on("error", reject);
    req.write(JSON.stringify(payload));
    req.end();
  });
}

function buildLocalAnswer(scene, question) {
  let answer = `${scene.name}相关资料：${scene.summary}`;

  if (question.includes("附近") || question.includes("周边")) {
    answer = "附近可以继续参观樱花大道、老图书馆、理学楼等早期建筑群点位，适合组成一条校园历史建筑游览路线。";
  } else if (question.includes("时间") || question.includes("花期")) {
    answer = "樱花大道通常在春季更适合观赏，具体花期会受到天气和学校安排影响，正式系统可接入学校公告或运营维护数据。";
  } else if (question.includes("路线") || question.includes("前往")) {
    answer = `可以在地图页面选择“${scene.name}”作为目的地，系统会展示当前位置到目标点的演示路线。`;
  }

  return answer;
}

exports.main = async (event) => {
  const scene = knowledge[event.sceneId] || knowledge.sakura_road;
  const question = event.question || "";
  const apiKey = process.env.AI_API_KEY || process.env.ZHIPU_API_KEY || "";
  const apiUrl = process.env.AI_API_URL || "https://open.bigmodel.cn/api/paas/v4/chat/completions";
  const model = process.env.AI_MODEL || "glm-4-flash";

  if (apiKey) {
    try {
      const data = await requestJson(apiUrl, apiKey, {
        model,
        messages: [
          {
            role: "system",
            content: "你是武汉大学校园AR数字人导览助手。回答要简洁、友好，围绕用户当前识别到的景点或馆藏对象，不编造具体数据。"
          },
          {
            role: "user",
            content: [
              `当前识别对象：${scene.name}`,
              `对象简介：${scene.summary}`,
              `补充资料：${scene.facts.join("；")}`,
              `用户问题：${question}`
            ].join("\n")
          }
        ],
        temperature: 0.6
      });
      const answer = data.choices && data.choices[0] && data.choices[0].message
        ? data.choices[0].message.content
        : "";

      if (answer) {
        return {
          success: true,
          provider: "ai-api",
          model,
          scene: scene.name,
          answer,
          references: scene.facts
        };
      }
    } catch (error) {
      return {
        success: true,
        provider: "local-fallback",
        scene: scene.name,
        answer: buildLocalAnswer(scene, question),
        references: scene.facts,
        errorMessage: error.message
      };
    }
  }

  return {
    success: true,
    provider: "local-fallback",
    scene: scene.name,
    answer: buildLocalAnswer(scene, question),
    references: scene.facts
  };
};
