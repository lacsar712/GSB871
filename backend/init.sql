-- 衡水旅游攻略数据库初始化脚本
CREATE DATABASE IF NOT EXISTS hengshui_travel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hengshui_travel;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    nickname VARCHAR(50),
    avatar VARCHAR(255) DEFAULT '/uploads/default-avatar.png',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 景点表
CREATE TABLE IF NOT EXISTS attractions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    location VARCHAR(200),
    image_url VARCHAR(255),
    rating DECIMAL(3,2) DEFAULT 0.00,
    visit_count INT DEFAULT 0,
    is_hot BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_hot (is_hot)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 攻略文章表
CREATE TABLE IF NOT EXISTS guides (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    cover_image VARCHAR(255),
    attraction_id INT,
    view_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'published',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_attraction_id (attraction_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 评论表
CREATE TABLE IF NOT EXISTS comments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    guide_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (guide_id) REFERENCES guides(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_guide_id (guide_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 点赞表
CREATE TABLE IF NOT EXISTS likes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    guide_id INT NOT NULL,
    user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_like (guide_id, user_id),
    FOREIGN KEY (guide_id) REFERENCES guides(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入初始用户数据
INSERT INTO users (username, password, email, nickname, avatar) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@hengshui.com', '管理员', '/uploads/avatar1.jpg'),
('traveler1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'traveler1@example.com', '旅行达人', '/uploads/avatar2.jpg'),
('photographer', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'photo@example.com', '摄影师', '/uploads/avatar3.jpg');

-- 插入衡水热门景点数据
INSERT INTO attractions (name, description, category, location, image_url, rating, visit_count, is_hot) VALUES
('衡水湖', '衡水湖是华北平原第二大淡水湖，被誉为"京津冀最美湿地"。这里芦苇荡漾，候鸟成群，是观鸟摄影的绝佳去处。春夏之际，荷花盛开，美不胜收。', '自然景观', '衡水市桃城区', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 4.75, 15200, TRUE),
('武强年画博物馆', '武强年画是国家级非物质文化遗产，博物馆收藏了明清以来各个时期的年画精品万余件。色彩艳丽、造型夸张的年画展现了浓郁的民间艺术特色。', '文化景点', '衡水市武强县', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800', 4.60, 8500, TRUE),
('衡水宝云塔', '始建于北宋时期的宝云塔，是衡水的标志性古建筑。塔高七层，造型优美，登塔可俯瞰全城美景。夕阳西下时分，塔影倒映湖中，别有一番诗意。', '历史古迹', '衡水市桃城区', 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', 4.40, 6800, TRUE),
('安平国际丝网文化产业园', '安平是"中国丝网之乡"，产业园展示了从传统手工到现代工业的丝网发展历程。游客可以亲身体验丝网编织技艺，了解这一独特的地方产业。', '工业旅游', '衡水市安平县', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', 4.20, 4200, FALSE),
('景县舍利塔', '建于北魏时期的舍利塔是河北省现存最古老的佛塔之一。塔身砖雕精美，历经千年风雨依然屹立，具有极高的历史和艺术价值。', '宗教文化', '衡水市景县', 'https://images.unsplash.com/photo-1604448667997-e9dc9caa7aa2?w=800', 4.50, 5600, FALSE),
('冀州古城', '冀州历史悠久，是"冀州九州之首"的所在地。古城墙遗址、传统街区保存完好，漫步其中仿佛穿越回千年前的繁华时光。', '历史文化', '衡水市冀州区', 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?w=800', 4.35, 7100, TRUE),
('阜城剪纸艺术馆', '阜城剪纸是河北省非物质文化遗产，艺术馆展示了大量精美的剪纸作品。游客可以在这里学习剪纸技艺，体验传统手工艺术的魅力。', '民俗文化', '衡水市阜城县', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800', 4.30, 3800, FALSE),
('深州蜜桃观光园', '深州蜜桃享誉全国，每年春季桃花盛开时，观光园成为赏花胜地。夏季桃子成熟，游客可以采摘品尝新鲜蜜桃，体验田园乐趣。', '农业观光', '衡水市深州市', 'https://images.unsplash.com/photo-1495570689269-d883b1224443?w=800', 4.55, 9200, TRUE);

-- 插入旅游攻略数据
INSERT INTO guides (user_id, title, content, cover_image, attraction_id, view_count, like_count, status) VALUES
(1, '衡水湖三日游完整攻略：观鸟赏荷全体验', 
'## 行程安排

### 第一天：初识衡水湖
早上8点从市区出发，建议自驾或包车前往衡水湖。第一站推荐到湖东岸的观鸟台，这里是观赏候鸟的最佳位置。带上望远镜和长焦相机，可以拍摄到珍稀鸟类的精彩瞬间。

中午在湖畔农家乐品尝特色鱼宴，衡水湖的野生鱼肉质鲜美，清蒸、红烧都很美味。下午可以乘坐游船深入湖区，近距离欣赏荷花和芦苇荡。

### 第二天：深度探索
清晨是观鸟的黄金时间，5点前到达观鸟点可以看到大批候鸟觅食的壮观场景。上午参观湿地科普馆，了解衡水湖的生态系统和保护工作。

下午可以骑行环湖绿道，全长约15公里，沿途风景优美。傍晚在湖边看日落，夕阳映照下的衡水湖美得令人窒息。

### 第三天：周边探索
上午可以前往附近的武强年画博物馆，车程约40分钟。下午返回市区，如果时间允许可以登宝云塔俯瞰全城。

## 费用预算
- 门票：60元/人
- 住宿：200-400元/晚
- 餐饮：150元/天
- 交通：视方式而定
总计：约1500-2000元/人

## 注意事项
1. 观鸟需要保持安静，不要惊扰鸟类
2. 夏季蚊虫较多，记得带防蚊液
3. 湖区日晒强烈，做好防晒准备', 
'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', 1, 3420, 156, 'published'),

(2, '武强年画：一场传统艺术的视觉盛宴', 
'## 探访武强年画博物馆

作为中国四大木版年画之一，武强年画以其独特的艺术风格闻名遐迩。这次专程前往武强县，深入了解这项国家级非遗的魅力。

### 博物馆印象
博物馆建筑融合了传统与现代元素，展厅设计精巧。从清代到民国，再到新中国成立后的作品，时间跨度300多年。

最让我惊艳的是那些传统门神、灶王爷年画，色彩艳丽却不俗气，线条简练有力，充满了民间智慧。

### 互动体验
博物馆设有年画印制体验区，在老师傅的指导下，我亲手印制了一张年画。从刻版、调色到印制，每一步都充满仪式感。

### 实用信息
- 门票：30元（学生证半价）
- 开放时间：9:00-17:00（周一闭馆）
- 建议游览时间：2-3小时
- 特色纪念品：可以购买年画复制品和文创产品

## 周边美食
武强老豆腐和烧饼不容错过，博物馆附近的小吃街有很多地道小吃。', 
'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800', 2, 2150, 89, 'published'),

(3, '衡水宝云塔：古塔寻幽与城市全景', 
'## 登塔指南

宝云塔位于市中心，交通便利。塔高48米，共七层，每层都有不同的风景。

### 最佳拍摄时间
1. **日出时分**（6:00-7:00）：朝阳初升，塔身被染成金色
2. **黄昏时刻**（18:00-19:00）：夕阳余晖，适合拍摄剪影
3. **夜晚时分**（19:00-21:00）：塔身亮灯后极具视觉冲击力

### 登塔体验
塔内楼梯较窄，体力消耗中等。登顶后视野开阔，可以360度俯瞰衡水城区和远处的衡水湖。

### 周边景点
- 步行5分钟：人民公园
- 步行10分钟：中华公园
- 步行15分钟：老城区传统街区

## 摄影建议
带上广角镜头拍摄塔身全景，长焦镜头可以拍摄塔顶细节。如果有无人机，俯拍效果更震撼（需提前申请）。

## 温馨提示
- 门票：20元
- 开放时间：8:00-18:00
- 塔内无电梯，行动不便者慎入
- 塔顶风较大，注意安全', 
'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', 3, 1820, 73, 'published'),

(1, '深州蜜桃采摘一日游：甜蜜的田园时光', 
'## 采摘季节
深州蜜桃最佳采摘期是7-8月，此时桃子成熟，香甜多汁。我们选择的是位于深州市郊的大型观光园。

### 采摘体验
果园面积很大，不同品种的桃子分区种植。工作人员会告诉你哪些区域的桃子已经成熟。

采摘建议：
1. 选择色泽红润、手感微软的桃子
2. 轻轻旋转即可摘下，不要硬扯
3. 园内可以免费品尝
4. 带走的桃子按重量计费（15-20元/斤）

### 周边活动
- 农家乐午餐：特色农家菜
- 亲子活动区：小朋友可以喂小动物
- 休闲区：树荫下品茶聊天

## 出行建议
- 自驾：从市区出发约40分钟
- 公交：可乘坐城际公交
- 最佳出行时间：上午9-11点，避开正午高温

## 费用
- 门票：50元/人（含2斤桃子）
- 额外采摘：15元/斤
- 午餐：人均60元

带上家人朋友，享受采摘乐趣，品尝新鲜蜜桃，度过美好的田园时光！', 
'https://images.unsplash.com/photo-1495570689269-d883b1224443?w=800', 8, 2680, 124, 'published'),

(2, '衡水美食探店：那些藏在老城区的地道小吃', 
'## 早餐篇

### 老李豆腐脑
位置：中华大街老城区
推荐：豆腐脑配油条，豆香浓郁，配料丰富

### 张记烧饼
位置：人民路菜市场旁
推荐：芝麻烧饼，刚出炉时最香

## 午餐篇

### 衡水湖全鱼宴
位置：湖畔路
特色：清蒸湖鱼、红烧鲤鱼、鱼头豆腐汤

### 冀州焖饼
位置：冀州老城
特色：焖饼配羊汤，冬天吃最舒服

## 小吃篇

### 武强老豆腐
位置：武强县城
特色：滑嫩细腻，点卤技术独特

### 深州酥糖
位置：深州特产店
特色：香甜酥脆，送礼佳品

## 美食地图
建议花2-3天时间，专门探店衡水美食。每一道小吃背后都有故事，每一个老店都承载着城市记忆。

记得空着肚子来，带着满足离开！', 
NULL, NULL, 1950, 98, 'published');

-- 插入评论数据
INSERT INTO comments (guide_id, user_id, content) VALUES
(1, 2, '攻略写得太详细了！正好计划国庆去衡水湖，这篇攻略帮了大忙！'),
(1, 3, '观鸟的建议特别实用，已经收藏了，感谢分享！'),
(2, 1, '武强年画真的很美，博物馆值得一去，体验印制年画很有意思。'),
(3, 2, '上周刚去过宝云塔，确实如文中所说，登顶视野超赞！'),
(4, 3, '深州蜜桃真的超甜，去年去采摘过，今年还想再去！'),
(5, 1, '作为本地人，这份美食攻略整理得很全面，有些老店连我都不知道呢。');

-- 插入点赞数据
INSERT INTO likes (guide_id, user_id) VALUES
(1, 2), (1, 3),
(2, 1), (2, 3),
(3, 1), (3, 2),
(4, 1), (4, 2),
(5, 2), (5, 3);
