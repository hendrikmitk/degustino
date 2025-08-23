import express from 'express';
import { 
  getAllColorGroups,
  getAllColorShades,
  getColorShadesByGroupName,
  getColorShadesByGroupId,
  getRandomColorShadesByGroupName,
  getRandomColorGroup,
  getAllColorGroupNames,
  getGameData
} from '../db/colors';

const router = express.Router();

// Get all color shades with their group information
router.get('/shades', async (req, res) => {
  try {
    const shades = await getAllColorShades();
    res.json(shades);
  } catch (error) {
    console.error('Error fetching color shades:', error);
    res.status(500).json({ error: 'Failed to fetch color shades' });
  }
});

// Get all color groups
router.get('/groups', async (req, res) => {
  try {
    const groups = await getAllColorGroups();
    res.json(groups);
  } catch (error) {
    console.error('Error fetching color groups:', error);
    res.status(500).json({ error: 'Failed to fetch color groups' });
  }
});

// Get all color group names
router.get('/group-names', async (req, res) => {
  try {
    const groupNames = await getAllColorGroupNames();
    res.json(groupNames);
  } catch (error) {
    console.error('Error fetching color group names:', error);
    res.status(500).json({ error: 'Failed to fetch color group names' });
  }
});

// Get color shades by group name
router.get('/group/:groupName', async (req, res) => {
  try {
    const { groupName } = req.params;
    const shades = await getColorShadesByGroupName(groupName);
    
    if (shades.length === 0) {
      return res.status(404).json({ error: 'Color group not found' });
    }
    
    res.json(shades);
  } catch (error) {
    console.error('Error fetching color shades by group:', error);
    res.status(500).json({ error: 'Failed to fetch color shades by group' });
  }
});

// Get color shades by group ID
router.get('/group/id/:groupId', async (req, res) => {
  try {
    const groupId = parseInt(req.params.groupId);
    
    if (isNaN(groupId)) {
      return res.status(400).json({ error: 'Invalid group ID' });
    }
    
    const shades = await getColorShadesByGroupId(groupId);
    
    if (shades.length === 0) {
      return res.status(404).json({ error: 'Color group not found' });
    }
    
    res.json(shades);
  } catch (error) {
    console.error('Error fetching color shades by group ID:', error);
    res.status(500).json({ error: 'Failed to fetch color shades by group ID' });
  }
});

// Get random color shades from a specific group by name
router.get('/random/group/:groupName', async (req, res) => {
  try {
    const { groupName } = req.params;
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 4;
    
    const shades = await getRandomColorShadesByGroupName(groupName, limit);
    
    if (shades.length === 0) {
      return res.status(404).json({ error: 'Color group not found' });
    }
    
    res.json(shades);
  } catch (error) {
    console.error('Error fetching random color shades by group:', error);
    res.status(500).json({ error: 'Failed to fetch random color shades by group' });
  }
});

// Get a random color group
router.get('/random/group', async (req, res) => {
  try {
    const colorGroup = await getRandomColorGroup();
    
    if (!colorGroup) {
      return res.status(404).json({ error: 'No color groups found' });
    }
    
    res.json(colorGroup);
  } catch (error) {
    console.error('Error fetching random color group:', error);
    res.status(500).json({ error: 'Failed to fetch random color group' });
  }
});

// Get game data (random color group with random shades)
router.get('/game', async (req, res) => {
  try {
    const gameData = await getGameData();
    res.json(gameData);
  } catch (error) {
    console.error('Error fetching game data:', error);
    res.status(500).json({ error: 'Failed to fetch game data' });
  }
});

export default router;
