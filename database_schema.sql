-- Create Database
CREATE DATABASE IF NOT EXISTS agricultural_machinery;
USE agricultural_machinery;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL UNIQUE
);

-- Machinery Table
CREATE TABLE IF NOT EXISTS machinery (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category_id INT NOT NULL,
  owner_id INT NOT NULL,
  rent_per_hour DECIMAL(10, 2) NOT NULL,
  image_path VARCHAR(255),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (owner_id) REFERENCES users(id)
);

-- Rentals Table
CREATE TABLE IF NOT EXISTS rentals (
  id INT PRIMARY KEY AUTO_INCREMENT,
  machinery_id INT NOT NULL,
  renter_id INT NOT NULL,
  start_time DATETIME NOT NULL,
  end_time DATETIME,
  total_hours DECIMAL(10, 2),
  total_cost DECIMAL(10, 2),
  status ENUM('Active', 'Completed') DEFAULT 'Active',
  FOREIGN KEY (machinery_id) REFERENCES machinery(id),
  FOREIGN KEY (renter_id) REFERENCES users(id)
);

-- Insert sample categories
INSERT INTO categories (name) VALUES 
  ('Tractor'),
  ('Harvester'),
  ('Cultivator'),
  ('Plough'),
  ('Seeder'),
  ('Sprayer'),
  ('Thresher'),
  ('Baler');
