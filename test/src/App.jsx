import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SignedIn, SignedOut, SignIn, RedirectToSignIn, UserButton } from '@clerk/clerk-react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ChatNow from './components/ChatNow';
import Blog from './components/Blog';
import ProgessTracker from './components/ProgessTracker';

function App() {
  return (
    <>
      <SignedOut>
        {/* If signed out, redirect to Sign In */}
        <RedirectToSignIn />
      </SignedOut>

      <SignedIn>
        {/* If signed in, show full app */}
        <Router>
          {/* Clerk User Icon */}
          <div style={{ position: 'absolute', top: 10, right: 20, zIndex: 1000 }}>
            <UserButton />
          </div>

          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/chat" element={<ChatNow />} />
            <Route path="/blog" element={ <Blog/>} />
            <Route path="/progress" element={ <ProgessTracker/>} />
            {/* Add more protected routes here */}
          </Routes>
        </Router>
      </SignedIn>
    </>
  );
}


export default App;
