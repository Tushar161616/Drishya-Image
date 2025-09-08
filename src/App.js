import React, { useState } from 'react';
import ImageGallery from './componenets/ImageGallery';
import ImageSearch from './componenets/ImageSearch';

function App() {
  const [showimg,setShowimg] = useState([]);

  return (
    <div>
      <ImageSearch  setShowimg={setShowimg} />
      <ImageGallery showimg={showimg} />
    </div>
  );
}

export default App;
