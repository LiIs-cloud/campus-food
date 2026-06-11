const db = require('../config/db');
const { success, error } = require('../utils/response');

module.exports = {
  getList(req, res) {
    try {
      const addresses = db.prepare(
        'SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC'
      ).all(req.userId);
      success(res, addresses);
    } catch (err) {
      error(res, '获取地址列表失败');
    }
  },

  getDetail(req, res) {
    try {
      const { id } = req.params;
      const address = db.prepare('SELECT * FROM addresses WHERE id = ? AND user_id = ?').get(id, req.userId);
      if (!address) return error(res, '地址不存在', 404);
      success(res, address);
    } catch (err) {
      error(res, '获取地址详情失败');
    }
  },

  create(req, res) {
    try {
      const { name, phone, address, isDefault } = req.body;
      if (isDefault) {
        db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(req.userId);
      }
      const result = db.prepare(
        'INSERT INTO addresses (user_id, name, phone, address, is_default) VALUES (?, ?, ?, ?, ?)'
      ).run(req.userId, name, phone, address, isDefault ? 1 : 0);
      success(res, { id: result.lastInsertRowid }, '添加成功');
    } catch (err) {
      error(res, '添加地址失败');
    }
  },

  update(req, res) {
    try {
      const { id } = req.params;
      const { name, phone, address, isDefault } = req.body;
      const addr = db.prepare('SELECT id FROM addresses WHERE id = ? AND user_id = ?').get(id, req.userId);
      if (!addr) return error(res, '地址不存在', 404);

      if (isDefault) {
        db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(req.userId);
      }
      db.prepare(
        'UPDATE addresses SET name = ?, phone = ?, address = ?, is_default = ? WHERE id = ?'
      ).run(name, phone, address, isDefault ? 1 : 0, id);
      success(res, null, '更新成功');
    } catch (err) {
      error(res, '更新地址失败');
    }
  },

  delete(req, res) {
    try {
      const { id } = req.params;
      const result = db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(id, req.userId);
      if (result.changes === 0) return error(res, '地址不存在', 404);
      success(res, null, '删除成功');
    } catch (err) {
      error(res, '删除地址失败');
    }
  },

  setDefault(req, res) {
    try {
      const { id } = req.params;
      db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(req.userId);
      db.prepare('UPDATE addresses SET is_default = 1 WHERE id = ? AND user_id = ?').run(id, req.userId);
      success(res, null, '设置成功');
    } catch (err) {
      error(res, '设置默认地址失败');
    }
  }
};
