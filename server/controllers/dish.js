const db = require('../config/db');
const { success, error } = require('../utils/response');

module.exports = {
  getCategories(req, res) {
    try {
      const { merchantId } = req.params;
      const categories = db.prepare('SELECT * FROM categories WHERE merchant_id = ? ORDER BY sort_order').all(merchantId);
      success(res, categories);
    } catch (err) {
      error(res, '获取分类列表失败');
    }
  },

  getDishes(req, res) {
    try {
      const { merchantId } = req.params;
      const { categoryId } = req.query;

      let sql = 'SELECT * FROM dishes WHERE merchant_id = ? AND status = 1';
      const params = [merchantId];

      if (categoryId) {
        sql += ' AND category_id = ?';
        params.push(categoryId);
      }

      const dishes = db.prepare(sql).all(...params);
      success(res, dishes);
    } catch (err) {
      error(res, '获取菜品列表失败');
    }
  },

  getDetail(req, res) {
    try {
      const { id } = req.params;
      const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(id);
      if (!dish) return error(res, '菜品不存在', 404);
      success(res, dish);
    } catch (err) {
      error(res, '获取菜品详情失败');
    }
  }
};
