const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// 确保data目录存在
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

const dbPath = path.join(dataDir, 'campus_food.db');
const db = new Database(dbPath);

console.log('正在初始化数据库...');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    openid TEXT UNIQUE NOT NULL,
    nickname TEXT DEFAULT '',
    avatar TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS merchants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    logo TEXT DEFAULT '',
    address TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    description TEXT,
    status INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    merchant_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS dishes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    merchant_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    image TEXT DEFAULT '',
    price REAL NOT NULL,
    description TEXT,
    sales INTEGER DEFAULT 0,
    status INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    merchant_id INTEGER NOT NULL,
    order_no TEXT UNIQUE NOT NULL,
    total_price REAL NOT NULL,
    status INTEGER DEFAULT 0,
    address_info TEXT,
    remark TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    dish_id INTEGER NOT NULL,
    dish_name TEXT NOT NULL,
    dish_image TEXT DEFAULT '',
    price REAL NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    is_default INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// 插入示例数据
const merchantCount = db.prepare('SELECT COUNT(*) as count FROM merchants').get().count;
if (merchantCount === 0) {
  console.log('插入示例数据...');

  db.prepare(`INSERT INTO merchants (name, address, phone, description, status) VALUES (?, ?, ?, ?, ?)`)
    .run('校园食堂一楼', '学校食堂一楼', '13800138001', '校园食堂，品种丰富，价格实惠', 1);

  db.prepare(`INSERT INTO merchants (name, address, phone, description, status) VALUES (?, ?, ?, ?, ?)`)
    .run('美食小厨', '学校东门美食街', '13800138002', '特色小炒，现做现卖', 1);

  // 分类
  const categories = [
    [1, '主食', 1], [1, '炒菜', 2], [1, '汤类', 3], [1, '饮品', 4],
    [2, '盖饭', 1], [2, '面食', 2], [2, '小吃', 3]
  ];
  const insertCat = db.prepare('INSERT INTO categories (merchant_id, name, sort_order) VALUES (?, ?, ?)');
  categories.forEach(c => insertCat.run(...c));

  // 菜品
  const dishes = [
    [1, 1, '米饭', 2.00, '香喷喷的白米饭', 100],
    [1, 1, '蛋炒饭', 8.00, '鸡蛋炒饭，粒粒分明', 80],
    [1, 2, '宫保鸡丁', 15.00, '经典川菜，微辣可口', 60],
    [1, 2, '红烧肉', 18.00, '肥而不腻，入口即化', 50],
    [1, 3, '紫菜蛋花汤', 5.00, '清淡可口', 40],
    [1, 4, '可乐', 3.00, '冰镇可乐', 90],
    [2, 5, '红烧牛肉饭', 16.00, '大块牛肉，满足感爆棚', 70],
    [2, 5, '鸡肉饭', 14.00, '嫩滑鸡肉，香气四溢', 65],
    [2, 6, '兰州拉面', 12.00, '手工拉面，劲道十足', 55],
    [2, 7, '炸鸡腿', 8.00, '外酥里嫩', 85]
  ];
  const insertDish = db.prepare('INSERT INTO dishes (merchant_id, category_id, name, price, description, sales) VALUES (?, ?, ?, ?, ?, ?)');
  dishes.forEach(d => insertDish.run(...d));
}

db.close();
console.log('数据库初始化完成！');
console.log('数据库文件位置:', dbPath);
