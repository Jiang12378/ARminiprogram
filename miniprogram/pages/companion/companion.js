const { companions } = require("../../data/knowledge");

Page({
  data: {
    companions: [],
    selectedId: "xqn"
  },

  onLoad() {
    const selectedId = wx.getStorageSync("selectedCompanionId") || "xqn";
    this.setData({
      selectedId,
      companions: this.buildCompanions(selectedId)
    });
  },

  selectCompanion(event) {
    const { id, available } = event.currentTarget.dataset;
    if (!available) {
      wx.showToast({ title: "该伴游暂未开放", icon: "none" });
      return;
    }
    const app = getApp();
    app.globalData.selectedCompanionId = id;
    wx.setStorageSync("selectedCompanionId", id);
    this.setData({
      selectedId: id,
      companions: this.buildCompanions(id)
    });
    wx.showToast({ title: "已选择伴游" });
  },

  buildCompanions(selectedId) {
    return companions.map((item) => Object.assign({}, item, {
      cardClass: selectedId === item.id ? "active" : "",
      buttonText: selectedId === item.id ? "已选择" : "选择Ta",
      showMascot: !item.avatarImage && item.id === "xqn",
      showNameAvatar: !item.avatarImage && item.id !== "xqn",
      unavailable: !item.available
    }));
  }
});
