import { ref, computed } from 'vue';
import {
  getAllColorShades,
  getAllColorGroups,
  getAllColorGroupNames,
  getColorShadesByGroupName,
  getColorShadesByGroupId,
  getRandomColorShadesByGroupName,
  getRandomColorGroup,
  getGameData,
} from '../api/colors';

// Global state - shared across all components
const colorShades = ref([]);
const colorGroups = ref([]);
const colorGroupNames = ref([]);
const selectedGroup = ref('');
const selectedGroupId = ref(null);
const groupShades = ref([]);
const isLoading = ref(false);
const error = ref(null);

// Game state - global
const gameColor = ref(null);
const gameShades = ref([]);
const colorBuffer = ref([]);

/**
 * Composable for managing color state throughout the application
 */
export function useColorState() {
  // Computed
  const availableColorGroups = computed(() => colorGroups.value);
  const availableColorGroupNames = computed(() => colorGroupNames.value);
  const currentGroupShades = computed(() => groupShades.value);

  // Actions

  /**
   * Fetch all color shades from the API
   */
  async function fetchAllColorShades() {
    isLoading.value = true;
    error.value = null;

    try {
      colorShades.value = await getAllColorShades();
    } catch (err) {
      error.value = 'Failed to fetch color shades';
      console.error(err);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch all color groups from the API
   */
  async function fetchAllColorGroups() {
    isLoading.value = true;
    error.value = null;

    try {
      colorGroups.value = await getAllColorGroups();
    } catch (err) {
      error.value = 'Failed to fetch color groups';
      console.error(err);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch all color group names from the API
   */
  async function fetchAllColorGroupNames() {
    isLoading.value = true;
    error.value = null;

    try {
      colorGroupNames.value = await getAllColorGroupNames();
    } catch (err) {
      error.value = 'Failed to fetch color group names';
      console.error(err);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch color shades by group name
   */
  async function fetchColorShadesByGroupName(groupName) {
    if (!groupName) return;

    isLoading.value = true;
    error.value = null;
    selectedGroup.value = groupName;

    try {
      groupShades.value = await getColorShadesByGroupName(groupName);
    } catch (err) {
      error.value = `Failed to fetch color shades for group: ${groupName}`;
      console.error(err);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch color shades by group ID
   */
  async function fetchColorShadesByGroupId(groupId) {
    if (!groupId) return;

    isLoading.value = true;
    error.value = null;
    selectedGroupId.value = groupId;

    try {
      groupShades.value = await getColorShadesByGroupId(groupId);

      // Find the group name for this ID
      const group = colorGroups.value.find((g) => g.id === groupId);
      if (group) {
        selectedGroup.value = group.name;
      }
    } catch (err) {
      error.value = `Failed to fetch color shades for group ID: ${groupId}`;
      console.error(err);
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch random color shades by group name
   */
  async function fetchRandomColorShadesByGroupName(groupName, limit = 4) {
    if (!groupName) return [];

    isLoading.value = true;
    error.value = null;

    try {
      return await getRandomColorShadesByGroupName(groupName, limit);
    } catch (err) {
      error.value = `Failed to fetch random color shades for group: ${groupName}`;
      console.error(err);
      return [];
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Fetch a random color group
   */
  async function fetchRandomColorGroup() {
    isLoading.value = true;
    error.value = null;

    try {
      return await getRandomColorGroup();
    } catch (err) {
      error.value = 'Failed to fetch random color group';
      console.error(err);
      return null;
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Initialize game with random color and shades
   */
  async function initGame() {
    isLoading.value = true;
    error.value = null;

    try {
      // Fetch game data from the API
      const data = await getGameData();

      // Check if the API returned an error object
      if (data.error) {
        throw new Error(data.message || 'Failed to load game data');
      }

      // Set game shades
      gameShades.value = data.shades;

      // Set the target color
      const newColor = data.color;

      // Check if the color is already in the buffer
      if (colorBuffer.value.some((c) => c.id === newColor.id)) {
        // Try again if the color is already in the buffer
        return initGame();
      }

      // Add to buffer and set as current color
      colorBuffer.value.push(newColor);
      gameColor.value = newColor;
    } catch (err) {
      console.error('Error initializing game:', err);
      error.value = 'Failed to load game data. Please try again.';
    } finally {
      isLoading.value = false;
    }
  }

  /**
   * Clear the color buffer
   */
  function clearColorBuffer() {
    colorBuffer.value = [];
  }

  return {
    // State
    colorShades,
    colorGroups,
    colorGroupNames,
    selectedGroup,
    selectedGroupId,
    groupShades,
    isLoading,
    error,

    // Game state
    gameColor,
    gameShades,
    colorBuffer,

    // Computed
    availableColorGroups,
    availableColorGroupNames,
    currentGroupShades,

    // Actions
    fetchAllColorShades,
    fetchAllColorGroups,
    fetchAllColorGroupNames,
    fetchColorShadesByGroupName,
    fetchColorShadesByGroupId,
    fetchRandomColorShadesByGroupName,
    fetchRandomColorGroup,
    initGame,
    clearColorBuffer,
  };
}
