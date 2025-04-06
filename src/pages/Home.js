import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import Header from '../components/game_navbar';
import Sidebar from '../components/game_sidebar';
import GameList from '../components/list';
import Pagination from '../components/Pagination.js';
import { fetchGames } from '../redux/actions/gameActions';

const Home = () => {
  const dispatch = useDispatch();
  const { games, filteredGames, loading, error, page, totalPages } = useSelector(state => state.games);
  const filters = useSelector(state => state.filters);
  
  // Handle page change
  const handlePageChange = (newPage) => {
    dispatch(fetchGames(newPage, filters));
    window.scrollTo(0, 0);
  };
  
  // Fetch games on initial load and filter changes
  useEffect(() => {
    dispatch(fetchGames(page, filters));
  }, [dispatch, filters]);
  
  return (
    <div className="home-page">
      <Header />
      <Container fluid>
        <Row>
          <Col md={3} lg={2} className="sidebar-wrapper">
            <Sidebar />
          </Col>
          <Col md={9} lg={10} className="main-content">
            <h1 className="mb-4">Discover Games</h1>
            {loading ? (
              <div className="text-center">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : error ? (
              <div className="alert alert-danger">{error}</div>
            ) : (
              <>
                <GameList games={filteredGames.length > 0 ? filteredGames : games} />
                <Pagination 
                  currentPage={page} 
                  totalPages={totalPages} 
                  onPageChange={handlePageChange} 
                />
              </>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;