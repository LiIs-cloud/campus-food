const jwt = require('jsonwebtoken');
const axios = require('axios');
const db = require('../config/db');
const { success, error } = require('../utils/response');

const JWT_SECRET = 'campus_food_secret_key';
const JWT_EXPIRES = '7d';

module.exports = {
  login(req, res) {
    try {
      const { code } = req.body;
      if (!code) return error(res, '缺少code参数', 400);

      // 测试模式：直接用code作为openid
      const openid = code;

      let user = db.prepare('SELECT * FROM users WHERE openid = ?').get(openid);
      let userId;

      if (user) {
        userId = user.id;
      } else {
        const result = db.prepare('INSERT INTO users (openid) VALUES (?)').run(openid);
        userId = result.lastInsertRowid;
      }

      const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES });
      success(res, { token, userId });
    } catch (err) {
      console.error('登录失败:', err);
      error(res, '登录失败');
    }
  },

  getProfile(req, res) {
    try {
      const user = db.prepare('SELECT id, nickname, avatar, phone FROM users WHERE id = ?').get(req.userId);
      if (!user) return error(res, '用户不存在', 404);
      success(res, user);
    } catch (err) {
      error(res, '获取用户信息失败');
    }
  },

  updateProfile(req, res) {
    try {
      const { nickname, avatar, phone } = req.body;
      db.prepare('UPDATE users SET nickname = ?, avatar = ?, phone = ? WHERE id = ?')
        .run(nickname, avatar, phone, req.userId);
      success(res, null, '更新成功');
    } catch (err) {
      error(res, '更新用户信息失败');
    }
  }
};
