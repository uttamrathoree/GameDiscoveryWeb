import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useUser, SignInButton, SignOutButton } from '@clerk/clerk-react';
import SearchBar from './SearchBar';
import './game_navbar.css';
import logo from './logo.png'

const Header = () => {
  const { isSignedIn, user } = useUser();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const libraryCount = useSelector(state => state.library.savedGames.length);
  
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="header">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">
          <img 
            src={logo} 
            alt="Game Explorer Logo" 
            height="30" 
            className="d-inline-block align-top me-2" 
          />
          game_page
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <SearchBar />
          <Nav className="ms-auto">
            {isSignedIn ? (
              <>
                <Nav.Link as={Link} to="/library" className="library-link">
                  <i className="bi bi-heart-fill me-1"></i>
                  favorite ({libraryCount})
                </Nav.Link>
                <div className="user-profile d-flex align-items-center">
                  <span className="text-light me-3">
                    {user.firstName || user.username}
                  </span>
                  <SignOutButton>
                    <Button variant="outline-light" size="sm">Sign Out</Button>
                  </SignOutButton>
                </div>
              </>
            ) : (
              <>
                <Nav.Link 
                  onClick={() => navigate('/login')}
                  className="auth-link"
                >
                  <i className="bi bi-heart me-1"></i>
                  Library
                </Nav.Link>
                <SignInButton mode="modal">
                  <Button variant="outline-light" size="sm">Sign In</Button>
                </SignInButton>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;