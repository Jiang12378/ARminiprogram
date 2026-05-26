Page({
  data: {
    userInfo: {
      avatarUrl: "",
      nickName: ""
    },
    hasUserInfo: false,
    displayName: "武大访客",
    nicknameInput: "",
    services: [
      { name: "浏览历史", icon: "/assets/icons/history.png" },
      { name: "收藏景点", icon: "/assets/icons/favorite.png" },
      { name: "最近问答", icon: "/assets/icons/recent-qa.png" },
      { name: "我的反馈", icon: "/assets/icons/feedback.png" }
    ],
    common: [
      { name: "我的足迹", icon: "/assets/icons/footprint.png" },
      { name: "导览记录", icon: "/assets/icons/record.png" },
      { name: "地图收藏", icon: "/assets/icons/map-save.png" },
      { name: "消息通知", icon: "/assets/icons/notice.png" }
    ],
    settings: [
      { name: "账号设置", icon: "/assets/icons/account.png" },
      { name: "使用帮助", icon: "/assets/icons/help.png" },
      { name: "关于系统", icon: "/assets/icons/about.png" },
      { name: "意见反馈", icon: "/assets/icons/feedback.png" }
    ]
  },

  onShow() {
    const userInfo = wx.getStorageSync("userInfo");
    if (userInfo && userInfo.nickName) {
      this.setData({
        userInfo,
        hasUserInfo: true,
        displayName: userInfo.nickName,
        nicknameInput: userInfo.nickName
      });
    } else {
      this.setData({
        hasUserInfo: false,
        displayName: "武大访客"
      });
    }
  },

  onChooseAvatar(event) {
    const avatarUrl = event.detail.avatarUrl;
    this.setData({
      "userInfo.avatarUrl": avatarUrl
    });
  },

  onNicknameInput(event) {
    this.setData({
      nicknameInput: event.detail.value,
      "userInfo.nickName": event.detail.value
    });
  },

  registerUser() {
    const nickName = this.data.nicknameInput || "武大访客";
    const avatarUrl = this.data.userInfo.avatarUrl || "/assets/spots/cover_yinghua_01.jpg";
    const userInfo = {
      nickName,
      avatarUrl,
      registeredAt: Date.now()
    };

    wx.login({
      success: (res) => {
        userInfo.loginCode = res.code || "";
        wx.setStorageSync("userInfo", userInfo);
        this.setData({
          userInfo,
          hasUserInfo: true,
          displayName: userInfo.nickName
        });
        wx.showToast({ title: "注册成功" });
      },
      fail: () => {
        wx.setStorageSync("userInfo", userInfo);
        this.setData({
          userInfo,
          hasUserInfo: true,
          displayName: userInfo.nickName
        });
        wx.showToast({ title: "已保存资料" });
      }
    });
  },

  tapItem(event) {
    const name = event.currentTarget.dataset.name;
    wx.navigateTo({
      url: `/pages/profile-detail/profile-detail?title=${encodeURIComponent(name)}`
    });
  },

  goTipMap() {
    wx.switchTab({ url: "/pages/map/map" });
  }
});
