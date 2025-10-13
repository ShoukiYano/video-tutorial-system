接続はホスト側で実行済み想定
-- CREATE DATABASE video_tutorial_db; など


-- 拡張：タイムスタンプ更新トリガ
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
NEW.updated_at = NOW();
RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- users
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
username VARCHAR(50) UNIQUE NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,
password_hash VARCHAR(255) NOT NULL, -- Bcrypt
role VARCHAR(20) DEFAULT 'student', -- 'admin' / 'student'
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- categories
CREATE TABLE IF NOT EXISTS categories (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
description TEXT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- videos
CREATE TABLE IF NOT EXISTS videos (
id SERIAL PRIMARY KEY,
title VARCHAR(200) NOT NULL, -- 表示用のタイトル（編集名）
youtube_url VARCHAR(500) NOT NULL, -- YouTube URL
description TEXT,
category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
added_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
thumbnail_url VARCHAR(500),
duration VARCHAR(20),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- watch_history
CREATE TABLE IF NOT EXISTS watch_history (
id SERIAL PRIMARY KEY,
user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
watched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
completed BOOLEAN DEFAULT FALSE
);


-- indexes
CREATE INDEX IF NOT EXISTS idx_videos_category ON videos(category_id);
CREATE INDEX IF NOT EXISTS idx_watch_history_user ON watch_history(user_id);


-- triggers
DROP TRIGGER IF EXISTS trg_users_updated ON users;
CREATE TRIGGER trg_users_updated BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION set_updated_at();


DROP TRIGGER IF EXISTS trg_videos_updated ON videos;
CREATE TRIGGER trg_videos_updated BEFORE UPDATE ON videos
FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- seed categories
INSERT INTO categories (name, description)
VALUES ('JavaScript基礎','JavaScriptの基本概念と文法'),
('React入門','Reactの基礎から実践まで'),
('Next.js開発','Next.jsを使った開発手法')
ON CONFLICT DO NOTHING;
