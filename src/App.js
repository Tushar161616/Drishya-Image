import React, { useState } from 'react';
import ImageGallery from './componenets/ImageGallery';
import ImageSearch from './componenets/ImageSearch';
import "./style.css";


function App() {
  const [showimg,setShowimg] = useState([]);

  

  return (
    <div className='gallery'>
      <ImageSearch  setShowimg={setShowimg} />
      <ImageGallery showimg={showimg} />
    </div>
  );
}

export default App;
