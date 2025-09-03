import './HomePage.css';
import brainImage from '../assets/brain.png';
import { useEffect, useState } from 'react';

const textArray = [
  "What is Mentify",
  "Mentify is a platform for mental health awareness and support.",
];

function HomePage() {
  const [text, setText] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!erasing) {
        if (charIndex < textArray[lineIndex].length) {
          setText(prev => prev + textArray[lineIndex][charIndex]);
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setErasing(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setText(prev => prev.slice(0, -1));
          setCharIndex(charIndex - 1);
        } else {
          setErasing(false);
          setLineIndex((lineIndex + 1) % textArray.length);
        }
      }
    }, erasing ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, erasing, lineIndex]);

  return (
    <div className="home-container">
      <div className="home-left">
        <h1 className="typewriter-text">{text}</h1>
        {lineIndex === 0 && !erasing && charIndex === textArray[0].length && (
          <p>Mentify is a platform for mental health awareness and support.</p>
        )}
        <button className="get-started-btn">Get Started</button>
      </div>
      <div className="home-right">
        <img src={brainImage} alt="Brain" className="brain-img" />
      </div>
    </div>
  );
}

export default HomePage;
