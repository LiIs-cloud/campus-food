const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    orderId: 0,
    order: {},
    statusText: ''
  },

  onLoad(options) {
    this.setData({ orderId: options.id });
    this.loadOrderDetail();
  },

  async loadOrderDetail() {
    try {
      util.showLoading();
      const order = await app.request({ url: `/order/${this.data.orderId}` });
      this.setData({ order, statusText: util.getOrderStatusText(order.status) });
    } catch (err) {
      util.showToast('加载失败');
    } finally {
      util.hideLoading();
    }
  },

  async cancelOrder() {
    const confirm = await util.showConfirm('确定取消订单？');
    if (!confirm) return;
    try {
      await app.request({ url: `/order/cancel/${this.data.orderId}`, method: 'PUT' });
      util.showToast('取消成功');
      this.loadOrderDetail();
    } catch (err) {
      util.showToast('取消失败');
    }
  },

  async payOrder() {
    try {
      await app.request({ url: `/order/pay/${this.data.orderId}`, method: 'PUT' });
      util.showToast('支付成功');
      this.loadOrderDetail();
    } catch (err) {
      util.showToast('支付失败');
    }
  }
});
