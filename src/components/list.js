import React from 'react';
import { Row, Col } from 'react-bootstrap';
import GameCard from './GameCard';
import './list.css';

const GameList = ({ games = [] }) => {
  return games.length === 0 ? (
    <div className="no-games">
      <p>No games found. Try adjusting your filters or search criteria.</p>
    </div>
  ) : (
    <div className="game-list">
      <Row xs={1} sm={2} md={2} lg={3} xl={4} className="g-4">
        {games.map(({ id, ...gameProps }) => (
          <Col key={id}>
            <GameCard game={{ id, ...gameProps }} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default GameList;
