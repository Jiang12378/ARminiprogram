const { getSpotById, getCompanionById } = require("../../data/knowledge");

Page({
  data: {
    spot: getSpotById("sakura_road"),
    companion: getCompanionById("xqn"),
    layout: "full",
    humanImage: getCompanionById("xqn").fullBodyImage,
    humanClass: "full",
    bubbleClass: "full"
  },

  onLoad(options) {
    const spot = getSpotById(options.sceneId || "sakura_road");
    const companion = getCompanionById(wx.getStorageSync("selectedCompanionId") || "xqn");
    const layout = options.layout || "full";
    this.setData({
      spot,
      companion,
      layout,
      humanImage: layout === "half" ? companion.halfBodyImage : companion.fullBodyImage,
      humanClass: layout === "half" ? "half" : "full",
      bubbleClass: layout === "half" ? "half" : "full"
    });
  },

  switchLayout() {
    const layout = this.data.layout === "full" ? "half" : "full";
    this.setData({
      layout,
      humanImage: layout === "half" ? this.data.companion.halfBodyImage : this.data.companion.fullBodyImage,
      humanClass: layout === "half" ? "half" : "full",
      bubbleClass: layout === "half" ? "half" : "full"
    });
  },

  takePhoto() {
    const camera = wx.createCameraContext();
    camera.takePhoto({
      quality: "high",
      success: (res) => this.composePhoto(res.tempImagePath),
      fail: () => {
        wx.showToast({ title: "拍照失败", icon: "none" });
      }
    });
  },

  composePhoto(photoPath) {
    wx.showLoading({ title: "生成合影中" });
    Promise.all([this.getImageInfo(photoPath), this.getImageInfo(this.data.humanImage)])
      .then(([photo, human]) => {
        const ctx = wx.createCanvasContext("photoCanvas", this);
        ctx.drawImage(photo.path, 0, 0, 750, 1000);
        const isHalf = this.data.layout === "half";
        const x = isHalf ? 390 : 80;
        const y = isHalf ? 520 : 430;
        const w = isHalf ? 330 : 300;
        const h = isHalf ? 420 : 440;
        ctx.drawImage(human.path, x, y, w, h);
        ctx.setFillStyle("rgba(255,255,255,0.9)");
        this.roundRect(ctx, 40, 70, 430, 92, 20);
        ctx.fill();
        ctx.setFillStyle("#1f2a3d");
        ctx.setFontSize(30);
        ctx.fillText(`${this.data.spot.shortName} AR合影`, 70, 128);
        ctx.draw(false, () => {
          wx.canvasToTempFilePath({
            canvasId: "photoCanvas",
            width: 750,
            height: 1000,
            destWidth: 750,
            destHeight: 1000,
            success: (res) => {
              wx.hideLoading();
              wx.previewImage({ urls: [res.tempFilePath] });
              wx.showModal({
                title: "保存合影",
                content: "是否保存这张AR合影到手机相册？",
                confirmText: "保存",
                success: (modal) => {
                  if (!modal.confirm) return;
                  wx.saveImageToPhotosAlbum({
                    filePath: res.tempFilePath,
                    success: () => wx.showToast({ title: "已保存" }),
                    fail: () => wx.showToast({ title: "保存失败", icon: "none" })
                  });
                }
              });
            },
            fail: () => {
              wx.hideLoading();
              wx.showToast({ title: "合影生成失败", icon: "none" });
            }
          }, this);
        });
      })
      .catch(() => {
        wx.hideLoading();
        wx.showToast({ title: "图片加载失败", icon: "none" });
      });
  },

  getImageInfo(src) {
    return new Promise((resolve, reject) => {
      wx.getImageInfo({
        src,
        success: resolve,
        fail: reject
      });
    });
  },

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
});
