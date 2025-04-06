import { ADD_TO_LIBRARY, REMOVE_FROM_LIBRARY } from './types';

// Add game to library
export const addToLibrary = (game) => ({
  type: ADD_TO_LIBRARY,
  payload: game
});

// Remove game from library
export const removeFromLibrary = (gameId) => ({
  type: REMOVE_FROM_LIBRARY,
  payload: gameId
});