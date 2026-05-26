const { spots, getCompanionById } = require("../../data/knowledge");

Page({
  data: {
    companion: getCompanionById("xqn"),
    recommend: spots[0]
  },

  onShow() {
    const app = getApp();
    const selectedCompanionId = wx.getStorageSync("selectedCompanionId") || app.globalData.selectedCompanionId || "xqn";
    this.setData({
      companion: getCompanionById(selectedCompanionId)
    });
  },

  goCompanion() {
    wx.navigateTo({ url: "/pages/companion/companion" });
  },

  goArScan() {
    wx.navigateTo({ url: "/pages/ar-scan/ar-scan" });
  },

  goGuide() {
    wx.navigateTo({ url: "/pages/campus-scan/campus-scan" });
  },

  goQa() {
    wx.navigateTo({ url: "/pages/qa/qa?sceneId=sakura_road" });
  },

  goMap() {
    wx.switchTab({ url: "/pages/map/map" });
  }
});
