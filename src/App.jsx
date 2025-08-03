import React, { useState, useEffect } from 'react';
import { fetchCatImages } from './services/CatService';
import CatGallery from './components/CatGallery';
import CatModal from './components/CatModal';
import './App.css';

function App() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCat, setSelectedCat] = useState(null);

  const loadCats = async () => {
    setLoading(true);
    try {
      const data = await fetchCatImages();
      setCats(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCats();
  }, []);

  return (
    <div className="app">
      <h1>Mini Cat Gallery 🐱</h1>
      <button onClick={loadCats} className="refresh-button">Refresh cats</button>

      {loading ? (
        <div className="loader">Loading cats...</div>
      ) : (
        <CatGallery cats={cats} onImageClick={setSelectedCat} />
      )}

      <CatModal cat={selectedCat} onClose={() => setSelectedCat(null)} />
    </div>
  );
}

export default App;
