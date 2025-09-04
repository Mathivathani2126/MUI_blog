
import { Container } from '@mui/material';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Post from './components/Post';
import Computing from './components/Computing';
import Reviews from './components/Reviews';
import Techblog from './components/Techblog';
import Technology from './components/Technology';

function App() {
  return (
    <Router>
      <Container>
        <Header />
        <Routes>
          <Route path="/" element={<Post />} />
          <Route path="/computing" element={<Computing />} />
          <Route path="/" element={<Post />} />
          <Route path="/Reviews" element={<Reviews/>} />
          <Route path="/" element={<Post />} />
          <Route path="/Techblog" element={<Techblog/>} />
          <Route path="/" element={<Post />} />
          <Route path="/Technology" element={<Technology/>} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
