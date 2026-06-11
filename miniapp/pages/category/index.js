const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    merchantId: 0,
    categories: [],
    dishes: [],
    currentCategory: 0,
    cart: {},
    totalCount: 0,
    totalPrice: '0.00'
  },

  onLoad(options) {
    this.setData({ merchantId: options.merchantId });
    this.loadData();
  },

  async loadData() {
    try {
      util.showLoading();
      const [categories, dishes] = await Promise.all([
        app.request({ url: `/dish/categories/${this.data.merchantId}` }),
        app.request({ url: `/dish/list/${this.data.merchantId}` })
      ]);
      dishes.forEach(d => d.count = 0);
      this.setData({ categories, dishes });
    } catch (err) {
      util.showToast('加载失败');
    } finally {
      util.hideLoading();
    }
  },

  switchCategory(e) {
    const { index } = e.currentTarget.dataset;
    const categoryId = this.data.categories[index].id;
    this.setData({ currentCategory: index });

    app.request({ url: `/dish/list/${this.data.merchantId}?categoryId=${categoryId}` })
      .then(dishes => {
        dishes.forEach(d => d.count = this.data.cart[d.id] || 0);
        this.setData({ dishes });
      });
  },

  addDish(e) {
    const { id } = e.currentTarget.dataset;
    const dishes = this.data.dishes;
    const dish = dishes.find(d => d.id === id);
    if (dish) {
      dish.count++;
      this.updateCart(id, dish.count, dish.price);
      this.setData({ dishes });
    }
  },

  minusDish(e) {
    const { id } = e.currentTarget.dataset;
    const dishes = this.data.dishes;
    const dish = dishes.find(d => d.id === id);
    if (dish && dish.count > 0) {
      dish.count--;
      this.updateCart(id, dish.count, dish.price);
      this.setData({ dishes });
    }
  },

  updateCart(dishId, count, price) {
    const cart = this.data.cart;
    if (count > 0) cart[dishId] = count;
    else delete cart[dishId];

    let totalCount = 0;
    let totalPrice = 0;
    this.data.dishes.forEach(dish => {
      if (cart[dish.id]) {
        totalCount += cart[dish.id];
        totalPrice += dish.price * cart[dish.id];
      }
    });

    this.setData({ cart, totalCount, totalPrice: totalPrice.toFixed(2) });
  },

  goToCart() {
    const cartItems = [];
    this.data.dishes.forEach(dish => {
      if (dish.count > 0) {
        cartItems.push({ dishId: dish.id, name: dish.name, image: dish.image, price: dish.price, quantity: dish.count });
      }
    });
    wx.setStorageSync('cartItems', cartItems);
    wx.setStorageSync('merchantId', this.data.merchantId);
    wx.switchTab({ url: '/pages/cart/index' });
  }
});
