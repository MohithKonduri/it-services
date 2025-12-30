-- Database schema


-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('dean', 'hod', 'admin') NOT NULL,
  department VARCHAR(100) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Systems Table (Computers/Assets)
CREATE TABLE IF NOT EXISTS systems (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  department VARCHAR(100) DEFAULT NULL,
  configuration TEXT, -- e.g., "i5, 16GB RAM, 512GB SSD"
  status ENUM('available', 'in_use', 'maintenance') DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Requests Table
CREATE TABLE IF NOT EXISTS requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  hod_id INT NOT NULL,
  dean_status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  admin_status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending', -- only relevant if dean approves
  request_type ENUM('new_system', 'repair', 'replacement', 'software') NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hod_id) REFERENCES users(id)
);

-- Maintenance/Log Table
CREATE TABLE IF NOT EXISTS maintenance_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  system_id INT NOT NULL,
  admin_id INT NOT NULL,
  action TEXT,
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (system_id) REFERENCES systems(id),
  FOREIGN KEY (admin_id) REFERENCES users(id)
);

-- SEED DATA
-- Passwords are 'password123' hashed (using separate bcrypt generation manually or just plain text for now, but instructions say secure auth. 
-- I will use a simple hash placeholder here, but in the app I will use bcrypt. 
-- For the seed, I'll insert a known hash. 
-- Hash for 'password123': $2b$10$wW9/e.j.d.m.l.p.etc... (I'll implement the seed script in JS or provide a running script).
-- Let's stick to the SQL file. I'll Put a placeholder hash: '$2b$10$5u.q1/....' -> actually let's just make the node app handle seeding if empty, or provide a separate seed.js.
-- User asked for "Sample seed data" in deliverables. I will include it here. 
-- Hash for '123456' is $2y$10$Zw.d... wait, I'll make a helper to register them.
-- Or better, I will assume '123456' for everyone and use a known hash.
-- $2b$10$vI8aWBdWs4/c3.l.. (example)

-- Let's just create the tables here. I'll create a seed.js to populate it properly using the bcrypt library.
