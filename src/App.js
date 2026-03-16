import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Subscription from './pages/Subscription';
import Roast from './pages/Roast';
import Note from './pages/Note';
import Wish from './pages/Wish';
import './App.css';

function App() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <Router>
      <audio ref={audioRef} src="/22.mp3" loop />
      <Navbar playing={playing} toggleMusic={toggleMusic} />
      <Routes>
        <Route path="/" element={<Subscription />} />
        <Route path="/roast" element={<Roast />} />
        <Route path="/note" element={<Note />} />
        <Route path="/wish" element={<Wish />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;