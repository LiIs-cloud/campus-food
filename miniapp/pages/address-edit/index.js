const app = getApp();
const util = require('../../utils/util');

Page({
  data: {
    addressId: 0,
    name: '',
    phone: '',
    address: '',
    isDefault: false
  },

  onLoad(options) {
    if (options.id) {
      this.setData({ addressId: options.id });
      this.loadAddress();
    }
  },

  async loadAddress() {
    try {
      const addr = await app.request({ url: `/address/${this.data.addressId}` });
      this.setData({ name: addr.name, phone: addr.phone, address: addr.address, isDefault: addr.is_default === 1 });
    } catch (err) {
      util.showToast('加载失败');
    }
  },

  onNameInput(e) { this.setData({ name: e.detail.value }); },
  onPhoneInput(e) { this.setData({ phone: e.detail.value }); },
  onAddressInput(e) { this.setData({ address: e.detail.value }); },
  onDefaultChange(e) { this.setData({ isDefault: e.detail.value }); },

  async saveAddress() {
    const { name, phone, address, isDefault, addressId } = this.data;
    if (!name.trim()) return util.showToast('请输入姓名');
    if (!phone.trim() || phone.length !== 11) return util.showToast('请输入正确手机号');
    if (!address.trim()) return util.showToast('请输入地址');

    try {
      util.showLoading('保存中...');
      const data = { name: name.trim(), phone: phone.trim(), address: address.trim(), isDefault };

      if (addressId) {
        await app.request({ url: `/address/${addressId}`, method: 'PUT', data });
      } else {
        await app.request({ url: '/address', method: 'POST', data });
      }

      util.hideLoading();
      util.showToast('保存成功');
      setTimeout(() => wx.navigateBack(), 1500);
    } catch (err) {
      util.hideLoading();
      util.showToast('保存失败');
    }
  }
});
