import { ADD_TO_LIBRARY, REMOVE_FROM_LIBRARY } from '../actions/types';

const initialState = {
  savedGames: JSON.parse(localStorage.getItem('savedGames')) || []
};

export default function(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_LIBRARY:
      const updatedLibrary = [...state.savedGames, action.payload];
      localStorage.setItem('savedGames', JSON.stringify(updatedLibrary));
      return {
        ...state,
        savedGames: updatedLibrary
      };
    case REMOVE_FROM_LIBRARY:
      const filteredLibrary = state.savedGames.filter(game => game.id !== action.payload);
      localStorage.setItem('savedGames', JSON.stringify(filteredLibrary));
      return {
        ...state,
        savedGames: filteredLibrary
      };
    default:
      return state;
  }
}