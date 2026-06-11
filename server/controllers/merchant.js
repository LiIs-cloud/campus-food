const db = require('../config/db');
const { success, error } = require('../utils/response');

module.exports = {
  getList(req, res) {
    try {
      const merchants = db.prepare('SELECT * FROM merchants WHERE status = 1').all();
      success(res, merchants);
    } catch (err) {
      error(res, '获取商家列表失败');
    }
  },

  getDetail(req, res) {
    try {
      const { id } = req.params;
      const merchant = db.prepare('SELECT * FROM merchants WHERE id = ?').get(id);
      if (!merchant) return error(res, '商家不存在', 404);
      success(res, merchant);
    } catch (err) {
      error(res, '获取商家详情失败');
    }
  }
};
