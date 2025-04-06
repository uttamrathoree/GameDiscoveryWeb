import { 
    FETCH_GAMES_REQUEST, 
    FETCH_GAMES_SUCCESS, 
    FETCH_GAMES_FAILURE,
    FETCH_GAME_DETAILS_REQUEST,
    FETCH_GAME_DETAILS_SUCCESS,
    FETCH_GAME_DETAILS_FAILURE,
    SEARCH_GAMES
  } from '../actions/types';
  
  const initialState = {
    games: [],
    loading: false,
    error: null,
    currentGame: null,
    filteredGames: [],
    page: 1,
    totalPages: 0
  };
  
  export default function(state = initialState, action) {
    switch (action.type) {
      case FETCH_GAMES_REQUEST:
        return {
          ...state,
          loading: true
        };
      case FETCH_GAMES_SUCCESS:
        return {
          ...state,
          loading: false,
          games: action.payload.results,
          filteredGames: action.payload.results,
          page: action.payload.page,
          totalPages: Math.ceil(action.payload.count / 20) // Assuming 20 items per page
        };
      case FETCH_GAMES_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload
        };
      case FETCH_GAME_DETAILS_REQUEST:
        return {
          ...state,
          loading: true
        };
      case FETCH_GAME_DETAILS_SUCCESS:
        return {
          ...state,
          loading: false,
          currentGame: action.payload
        };
      case FETCH_GAME_DETAILS_FAILURE:
        return {
          ...state,
          loading: false,
          error: action.payload
        };
      case SEARCH_GAMES:
        return {
          ...state,
          filteredGames: state.games.filter(game => 
            game.name.toLowerCase().includes(action.payload.toLowerCase())
          )
        };
      default:
        return state;
    }
  }