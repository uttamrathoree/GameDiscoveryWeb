import { combineReducers } from 'redux';
import gameReducer from './gameReducer';
import filterReducer from './filterReducer';
import libraryReducer from './libraryReducer';

export default combineReducers({
  games: gameReducer,
  filters: filterReducer,
  library: libraryReducer
});