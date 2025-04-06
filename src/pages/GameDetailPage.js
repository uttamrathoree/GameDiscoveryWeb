import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Badge, Button, Carousel } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useUser } from '@clerk/clerk-react';
import Header from '../components/game_navbar';
import { fetchGameDetails } from '../redux/actions/gameActions';
import { addToLibrary, removeFromLibrary } from '../redux/actions/libraryActions';
import gameService from '../services/gameservice';
import './GameDetailsPage.css';

const GameDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { isSignedIn } = useUser();

  const { currentGame, loading, error } = useSelector(state => state.games);
  const savedGames = useSelector(state => state.library.savedGames);

  const [screenshots, setScreenshots] = useState([]);
  const [isInLibrary, setIsInLibrary] = useState(false);

  useEffect(() => {
    dispatch(fetchGameDetails(id));

    const loadScreenshots = async () => {
      try {
        const data = await gameService.getGameScreenshots(id);
        setScreenshots(data);
      } catch (err) {
        console.error('Error loading screenshots:', err);
      }
    };

    loadScreenshots();
  }, [dispatch, id]);

  useEffect(() => {
    const gameExists = savedGames.some(game => game.id === parseInt(id));
    setIsInLibrary(gameExists);
  }, [savedGames, id]);

  const handleLibraryToggle = () => {
    if (!isSignedIn) {
      alert('Sign in to manage your library.');
      return;
    }

    if (isInLibrary) {
      dispatch(removeFromLibrary(parseInt(id)));
    } else if (currentGame) {
      dispatch(addToLibrary(currentGame));
    }
  };

  if (loading) {
    return (
      <div className="dark-theme" style={{ minHeight: '100vh' }}>
        <Header />
        <Container className="loading-container">
          <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </Container>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dark-theme" style={{ minHeight: '100vh' }}>
        <Header />
        <Container>
          <div className="alert alert-danger mt-4">{error}</div>
        </Container>
      </div>
    );
  }

  if (!currentGame) {
    return (
      <div className="dark-theme" style={{ minHeight: '100vh' }}>
        <Header />
        <Container>
          <div className="alert alert-warning mt-4">Game not found.</div>
        </Container>
      </div>
    );
  }

  return (
    <div className="game-detail-page dark-theme" style={{ minHeight: '100vh' }}>
      <Header />
      <div
        className="game-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${currentGame.background_image})`,
        }}
      >
        <Container className="text-center text-light py-5">
          <h1 className="game-title">{currentGame.name}</h1>
          <div className="game-meta mt-3">
            {currentGame.released && (
              <span className="release-date me-3">
                <i className="bi bi-calendar-event me-1"></i>
                {new Date(currentGame.released).toLocaleDateString()}
              </span>
            )}
            <span className="rating">
              <i className="bi bi-star-fill me-1"></i>
              {currentGame.rating.toFixed(1)} / 5
            </span>
          </div>
          <div className="game-genres mt-3">
            {currentGame.genres?.map(genre => (
              <Badge key={genre.id} bg="secondary" className="me-2">
                {genre.name}
              </Badge>
            ))}
          </div>
          <Button
            variant={isInLibrary ? 'danger' : 'primary'}
            className="mt-4"
            onClick={handleLibraryToggle}
          >
            <i className={`bi ${isInLibrary ? 'bi-bookmark-dash' : 'bi-bookmark-plus'} me-2`}></i>
            {isInLibrary ? 'Remove from Library' : 'Add to Library'}
          </Button>
        </Container>
      </div>

      <Container className="game-content mt-5">
        <Row>
          <Col lg={8}>
            <div className="game-description mb-5">
              <h3>Game Details</h3>
              <div dangerouslySetInnerHTML={{ __html: currentGame.description }} />
            </div>

            {screenshots.length > 0 && (
              <div className="game-screenshots mb-5">
                <h3>Screenshots</h3>
                <Carousel>
                  {screenshots.map(screenshot => (
                    <Carousel.Item key={screenshot.id}>
                      <img
                        className="d-block w-100"
                        src={screenshot.image}
                        alt={`Screenshot of ${currentGame.name}`}
                      />
                    </Carousel.Item>
                  ))}
                </Carousel>
              </div>
            )}
          </Col>

          <Col lg={4}>
            <div className="game-details-sidebar">
              {currentGame.platforms && (
                <div className="detail-section mb-4">
                  <h4>playable platforms</h4>
                  <ul className="platform-list">
                    {currentGame.platforms.map(platform => (
                      <li key={platform.platform.id}>{platform.platform.name}</li>
                    ))}
                  </ul>
                </div>
              )}

              {currentGame.developers?.length > 0 && (
                <div className="detail-section mb-4">
                  <h4>Developers of the game</h4>
                  <p>{currentGame.developers.map(dev => dev.name).join(', ')}</p>
                </div>
              )}

              {currentGame.publishers?.length > 0 && (
                <div className="detail-section mb-4">
                  <h4>Publishers of the game</h4>
                  <p>{currentGame.publishers.map(pub => pub.name).join(', ')}</p>
                </div>
              )}

              {currentGame.esrb_rating && (
                <div className="detail-section mb-4">
                  <h4>Rating</h4>
                  <Badge bg="secondary">{currentGame.esrb_rating.name}</Badge>
                </div>
              )}

              {currentGame.tags?.length > 0 && (
                <div className="detail-section mb-4">
                  <h4>Tags</h4>
                  <div className="tags-container">
                    {currentGame.tags.map(tag => (
                      <Badge key={tag.id} bg="dark" text="light" className="me-1 mb-1">
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default GameDetailPage;
