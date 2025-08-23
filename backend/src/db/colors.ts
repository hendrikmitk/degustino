import pool from '../db';

interface ColorGroup {
  id: number;
  name: string;
}

interface ColorShade {
  id: number;
  color_group_id: number;
  name: string;
  hex: string;
  group_name?: string; // Optional field for joined queries
}

/**
 * Get all color groups from the database
 */
export async function getAllColorGroups(): Promise<ColorGroup[]> {
  const result = await pool.query('SELECT * FROM color_groups ORDER BY name');
  return result.rows;
}

/**
 * Get all color shades from the database
 */
export async function getAllColorShades(): Promise<ColorShade[]> {
  const result = await pool.query(`
    SELECT s.*, g.name as group_name 
    FROM color_shades s
    JOIN color_groups g ON s.color_group_id = g.id
    ORDER BY g.name, s.name
  `);
  return result.rows;
}

/**
 * Get color shades by color group name
 */
export async function getColorShadesByGroupName(groupName: string): Promise<ColorShade[]> {
  const result = await pool.query(`
    SELECT s.* 
    FROM color_shades s
    JOIN color_groups g ON s.color_group_id = g.id
    WHERE g.name = $1
    ORDER BY s.name
  `, [groupName]);
  return result.rows;
}

/**
 * Get color shades by color group id
 */
export async function getColorShadesByGroupId(groupId: number): Promise<ColorShade[]> {
  const result = await pool.query(
    'SELECT * FROM color_shades WHERE color_group_id = $1 ORDER BY name',
    [groupId]
  );
  return result.rows;
}

/**
 * Get random color shades from a specific color group by name
 */
export async function getRandomColorShadesByGroupName(groupName: string, limit: number = 4): Promise<ColorShade[]> {
  const result = await pool.query(`
    SELECT s.* 
    FROM color_shades s
    JOIN color_groups g ON s.color_group_id = g.id
    WHERE g.name = $1
    ORDER BY RANDOM()
    LIMIT $2
  `, [groupName, limit]);
  return result.rows;
}

/**
 * Get random color shades from a specific color group by id
 */
export async function getRandomColorShadesByGroupId(groupId: number, limit: number = 4): Promise<ColorShade[]> {
  const result = await pool.query(
    'SELECT * FROM color_shades WHERE color_group_id = $1 ORDER BY RANDOM() LIMIT $2',
    [groupId, limit]
  );
  return result.rows;
}

/**
 * Get a random color group
 */
export async function getRandomColorGroup(): Promise<ColorGroup> {
  const result = await pool.query(
    'SELECT * FROM color_groups ORDER BY RANDOM() LIMIT 1'
  );
  return result.rows[0];
}

/**
 * Get all available color group names
 */
export async function getAllColorGroupNames(): Promise<string[]> {
  const result = await pool.query(
    'SELECT name FROM color_groups ORDER BY name'
  );
  return result.rows.map(row => row.name);
}

/**
 * Get game data (random color group with random shades)
 */
export async function getGameData(): Promise<{ color: ColorShade, shades: ColorShade[] }> {
  // Get a random color group
  const colorGroup = await getRandomColorGroup();
  
  if (!colorGroup) {
    throw new Error('No color groups found');
  }
  
  // Get random shades from this group
  const shades = await getRandomColorShadesByGroupId(colorGroup.id, 4);
  
  if (shades.length === 0) {
    throw new Error(`No shades found for color group ${colorGroup.name}`);
  }
  
  // Select a random shade as the target color
  const randomIndex = Math.floor(Math.random() * shades.length);
  const selectedColor = shades[randomIndex];
  
  return {
    color: selectedColor,
    shades: shades
  };
}
