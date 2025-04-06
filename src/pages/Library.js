import React from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import Header from '../components/game_navbar';
import GameList from '../components/list';
import './Library.css';

const Library = () => {
  const { isSignedIn, isLoaded } = useUser();
  const { savedGames } = useSelector(state => state.library);
  
  // Redirect if not signed in
  if (isLoaded && !isSignedIn) {
    return <Navigate to="/login" replace />;
  }
  
  return (
    <div className="library-page">
      <Header />
      <Container className="mt-4">
        <h1>Your Game Library</h1>
        <p>Games you've saved to your collection.</p>
        
        {savedGames.length === 0 ? (
          <Alert variant="info">
            <i className="bi bi-info-circle me-2"></i>
            Your library is empty. Browse games and add them to your library by clicking the bookmark icon.
          </Alert>
        ) : (
          <Row>
            <Col>
              <GameList games={savedGames} />
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Library;