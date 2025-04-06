import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useUser } from '@clerk/clerk-react';
import { addToLibrary, removeFromLibrary } from '../redux/actions/libraryActions';
import './GameCard.css';

const GameCard = ({ game }) => {
  const dispatch = useDispatch();
  const { isSignedIn } = useUser();
  const savedGames = useSelector(state => state.library.savedGames);
  const isInLibrary = savedGames.some(savedGame => savedGame.id === game.id);
  
  // Toggle library/bookmark status
  const toggleLibrary = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isSignedIn) {
      alert('Please sign in to add games to your library.');
      return;
    }
    
    if (isInLibrary) {
      dispatch(removeFromLibrary(game.id));
    } else {
      dispatch(addToLibrary(game));
    }
  };
  
  return (
    <Card className="game-card">
      <Link to={`/game/${game.id}`} className="game-link">
        <div className="card-img-wrapper">
          <Card.Img 
            variant="top" 
            src={game.background_image} 
            alt={game.name} 
            className="game-image"
            style={{ objectFit: 'cover', width: '100%', height: '200px' }}
          />
          <span className="rating-badge">
            <i className="bi bi-star-fill me-1"></i>
            {game.rating.toFixed(1)}
          </span>
          <button 
            className={`bookmark-btn ${isInLibrary ? 'active' : ''}`}
            onClick={toggleLibrary}
          >
            <i className={`bi ${isInLibrary ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        </div>
        
        <Card.Body>
          <Card.Title className="game-title">{game.name}</Card.Title>
          <div className="game-meta">
            <div className="game-categories">
              {game.genres && game.genres.slice(0, 2).map(genre => (
                <Badge key={genre.id} bg="secondary" className="me-1">{genre.name}</Badge>
              ))}
            </div>
            <div className="game-released">
              <small>Released: {new Date(game.released).getFullYear()}</small>
            </div>
          </div>
          <div className="game-tags">
            {game.tags && game.tags.slice(0, 3).map(tag => (
              <Badge key={tag.id} bg="light" text="dark" className="me-1 mb-1">{tag.name}</Badge>
            ))}
          </div>
        </Card.Body>
      </Link>
    </Card>
  );
};

export default GameCard;