const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    merchants: []
  },

  onLoad() {
    this.loadMerchants();
  },

  async loadMerchants() {
    try {
      util.showLoading();
      const merchants = await app.request({ url: '/merchant' });
      this.setData({ merchants });
    } catch (err) {
      util.showToast('加载失败');
    } finally {
      util.hideLoading();
    }
  },

  goToMerchant(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/category/index?merchantId=${id}` });
  }
});
