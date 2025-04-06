import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { SignUp, useUser } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';
import Header from '../components/game_navbar';
// import './Login.css'; // Reuse the same styles

const SignUpPage = () => {
  const { isSignedIn } = useUser();
  
  // Redirect if already signed in
  if (isSignedIn) {
    return <Navigate to="/" replace />;
  }
  
  return (
    <div className="signup-page">
      <Header />
      <Container className="auth-container">
        <Card className="auth-card">
          <Card.Body>
            <h2 className="text-center mb-4">Register as a user</h2>
            <SignUp 
              routing="path" 
              path="/signup" 
              signInUrl="/login"
            />
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default SignUp;