const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    dishId: 0,
    dish: {},
    cartCount: 0
  },

  onLoad(options) {
    this.setData({ dishId: options.id });
    this.loadDishDetail();
    this.updateCartCount();
  },

  async loadDishDetail() {
    try {
      util.showLoading();
      const dish = await app.request({ url: `/dish/detail/${this.data.dishId}` });
      this.setData({ dish });
    } catch (err) {
      util.showToast('加载失败');
    } finally {
      util.hideLoading();
    }
  },

  updateCartCount() {
    const cartItems = wx.getStorageSync('cartItems') || [];
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    this.setData({ cartCount: count });
  },

  addToCart() {
    const { dish } = this.data;
    let cartItems = wx.getStorageSync('cartItems') || [];
    const existIndex = cartItems.findIndex(item => item.dishId === dish.id);

    if (existIndex > -1) {
      cartItems[existIndex].quantity++;
    } else {
      cartItems.push({ dishId: dish.id, name: dish.name, image: dish.image, price: dish.price, quantity: 1 });
    }

    wx.setStorageSync('cartItems', cartItems);
    wx.setStorageSync('merchantId', dish.merchant_id);
    this.updateCartCount();
    util.showToast('已加入购物车');
  },

  goToCart() {
    wx.switchTab({ url: '/pages/cart/index' });
  }
});
