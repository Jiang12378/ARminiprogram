const { spots } = require("../../data/knowledge");

Page({
  data: {
    spots,
    selected: spots[0],
    latitude: 30.5408,
    longitude: 114.3609,
    scale: 17,
    markers: [],
    userLocationText: "正在获取当前位置"
  },

  onLoad() {
    this.setData({
      markers: this.buildMarkers()
    });
    this.getUserLocation();
  },

  onShow() {
    const targetId = wx.getStorageSync("mapTargetSceneId");
    if (!targetId) return;
    wx.removeStorageSync("mapTargetSceneId");
    this.focusSpot(targetId);
  },

  buildMarkers() {
    return spots.map((item, index) => ({
      id: index,
      spotId: item.id,
      latitude: item.map.latitude,
      longitude: item.map.longitude,
      title: item.shortName,
      width: 34,
      height: 34,
      iconPath: "/assets/icons/locate.png",
      callout: {
        content: item.shortName,
        color: "#1f2a3d",
        fontSize: 13,
        borderRadius: 8,
        bgColor: "#ffffff",
        padding: 8,
        display: "ALWAYS"
      }
    }));
  },

  getUserLocation() {
    wx.getLocation({
      type: "gcj02",
      success: (res) => {
        this.setData({
          latitude: res.latitude,
          longitude: res.longitude,
          userLocationText: "当前位置"
        });
      },
      fail: () => {
        this.setData({ userLocationText: "未授权定位" });
        wx.showModal({
          title: "需要定位权限",
          content: "开启定位后可显示当前位置并规划到校园景点的路线。",
          confirmText: "去设置",
          success: (res) => {
            if (res.confirm) wx.openSetting();
          }
        });
      }
    });
  },

  selectSpot(event) {
    this.focusSpot(event.currentTarget.dataset.id);
  },

  focusSpot(id) {
    const selected = this.data.spots.find((item) => item.id === id) || this.data.spots[0];
    this.setData({
      selected,
      latitude: selected.map.latitude,
      longitude: selected.map.longitude,
      scale: 17
    });
  },

  onMarkerTap(event) {
    const marker = this.data.markers.find((item) => item.id === event.markerId);
    if (!marker) return;
    const selected = this.data.spots.find((item) => item.id === marker.spotId) || this.data.spots[0];
    this.setData({
      selected,
      latitude: selected.map.latitude,
      longitude: selected.map.longitude
    });
  },

  startNav() {
    wx.openLocation({
      latitude: this.data.selected.map.latitude,
      longitude: this.data.selected.map.longitude,
      name: this.data.selected.name,
      address: this.data.selected.location,
      scale: 18
    });
  },

  viewDetail() {
    wx.navigateTo({ url: `/pages/guide/guide?sceneId=${this.data.selected.id}&from=map` });
  },

  locateMe() {
    this.getUserLocation();
  }
});
