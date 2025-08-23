-- Drop existing tables if they exist
DROP TABLE IF EXISTS color_shades;
DROP TABLE IF EXISTS color_groups;
DROP TABLE IF EXISTS colors;

-- Create color_groups table
CREATE TABLE color_groups (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

-- Create color_shades table with foreign key to color_groups
CREATE TABLE color_shades (
  id SERIAL PRIMARY KEY,
  color_group_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  hex VARCHAR(7) NOT NULL,
  FOREIGN KEY (color_group_id) REFERENCES color_groups(id) ON DELETE CASCADE
);

-- Create indexes for faster queries
CREATE INDEX idx_color_shades_group_id ON color_shades (color_group_id);
CREATE INDEX idx_color_groups_name ON color_groups (name);
