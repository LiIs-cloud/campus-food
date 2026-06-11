const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    cartItems: [],
    totalPrice: '0.00',
    remark: ''
  },

  onShow() {
    this.loadCartData();
  },

  loadCartData() {
    const cartItems = wx.getStorageSync('cartItems') || [];
    let totalPrice = 0;
    cartItems.forEach(item => totalPrice += item.price * item.quantity);
    this.setData({ cartItems, totalPrice: totalPrice.toFixed(2) });
  },

  addItem(e) {
    const { index } = e.currentTarget.dataset;
    const cartItems = this.data.cartItems;
    cartItems[index].quantity++;
    this.updateCart(cartItems);
  },

  minusItem(e) {
    const { index } = e.currentTarget.dataset;
    const cartItems = this.data.cartItems;
    if (cartItems[index].quantity > 1) {
      cartItems[index].quantity--;
    } else {
      cartItems.splice(index, 1);
    }
    this.updateCart(cartItems);
  },

  updateCart(cartItems) {
    let totalPrice = 0;
    cartItems.forEach(item => totalPrice += item.price * item.quantity);
    this.setData({ cartItems, totalPrice: totalPrice.toFixed(2) });
    wx.setStorageSync('cartItems', cartItems);
  },

  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },

  async submitOrder() {
    if (this.data.cartItems.length === 0) {
      util.showToast('购物车为空');
      return;
    }

    if (!app.globalData.token) {
      try { await app.login(); } catch (err) {
        util.showToast('请先登录');
        return;
      }
    }

    try {
      const addresses = await app.request({ url: '/address' });
      let addressInfo = {};

      if (addresses.length > 0) {
        const addr = addresses.find(a => a.is_default) || addresses[0];
        addressInfo = { name: addr.name, phone: addr.phone, address: addr.address };
      } else {
        const confirm = await util.showConfirm('还没有收货地址，去添加？');
        if (confirm) wx.navigateTo({ url: '/pages/address-edit/index' });
        return;
      }

      util.showLoading('提交中...');

      const items = this.data.cartItems.map(item => ({ dishId: item.dishId, quantity: item.quantity }));
      const merchantId = wx.getStorageSync('merchantId');

      const result = await app.request({
        url: '/order',
        method: 'POST',
        data: { merchantId, items, addressInfo, remark: this.data.remark }
      });

      util.hideLoading();
      wx.removeStorageSync('cartItems');
      this.setData({ cartItems: [], totalPrice: '0.00' });

      const payConfirm = await util.showConfirm('下单成功，是否支付？');
      if (payConfirm) {
        await app.request({ url: `/order/pay/${result.orderId}`, method: 'PUT' });
        util.showToast('支付成功');
      }

      wx.navigateTo({ url: `/pages/order-detail/index?id=${result.orderId}` });
    } catch (err) {
      util.hideLoading();
      util.showToast(typeof err === 'string' ? err : '下单失败');
    }
  }
});
