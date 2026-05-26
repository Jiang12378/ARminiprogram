const REFERENCE_TARGETS = [
  {
    sceneId: "sakura_road",
    threshold: 0.5,
    images: ["assets/recognition/sakura_ref.jpg"]
  },
  {
    sceneId: "blindness_book",
    threshold: 0.4,
    images: [
      "assets/recognition/demo/blindness_01.jpg",
      "assets/recognition/demo/blindness_02.jpg",
      "assets/recognition/demo/blindness_03.jpg"
    ]
  }
];
const CROP_RATIOS = [1, 0.88, 0.74, 0.6];

Page({
  data: {
    loading: false,
    statusText: "已准备就绪",
    buttonText: "开始识别",
    scanButtonClass: ""
  },

  startRecognize() {
    if (this.data.loading) return;
    const ctx = wx.createCameraContext();
    this.setData({
      loading: true,
      statusText: "正在识别",
      buttonText: "识别中...",
      scanButtonClass: "loading"
    });
    ctx.takePhoto({
      quality: "low",
      success: (res) => this.matchPhoto(res.tempImagePath),
      fail: () => this.resetScan("摄像头拍照失败，请重试", "拍照失败")
    });
  },

  resetScan(statusText, toastTitle) {
    this.setData({
      loading: false,
      statusText,
      buttonText: "开始识别",
      scanButtonClass: ""
    });
    if (toastTitle) {
      wx.showToast({ title: toastTitle, icon: "none" });
    }
  },

  matchPhoto(photoPath) {
    this.getHashVariants(photoPath)
      .then((photoHashes) => this.findBestMatch(photoHashes))
      .then((match) => {
        console.log("Campus scan best match:", match);
        if (match && match.score >= match.threshold) {
          this.setData({
            statusText: "识别成功",
            buttonText: "识别成功",
            scanButtonClass: "success"
          });
          wx.navigateTo({
            url: `/pages/guide/guide?sceneId=${match.sceneId}&layout=full&from=campus-scan`
          });
          return;
        }
        this.resetScan("未识别到目标", "请对准测试图片再试");
      })
      .catch(() => this.resetScan("识别失败，请重试", "识别失败"));
  },

  findBestMatch(photoHashes) {
    const tasks = REFERENCE_TARGETS.reduce((list, target) => {
      return list.concat(target.images.map((src) => {
        return this.getHashVariants(src)
          .then((referenceHashes) => ({
            sceneId: target.sceneId,
            threshold: target.threshold,
            score: this.getBestScore(photoHashes, referenceHashes)
          }))
          .catch(() => null);
      }));
    }, []);
    return Promise.all(tasks).then((results) => {
      return results.filter(Boolean).sort((a, b) => b.score - a.score)[0] || null;
    });
  },

  getBestScore(photoHashes, referenceHashes) {
    let best = 0;
    photoHashes.forEach((photoHash) => {
      referenceHashes.forEach((referenceHash) => {
        best = Math.max(best, this.compareHash(photoHash, referenceHash));
      });
    });
    return best;
  },

  getHashVariants(src) {
    return Promise.all(CROP_RATIOS.map((ratio) => this.getHash(src, ratio)));
  },

  getHash(src, cropRatio = 1) {
    return new Promise((resolve, reject) => {
      wx.getImageInfo({
        src,
        success: (info) => {
          const ctx = wx.createCanvasContext("campusMatchCanvas", this);
          const imagePath = this.normalizeImagePath(info.path);
          const side = Math.min(info.width, info.height) * cropRatio;
          const sx = (info.width - side) / 2;
          const sy = (info.height - side) / 2;
          ctx.clearRect(0, 0, 16, 16);
          ctx.drawImage(imagePath, sx, sy, side, side, 0, 0, 16, 16);
          ctx.draw(false, () => {
            wx.canvasGetImageData({
              canvasId: "campusMatchCanvas",
              x: 0,
              y: 0,
              width: 16,
              height: 16,
              success: (res) => resolve(this.buildAverageHash(res.data)),
              fail: reject
            }, this);
          });
        },
        fail: reject
      });
    });
  },

  normalizeImagePath(path) {
    if (path.indexOf("/") === 0 || path.indexOf("http://tmp/") === 0 || path.indexOf("wxfile://") === 0 || path.indexOf("file://") === 0) {
      return path;
    }
    return `/${path}`;
  },

  buildAverageHash(data) {
    const gray = [];
    let total = 0;
    for (let i = 0; i < data.length; i += 4) {
      const value = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
      gray.push(value);
      total += value;
    }
    const avg = total / gray.length;
    return gray.map((value) => (value >= avg ? 1 : 0));
  },

  compareHash(a, b) {
    let same = 0;
    for (let i = 0; i < a.length; i += 1) {
      if (a[i] === b[i]) same += 1;
    }
    return same / a.length;
  }
});
