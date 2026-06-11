const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    currentTab: '',
    orders: []
  },

  onShow() {
    this.loadOrders();
  },

  switchTab(e) {
    const { status } = e.currentTarget.dataset;
    this.setData({ currentTab: status === '' ? '' : Number(status) });
    this.loadOrders();
  },

  async loadOrders() {
    try {
      util.showLoading();
      const status = this.data.currentTab;
      const url = status === '' ? '/order' : `/order?status=${status}`;
      const orders = await app.request({ url });

      orders.forEach(order => {
        order.statusText = util.getOrderStatusText(order.status);
        order.statusColor = util.getOrderStatusColor(order.status);
      });

      this.setData({ orders });
    } catch (err) {
      util.showToast('加载失败');
    } finally {
      util.hideLoading();
    }
  },

  goToDetail(e) {
    wx.navigateTo({ url: `/pages/order-detail/index?id=${e.currentTarget.dataset.id}` });
  },

  async cancelOrder(e) {
    const confirm = await util.showConfirm('确定取消订单？');
    if (!confirm) return;
    try {
      await app.request({ url: `/order/cancel/${e.currentTarget.dataset.id}`, method: 'PUT' });
      util.showToast('取消成功');
      this.loadOrders();
    } catch (err) {
      util.showToast('取消失败');
    }
  },

  async payOrder(e) {
    try {
      await app.request({ url: `/order/pay/${e.currentTarget.dataset.id}`, method: 'PUT' });
      util.showToast('支付成功');
      this.loadOrders();
    } catch (err) {
      util.showToast('支付失败');
    }
  }
});
