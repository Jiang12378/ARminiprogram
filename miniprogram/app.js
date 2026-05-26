App({
  globalData: {
    selectedCompanionId: "xqn",
    currentSceneId: ""
  },

  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: "arai-demo-env",
        traceUser: true
      });
    }
    const selectedCompanionId = wx.getStorageSync("selectedCompanionId") || "xqn";
    this.globalData.selectedCompanionId = selectedCompanionId;
  }
});
