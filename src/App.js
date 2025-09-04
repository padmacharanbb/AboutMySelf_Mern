import { Container } from '@mui/material';
import './App.css';
import Header from './components/Header';
import Post from './components/Post';
import Myselfblog from './components/Myselfblog';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />
      <Container>
        <Routes>
          <Route path="/" element={<Post />} />
          <Route path="/myselfblog" element={<Myselfblog />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
