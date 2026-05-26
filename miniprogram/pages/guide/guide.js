const { getSpotById, getCompanionById, spots } = require("../../data/knowledge");

Page({
  data: {
    spot: getSpotById("sakura_road"),
    companion: getCompanionById("xqn"),
    layout: "full",
    fromSource: "",
    stageClass: "full",
    digitalHumanImage: getCompanionById("xqn").fullBodyImage,
    recommendations: spots.slice(0, 3)
  },

  onLoad(options) {
    const app = getApp();
    const sceneId = options.sceneId || app.globalData.currentSceneId || "sakura_road";
    const companionId = wx.getStorageSync("selectedCompanionId") || app.globalData.selectedCompanionId || "xqn";
    const spot = getSpotById(sceneId);
    const companion = getCompanionById(companionId);
    const layout = options.layout || "full";
    const fromSource = options.from || "";
    this.setData({
      spot,
      companion,
      layout,
      fromSource,
      stageClass: layout === "half" ? "half" : "full",
      digitalHumanImage: layout === "half" ? companion.halfBodyImage : companion.fullBodyImage
    });
    wx.setStorageSync("lastSceneId", sceneId);
    this.writeRecord("browseHistory", spot);
    this.writeRecord("guideRecords", {
      title: `完成${spot.shortName}导览`,
      desc: spot.location,
      sceneId: spot.id
    });
  },

  writeRecord(key, value) {
    const item = value.title ? value : {
      title: value.shortName,
      desc: value.location,
      sceneId: value.id
    };
    const list = wx.getStorageSync(key) || [];
    const next = [item].concat(list.filter((entry) => entry.sceneId !== item.sceneId)).slice(0, 20);
    wx.setStorageSync(key, next);
  },

  favoriteSpot() {
    this.writeRecord("favoriteSpots", this.data.spot);
    this.writeRecord("mapFavorites", this.data.spot);
    wx.showToast({ title: "已收藏" });
  },

  goQa() {
    wx.navigateTo({ url: `/pages/qa/qa?sceneId=${this.data.spot.id}` });
  },

  goDigitalGuide() {
    wx.navigateTo({
      url: `/pages/digital-guide/digital-guide?sceneId=${this.data.spot.id}&layout=${this.data.layout}`
    });
  },

  rescan() {
    const url = this.data.fromSource === "campus-scan" ? "/pages/campus-scan/campus-scan" : "/pages/ar-scan/ar-scan";
    wx.navigateTo({ url });
  },

  takePhoto() {
    wx.navigateTo({
      url: `/pages/ar-photo/ar-photo?sceneId=${this.data.spot.id}&layout=${this.data.layout}`
    });
  },

  goMap() {
    wx.switchTab({ url: "/pages/map/map" });
  }
});
