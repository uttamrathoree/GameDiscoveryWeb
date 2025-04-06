import React, { useState, useEffect } from 'react';
import { Form, InputGroup } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { searchGames } from '../redux/actions/gameActions';
import './SearchBar.css';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    const debounceSearch = setTimeout(() => {
      if (searchTerm.trim()) {
        dispatch(searchGames(searchTerm));
      }
    }, 300);

    return () => clearTimeout(debounceSearch);
  }, [searchTerm, dispatch]);

  const handleInputChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className="search-container">
      <InputGroup>
        <InputGroup.Text>
          <i className="bi bi-search"></i>
        </InputGroup.Text>
        <Form.Control
          type="text"
          placeholder="Find your game..."
          aria-label="Search"
          value={searchTerm}
          onChange={handleInputChange}
          className="search-input"
          style={{ color: 'black' }}
        />
      </InputGroup>
    </div>
  );
};

export default SearchBar;
