const { getSpotById, spots } = require("../../data/knowledge");

Page({
  data: {
    spot: getSpotById("sakura_road"),
    inputValue: "",
    inputPlaceholder: "请输入您想了解的问题",
    loading: false,
    recording: false,
    voiceBtnClass: "",
    voiceIcon: "/assets/icons/voice-input.png",
    suggestions: ["为什么这里叫樱花大道？", "老图书馆为什么重要？", "理学楼最有特点的地方是什么？"],
    messages: []
  },

  onLoad(options) {
    this.initRecorder();
    const sceneId = options.sceneId || wx.getStorageSync("lastSceneId") || "sakura_road";
    const spot = getSpotById(sceneId);
    this.setData({
      spot,
      messages: [
        {
          role: "assistant",
          rowClass: "assistant",
          avatarText: "AI",
          avatarImage: "/assets/ai/avatar.png",
          content: `你好，我是校园导览助手。当前上下文是${spot.name}，你可以询问景点历史、路线或周边推荐。`,
          time: "10:28"
        }
      ]
    });
  },

  onUnload() {
    if (this.data.recording && this.recorder) {
      this.recorder.stop();
    }
  },

  initRecorder() {
    this.recorder = wx.getRecorderManager();
    this.recorder.onStop(() => {
      const text = this.mockVoiceResult();
      this.setData({
        recording: false,
        voiceBtnClass: "",
        voiceIcon: "/assets/icons/voice-input.png",
        inputPlaceholder: "请输入您想了解的问题",
        inputValue: text
      });
      wx.showToast({ title: "语音已识别", icon: "none" });
    });
    this.recorder.onError(() => {
      this.setData({
        recording: false,
        voiceBtnClass: "",
        voiceIcon: "/assets/icons/voice-input.png",
        inputPlaceholder: "请输入您想了解的问题"
      });
      wx.showToast({ title: "录音失败，请重试", icon: "none" });
    });
  },

  toggleVoiceInput() {
    if (this.data.loading) return;
    if (this.data.recording) {
      this.recorder.stop();
      return;
    }
    wx.authorize({
      scope: "scope.record",
      success: () => this.startRecord(),
      fail: () => {
        wx.showModal({
          title: "需要麦克风权限",
          content: "请允许录音权限后使用语音输入。",
          confirmText: "去设置",
          success: (res) => {
            if (res.confirm) wx.openSetting();
          }
        });
      }
    });
  },

  startRecord() {
    this.setData({
      recording: true,
      voiceBtnClass: "recording",
      voiceIcon: "/assets/icons/voice-input-active.png",
      inputPlaceholder: "正在聆听，再次点击结束"
    });
    this.recorder.start({
      duration: 60000,
      sampleRate: 16000,
      numberOfChannels: 1,
      encodeBitRate: 96000,
      format: "mp3"
    });
  },

  mockVoiceResult() {
    return `请介绍${this.data.spot.shortName}`;
  },

  onInput(event) {
    this.setData({ inputValue: event.detail.value });
  },

  askSuggestion(event) {
    this.setData({ inputValue: event.currentTarget.dataset.question });
    this.send();
  },

  send() {
    const question = this.data.inputValue.trim();
    if (!question || this.data.loading) return;

    const userMessage = {
      role: "user",
      rowClass: "user",
      avatarText: "我",
      content: question,
      time: this.formatTime()
    };
    this.setData({
      inputValue: "",
      loading: true,
      messages: this.data.messages.concat(userMessage)
    });

    setTimeout(() => this.appendAnswer(this.localAnswer(question)), 400);
  },

  appendAnswer(answer) {
    this.setData({
      loading: false,
      messages: this.data.messages.concat({
        role: "assistant",
        rowClass: "assistant",
        avatarText: "AI",
        avatarImage: "/assets/ai/avatar.png",
        content: answer,
        time: this.formatTime()
      })
    });
  },

  localAnswer(question) {
    const spot = this.data.spot;
    const allQa = spots.reduce((list, item) => list.concat(item.qa), []);
    const matched = allQa.find((item) => question.indexOf(item.q.replace("？", "")) !== -1 || item.q.indexOf(question) !== -1);
    if (matched) return matched.a;
    if (question.indexOf("附近") !== -1 || question.indexOf("周边") !== -1) {
      return "你可以继续参观樱花大道、理学楼、万林艺术博物馆等景点，不同区域各有特色，适合结合导览路线游览。";
    }
    if (question.indexOf("路线") !== -1 || question.indexOf("前往") !== -1) {
      return `可以从地图页面选择“${spot.shortName}”作为目的地，页面会展示步行时间和推荐路线卡片。`;
    }
    return `${spot.name}相关资料：${spot.knowledge[0] || spot.summary}`;
  },

  formatTime() {
    const date = new Date();
    const hour = `${date.getHours()}`.padStart(2, "0");
    const minute = `${date.getMinutes()}`.padStart(2, "0");
    return `${hour}:${minute}`;
  }
});
