const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    addresses: []
  },

  onShow() {
    this.loadAddresses();
  },

  async loadAddresses() {
    try {
      util.showLoading();
      const addresses = await app.request({ url: '/address' });
      this.setData({ addresses });
    } catch (err) {
      util.showToast('加载失败');
    } finally {
      util.hideLoading();
    }
  },

  addAddress() {
    wx.navigateTo({ url: '/pages/address-edit/index' });
  },

  editAddress(e) {
    wx.navigateTo({ url: `/pages/address-edit/index?id=${e.currentTarget.dataset.id}` });
  },

  async deleteAddress(e) {
    const confirm = await util.showConfirm('确定删除该地址？');
    if (!confirm) return;
    try {
      await app.request({ url: `/address/${e.currentTarget.dataset.id}`, method: 'DELETE' });
      util.showToast('删除成功');
      this.loadAddresses();
    } catch (err) {
      util.showToast('删除失败');
    }
  },

  async setDefault(e) {
    try {
      await app.request({ url: `/address/default/${e.currentTarget.dataset.id}`, method: 'PUT' });
      util.showToast('设置成功');
      this.loadAddresses();
    } catch (err) {
      util.showToast('设置失败');
    }
  }
});
