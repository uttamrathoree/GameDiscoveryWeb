import { 
  SET_CATEGORY_FILTER, 
  SET_TAG_FILTER, 
  SET_YEAR_FILTER, 
  SET_POPULARITY_FILTER, 
  CLEAR_FILTERS 
} from '../actions/types';

const initialState = {
  categories: [],
  tags: [],
  year: null,
  popularity: null,
};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_CATEGORY_FILTER:
      return { ...state, categories: action.payload };
    case SET_TAG_FILTER:
      return { ...state, tags: action.payload };
    case SET_YEAR_FILTER:
      return { ...state, year: action.payload };
    case SET_POPULARITY_FILTER:
      return { ...state, popularity: action.payload };
    case CLEAR_FILTERS:
      return { ...initialState };
    default:
      return state;
  }
};

export default filterReducer;
