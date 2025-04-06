import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { SignIn, useUser } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';
import Header from '../components/game_navbar';
// import './Login.css';

const Login = () => {
  const { isSignedIn } = useUser();
  
  // Redirect if already signed in
  if (isSignedIn) {
    return <Navigate to="/" replace />;
  }
  
  return (
    <div className="login-page">
      <Header />
      <Container className="auth-container">
        <Card className="auth-card">
          <Card.Body>
            <h2 className="text-center mb-4">Sign In</h2>
            <SignIn 
              routing="path" 
              path="/login" 
              signUpUrl="/signup"
              redirectUrl="/"
            />
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default Login;