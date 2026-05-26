const { getSpotById, getCompanionById, spots } = require("../../data/knowledge");

Page({
  data: {
    spot: getSpotById("sakura_road"),
    companion: getCompanionById("xqn"),
    layout: "half",
    humanClass: "half",
    humanImage: "",
    inputValue: "",
    recording: false,
    voiceBtnClass: "",
    voiceIcon: "/assets/icons/voice-input.png",
    recordText: "请输入你想了解的问题",
    answer: "你好，我是你的校园数字人伴游。你可以点击语音图标录入，也可以输入文字问题。",
    frames: [],
    frameIndex: 0,
    lastVoicePath: ""
  },

  onLoad(options) {
    const spot = getSpotById(options.sceneId || "sakura_road");
    const companion = getCompanionById(wx.getStorageSync("selectedCompanionId") || "xqn");
    const layout = "half";
    const frames = companion.halfBodyImage ? [companion.halfBodyImage] : (companion.idleFrames && companion.idleFrames.length ? companion.idleFrames : [companion.fullBodyImage]);
    this.recorder = wx.getRecorderManager();
    this.bindRecorderEvents();
    this.setData({
      spot,
      companion,
      layout,
      humanClass: "half",
      humanImage: frames[0],
      frames
    });
    this.startAnimation();
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },

  bindRecorderEvents() {
    this.recorder.onStart(() => {
      this.setData({
        recording: true,
        voiceBtnClass: "recording",
        voiceIcon: "/assets/icons/voice-input-active.png",
        recordText: "正在聆听，松开发送"
      });
    });
    this.recorder.onStop((res) => {
      this.setData({
        recording: false,
        voiceBtnClass: "",
        voiceIcon: "/assets/icons/voice-input.png",
        recordText: "请输入你想了解的问题",
        lastVoicePath: res.tempFilePath,
        answer: "语音已收到。当前本地演示版本无法直接转写语音，请在输入框确认或输入你的问题。"
      });
      this.playTalkAnimation();
      setTimeout(() => this.playIdleAnimation(), 1200);
    });
    this.recorder.onError(() => {
      this.setData({
        recording: false,
        voiceBtnClass: "",
        voiceIcon: "/assets/icons/voice-input.png",
        recordText: "录音失败，请重试"
      });
      wx.showToast({ title: "录音失败", icon: "none" });
    });
  },

  startAnimation() {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      const frames = this.data.frames;
      if (!frames.length) return;
      const frameIndex = (this.data.frameIndex + 1) % frames.length;
      this.setData({
        frameIndex,
        humanImage: frames[frameIndex]
      });
    }, 420);
  },

  playTalkAnimation() {
    const frames = this.data.layout === "half" && this.data.companion.halfBodyImage
      ? [this.data.companion.halfBodyImage]
      : (this.data.companion.talkFrames && this.data.companion.talkFrames.length
        ? this.data.companion.talkFrames
        : this.data.frames);
    this.setData({
      frames,
      frameIndex: 0,
      humanImage: frames[0]
    });
    this.startAnimation();
  },

  playIdleAnimation() {
    const frames = this.data.layout === "half" && this.data.companion.halfBodyImage
      ? [this.data.companion.halfBodyImage]
      : (this.data.companion.idleFrames && this.data.companion.idleFrames.length
        ? this.data.companion.idleFrames
        : [this.data.companion.fullBodyImage]);
    this.setData({
      frames,
      frameIndex: 0,
      humanImage: frames[0]
    });
    this.startAnimation();
  },

  startVoice() {
    this.recorder.start({
      duration: 30000,
      sampleRate: 16000,
      numberOfChannels: 1,
      encodeBitRate: 48000,
      format: "mp3"
    });
  },

  stopVoice() {
    this.recorder.stop();
  },

  onInput(event) {
    this.setData({ inputValue: event.detail.value });
  },

  sendText() {
    const text = this.data.inputValue.trim();
    if (!text) return;
    this.ask(text);
  },

  ask(question) {
    this.setData({
      inputValue: "",
      answer: "我正在结合当前景点资料整理回答..."
    });
    this.playTalkAnimation();
    this.requestAIAnswer(question)
      .then((answer) => {
        this.setData({ answer });
      })
      .catch(() => {
        this.setData({ answer: this.localAnswer(question) });
      })
      .finally(() => {
        setTimeout(() => this.playIdleAnimation(), 1200);
      });
  },

  requestAIAnswer(question) {
    if (!wx.cloud || !wx.cloud.callFunction) {
      return Promise.reject(new Error("cloud unavailable"));
    }
    return wx.cloud.callFunction({
      name: "askAI",
      data: {
        sceneId: this.data.spot.id,
        question
      }
    }).then((res) => {
      const result = res.result || {};
      if (result.success && result.answer) {
        return result.answer;
      }
      throw new Error("empty ai answer");
    });
  },

  localAnswer(question) {
    const allQa = spots.reduce((list, item) => list.concat(item.qa), []);
    const matched = allQa.find((item) => question.indexOf(item.q.replace("？", "")) !== -1 || item.q.indexOf(question) !== -1);
    if (matched) return matched.a;
    if (question.indexOf("附近") !== -1 || question.indexOf("周边") !== -1) {
      return "附近可以继续参观樱花大道、老图书馆和理学楼，适合组成一条早期建筑群导览路线。";
    }
    if (question.indexOf("路线") !== -1 || question.indexOf("怎么去") !== -1) {
      return `你可以在地图页选择${this.data.spot.shortName}，系统会显示当前位置和景点位置。`;
    }
    return `${this.data.spot.name}相关资料：${this.data.spot.knowledge[0] || this.data.spot.summary}`;
  }
});
