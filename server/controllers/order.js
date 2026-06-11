const db = require('../config/db');
const { success, error } = require('../utils/response');
const { generateOrderNo } = require('../utils/order');

module.exports = {
  create(req, res) {
    try {
      const { merchantId, items, addressInfo, remark } = req.body;

      // 计算总金额
      let totalPrice = 0;
      for (const item of items) {
        const dish = db.prepare('SELECT price FROM dishes WHERE id = ?').get(item.dishId);
        if (!dish) throw new Error(`菜品${item.dishId}不存在`);
        totalPrice += dish.price * item.quantity;
      }

      // 创建订单
      const orderNo = generateOrderNo();
      const result = db.prepare(
        'INSERT INTO orders (user_id, merchant_id, order_no, total_price, address_info, remark) VALUES (?, ?, ?, ?, ?, ?)'
      ).run(req.userId, merchantId, orderNo, totalPrice, JSON.stringify(addressInfo), remark || '');
      const orderId = result.lastInsertRowid;

      // 创建订单详情
      const insertItem = db.prepare(
        'INSERT INTO order_items (order_id, dish_id, dish_name, dish_image, price, quantity) VALUES (?, ?, ?, ?, ?, ?)'
      );
      for (const item of items) {
        const dish = db.prepare('SELECT name, image, price FROM dishes WHERE id = ?').get(item.dishId);
        insertItem.run(orderId, item.dishId, dish.name, dish.image, dish.price, item.quantity);
      }

      success(res, { orderId, orderNo, totalPrice }, '下单成功');
    } catch (err) {
      console.error('创建订单失败:', err);
      error(res, err.message || '创建订单失败');
    }
  },

  getList(req, res) {
    try {
      const { status } = req.query;
      let sql = 'SELECT * FROM orders WHERE user_id = ?';
      const params = [req.userId];

      if (status !== undefined && status !== '') {
        sql += ' AND status = ?';
        params.push(Number(status));
      }

      sql += ' ORDER BY created_at DESC';
      const orders = db.prepare(sql).all(...params);

      // 获取每个订单的商品
      orders.forEach(order => {
        order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
        order.address_info = JSON.parse(order.address_info || '{}');
      });

      success(res, orders);
    } catch (err) {
      error(res, '获取订单列表失败');
    }
  },

  getDetail(req, res) {
    try {
      const { id } = req.params;
      const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(id, req.userId);
      if (!order) return error(res, '订单不存在', 404);

      order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
      order.address_info = JSON.parse(order.address_info || '{}');

      success(res, order);
    } catch (err) {
      error(res, '获取订单详情失败');
    }
  },

  cancel(req, res) {
    try {
      const { id } = req.params;
      const order = db.prepare('SELECT status FROM orders WHERE id = ? AND user_id = ?').get(id, req.userId);
      if (!order) return error(res, '订单不存在', 404);
      if (order.status !== 0) return error(res, '只能取消待支付订单', 400);

      db.prepare('UPDATE orders SET status = 4 WHERE id = ?').run(id);
      success(res, null, '取消成功');
    } catch (err) {
      error(res, '取消订单失败');
    }
  },

  pay(req, res) {
    try {
      const { id } = req.params;
      const order = db.prepare('SELECT status FROM orders WHERE id = ? AND user_id = ?').get(id, req.userId);
      if (!order) return error(res, '订单不存在', 404);
      if (order.status !== 0) return error(res, '订单状态异常', 400);

      db.prepare('UPDATE orders SET status = 1 WHERE id = ?').run(id);
      success(res, null, '支付成功');
    } catch (err) {
      error(res, '支付失败');
    }
  }
};
