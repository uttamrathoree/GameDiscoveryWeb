import {
    SET_CATEGORY_FILTER,
    SET_TAG_FILTER,
    SET_YEAR_FILTER,
    SET_POPULARITY_FILTER,
    CLEAR_FILTERS
  } from './types';
  
  // Set category filter
  export const setCategoryFilter = (categories) => ({
    type: SET_CATEGORY_FILTER,
    payload: categories
  });
  
  // Set tag filter
  export const setTagFilter = (tags) => ({
    type: SET_TAG_FILTER,
    payload: tags
  });
  
  // Set year filter
  export const setYearFilter = (year) => ({
    type: SET_YEAR_FILTER,
    payload: year
  });
  
  // Set popularity filter
  export const setPopularityFilter = (popularity) => ({
    type: SET_POPULARITY_FILTER,
    payload: popularity
  });
  
  // Clear all filters
  export const clearFilters = () => ({
    type: CLEAR_FILTERS
  });