import React, { useEffect, useState } from 'react';
import { Form, Button, Accordion } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCategoryFilter,
  setTagFilter,
  setYearFilter,
  setPopularityFilter,
  clearFilters,
} from '../redux/actions/filterActions';
import './game_sidebar.css';

const categories = [
  { id: 4, name: 'Action' },
  { id: 3, name: 'Adventure' },
  { id: 5, name: 'RPG' },
  { id: 10, name: 'Strategy' },
  { id: 2, name: 'Shooter' },
  { id: 14, name: 'Simulation' },
  { id: 7, name: 'Puzzle' },
  { id: 11, name: 'Arcade' },
  { id: 83, name: 'Platformer' },
  { id: 1, name: 'Racing' },
];

const tags = [
  { id: 31, name: 'Singleplayer' },
  { id: 7, name: 'Multiplayer' },
  { id: 32, name: 'Atmospheric' },
  { id: 42, name: 'Great Soundtrack' },
  { id: 118, name: 'Story Rich' },
  { id: 4, name: 'Funny' },
  { id: 40, name: 'Dark Fantasy' },
  { id: 18, name: 'Co-op' },
  { id: 8, name: 'First-Person' },
  { id: 9, name: 'Open World' },
];

const years = Array.from({ length: 23 }, (_, i) => 2024 - i);

const Sidebar = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.filters);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedPopularity, setSelectedPopularity] = useState('');

  useEffect(() => {
    setSelectedCategories(filters.categories || []);
    setSelectedTags(filters.tags || []);
    setSelectedYear(filters.year || '');
    setSelectedPopularity(filters.popularity || '');
  }, [filters]);

  const handleCheckboxChange = (id, selectedItems, setSelectedItems) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyFilters = () => {
    dispatch(setCategoryFilter(selectedCategories));
    dispatch(setTagFilter(selectedTags));
    dispatch(setYearFilter(selectedYear));
    dispatch(setPopularityFilter(selectedPopularity));
    localStorage.setItem(
      'filters',
      JSON.stringify({
        categories: selectedCategories,
        tags: selectedTags,
        year: selectedYear,
        popularity: selectedPopularity,
      })
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedTags([]);
    setSelectedYear('');
    setSelectedPopularity('');
    dispatch(clearFilters());
    localStorage.removeItem('filters');
  };

  const renderCheckboxList = (items, selectedItems, setSelectedItems) =>
    items.map((item) => (
      <Form.Check
        key={item.id}
        type="checkbox"
        id={`${item.name}-${item.id}`}
        label={item.name}
        checked={selectedItems.includes(item.id)}
        onChange={() => handleCheckboxChange(item.id, selectedItems, setSelectedItems)}
        className="mb-2 text-light custom-checkbox"
      />
    ));

  return (
    <div className="sidebar bg-dark text-light p-3">
      <h4 className="filter-heading text-light">Filters</h4>

      <Accordion defaultActiveKey={['0']} alwaysOpen className="accordion-dark">
        <Accordion.Item eventKey="0" className="bg-dark text-light">
          <Accordion.Header>Categories</Accordion.Header>
          <Accordion.Body>{renderCheckboxList(categories, selectedCategories, setSelectedCategories)}</Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1" className="bg-dark text-light">
          <Accordion.Header>Tags</Accordion.Header>
          <Accordion.Body>{renderCheckboxList(tags, selectedTags, setSelectedTags)}</Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2" className="bg-dark text-light">
          <Accordion.Header>Release Year</Accordion.Header>
          <Accordion.Body>
            <Form.Select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-dark text-light custom-select"
            >
              <option value="">Select year</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </Form.Select>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="3" className="bg-dark text-light">
          <Accordion.Header>Popularity</Accordion.Header>
          <Accordion.Body>
            <Form.Check
              type="radio"
              name="popularity"
              id="popularity-high"
              label="Highest Rated"
              checked={selectedPopularity === 'desc'}
              onChange={() => setSelectedPopularity('desc')}
              className="mb-2 text-light custom-radio"
            />
            <Form.Check
              type="radio"
              name="popularity"
              id="popularity-low"
              label="Lowest Rated"
              checked={selectedPopularity === 'asc'}
              onChange={() => setSelectedPopularity('asc')}
              className="mb-2 text-light custom-radio"
            />
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <div className="filter-buttons mt-3">
        <Button variant="primary" onClick={applyFilters} className="me-2 custom-button">
          Apply Filters
        </Button>
        <Button variant="outline-secondary" onClick={resetFilters} className="custom-button-outline">
          Reset
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
