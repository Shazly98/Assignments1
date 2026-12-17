-- Assignment 4 - questions 14, 15, 16
-- run this after the database retail_store is created

-- 14) create user and grant SELECT, INSERT, UPDATE
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'store123';
GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- 15) revoke UPDATE
REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- 16) grant DELETE only on Sales table
GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;
