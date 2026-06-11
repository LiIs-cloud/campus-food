const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    userInfo: {}
  },

  onShow() {
    this.loadUserInfo();
  },

  async loadUserInfo() {
    if (!app.globalData.token) {
      try { await app.login(); } catch (err) { return; }
    }
    try {
      const userInfo = await app.request({ url: '/user/profile' });
      this.setData({ userInfo });
    } catch (err) {
      console.error(err);
    }
  },

  goToOrder() {
    wx.switchTab({ url: '/pages/order/index' });
  },

  goToAddress() {
    wx.navigateTo({ url: '/pages/address/index' });
  },

  contactService() {
    wx.makePhoneCall({ phoneNumber: '13800138000', fail: () => {} });
  }
});
