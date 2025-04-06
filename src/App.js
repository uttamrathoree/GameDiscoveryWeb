import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import { Provider } from "react-redux";
import store from "./redux/store";


// Pages
import Home from "./pages/Home";
import GameDetailPage from "./pages/GameDetailPage";
import Library from "./pages/Library";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

// Get Clerk Key from Environment Variables
const clerkPubKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY 
console.log(clerkPubKey)

// Debugging: Check if the key is loaded
if (!clerkPubKey) {
  console.warn("missing clerk publishable key");
  if (process.env.NODE_ENV === "development") {
    throw new Error("Clerk Publishable Key is missing! Add it to your .env file.");
  }
}

function App() {
  return (
    <Provider store={store}>
      <ClerkProvider publishableKey={clerkPubKey}>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game/:id" element={<GameDetailPage />} />
            <Route path="/library" element={<Library />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </Router>
      </ClerkProvider>
    </Provider>
  );
}

export default App;
