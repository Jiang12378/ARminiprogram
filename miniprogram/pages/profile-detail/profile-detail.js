const { spots } = require("../../data/knowledge");

const storageMap = {
  浏览历史: "browseHistory",
  收藏景点: "favoriteSpots",
  最近问答: "recentQa",
  我的反馈: "feedbackList",
  我的足迹: "footprints",
  导览记录: "guideRecords",
  地图收藏: "mapFavorites",
  消息通知: "messages"
};

const helpData = {
  使用帮助: [
    { title: "选择伴游", desc: "在首页进入选择伴游页面，确认后会同步到导览页面。" },
    { title: "AR扫描", desc: "进入扫描页后授权摄像头，点击拍照识别即可进入导览。" },
    { title: "地图导航", desc: "在地图页授权定位后，可以查看当前位置与校园景点。" },
    { title: "智能问答", desc: "围绕当前景点提问，系统会结合本地知识库回答。" }
  ],
  关于系统: [
    { title: "系统名称", desc: "武汉大学校园AR数字人导览小程序" },
    { title: "核心功能", desc: "伴游选择、AR扫描、校园导览、地图导航和智能问答。" }
  ],
  意见反馈: [
    { title: "内容纠错", desc: "如发现景点介绍不准确，可在反馈中记录问题。" },
    { title: "体验建议", desc: "可记录界面、导览流程和交互体验相关建议。" }
  ]
};

Page({
  data: {
    title: "功能详情",
    isAccount: false,
    isList: false,
    isHelp: false,
    isFeedback: false,
    isEmpty: false,
    showAddFavorite: false,
    showCustomerService: false,
    items: [],
    selectedFeedbackType: "",
    feedbackContent: "",
    contactInput: "",
    userInfo: {
      avatarUrl: "",
      nickName: "",
      phone: ""
    },
    nicknameInput: "",
    phoneInput: ""
  },

  onLoad(options) {
    const title = decodeURIComponent(options.title || "功能详情");
    wx.setNavigationBarTitle({ title });
    this.setData({ title });

    if (title === "账号设置") {
      this.loadAccount();
      return;
    }

    if (storageMap[title]) {
      this.loadList(title);
      return;
    }

    if (title === "意见反馈") {
      this.loadFeedback();
      return;
    }

    this.setData({
      isHelp: true,
      items: helpData[title] || [{ title, desc: "暂无更多内容" }]
    });
  },

  loadAccount() {
    const userInfo = wx.getStorageSync("userInfo") || {
      avatarUrl: "",
      nickName: "武大访客",
      phone: ""
    };
    this.setData({
      isAccount: true,
      userInfo,
      nicknameInput: userInfo.nickName || "",
      phoneInput: userInfo.phone || ""
    });
  },

  loadList(title) {
    const key = storageMap[title];
    const items = wx.getStorageSync(key) || [];
    this.setData({
      isList: true,
      isEmpty: items.length === 0,
      showAddFavorite: title === "收藏景点",
      showCustomerService: title === "意见反馈" || title === "我的反馈",
      items: this.normalizeItems(items)
    });
  },

  loadFeedback() {
    this.setData({
      isFeedback: true,
      items: this.buildFeedbackItems("")
    });
  },

  buildFeedbackItems(selectedTitle) {
    return helpData["意见反馈"].map((item) => Object.assign({}, item, {
      activeClass: selectedTitle === item.title ? "active" : ""
    }));
  },

  normalizeItems(items) {
    return items.map((item) => {
      if (typeof item === "string") {
        return { title: item, desc: "本地记录" };
      }
      return {
        title: item.title || "本地记录",
        desc: item.desc || "本地记录",
        sceneId: item.sceneId || "",
        coverImage: this.getSpotCover(item.sceneId)
      };
    });
  },

  getSpotCover(sceneId) {
    const spot = spots.find((item) => item.id === sceneId);
    return spot ? spot.coverImage : "/assets/spots/cover_yinghua_01.jpg";
  },

  onChooseAvatar(event) {
    this.setData({
      "userInfo.avatarUrl": event.detail.avatarUrl
    });
  },

  onNicknameInput(event) {
    this.setData({
      nicknameInput: event.detail.value
    });
  },

  onPhoneInput(event) {
    this.setData({
      phoneInput: event.detail.value
    });
  },

  selectFeedbackType(event) {
    const selectedFeedbackType = event.currentTarget.dataset.title;
    this.setData({
      selectedFeedbackType,
      items: this.buildFeedbackItems(selectedFeedbackType)
    });
  },

  onFeedbackInput(event) {
    this.setData({ feedbackContent: event.detail.value });
  },

  onContactInput(event) {
    this.setData({ contactInput: event.detail.value });
  },

  submitFeedback() {
    const content = this.data.feedbackContent.trim();
    if (!content) {
      wx.showToast({ title: "请先填写反馈内容", icon: "none" });
      return;
    }
    const item = {
      title: this.data.selectedFeedbackType,
      desc: content,
      contact: this.data.contactInput.trim(),
      createdAt: Date.now()
    };
    const list = wx.getStorageSync("feedbackList") || [];
    wx.setStorageSync("feedbackList", [item].concat(list).slice(0, 20));
    this.setData({
      feedbackContent: "",
      contactInput: ""
    });
    wx.showToast({ title: "反馈已提交" });
  },

  saveAccount() {
    const userInfo = {
      avatarUrl: this.data.userInfo.avatarUrl || "/assets/spots/cover_yinghua_01.jpg",
      nickName: this.data.nicknameInput || "武大访客",
      phone: this.data.phoneInput || "",
      registeredAt: Date.now()
    };
    wx.setStorageSync("userInfo", userInfo);
    this.setData({ userInfo });
    wx.showToast({ title: "已保存" });
  },

  clearPhone() {
    this.setData({ phoneInput: "" });
    wx.showToast({ title: "已解绑手机号", icon: "none" });
  },

  logout() {
    wx.showModal({
      title: "退出登录",
      content: "退出后将清除本地用户资料。",
      success: (res) => {
        if (!res.confirm) return;
        wx.removeStorageSync("userInfo");
        wx.showToast({ title: "已退出" });
        setTimeout(() => wx.navigateBack(), 500);
      }
    });
  },

  goMap() {
    wx.switchTab({ url: "/pages/map/map" });
  },

  addDemoFavorite() {
    const item = {
      title: spots[0].shortName,
      desc: spots[0].location,
      sceneId: spots[0].id
    };
    const list = wx.getStorageSync("favoriteSpots") || [];
    if (!list.find((entry) => entry.sceneId === item.sceneId)) {
      list.unshift(item);
      wx.setStorageSync("favoriteSpots", list);
    }
    this.loadList(this.data.title);
  },

  openRecord(event) {
    const sceneId = event.currentTarget.dataset.scene;
    if (!sceneId) return;
    wx.setStorageSync("mapTargetSceneId", sceneId);
    wx.switchTab({ url: "/pages/map/map" });
  }
});
