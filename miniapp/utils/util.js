module.exports = {
  formatPrice(price) {
    return parseFloat(price).toFixed(2);
  },

  showToast(title, icon = 'none') {
    wx.showToast({ title, icon, duration: 2000 });
  },

  showLoading(title = '加载中...') {
    wx.showLoading({ title, mask: true });
  },

  hideLoading() {
    wx.hideLoading();
  },

  showConfirm(content, title = '提示') {
    return new Promise((resolve) => {
      wx.showModal({
        title,
        content,
        success(res) { resolve(res.confirm); }
      });
    });
  },

  getOrderStatusText(status) {
    const map = { 0: '待支付', 1: '已支付', 2: '制作中', 3: '已完成', 4: '已取消' };
    return map[status] || '未知';
  },

  getOrderStatusColor(status) {
    const map = { 0: '#FF6B00', 1: '#07C160', 2: '#1989FA', 3: '#999', 4: '#999' };
    return map[status] || '#999';
  }
};
