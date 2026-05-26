const cloud = require("wx-server-sdk");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const demoScenes = {
  sakura_road: {
    sceneId: "sakura_road",
    sceneName: "樱花大道 / 老斋舍",
    confidence: 0.92,
    layout: "full"
  },
  old_library: {
    sceneId: "old_library",
    sceneName: "武汉大学老图书馆",
    confidence: 0.9,
    layout: "full"
  },
  science_building: {
    sceneId: "science_building",
    sceneName: "武汉大学理学楼 / 老理学楼",
    confidence: 0.89,
    layout: "half"
  }
};

exports.main = async (event) => {
  const sceneId = event.sceneId || "sakura_road";
  const result = demoScenes[sceneId] || demoScenes.sakura_road;

  return {
    success: true,
    mode: "local",
    message: "已返回场景识别结果。",
    result
  };
};
