
import React, { useState, useCallback } from 'react';
import VideoPreloader from './components/VideoPreloader.jsx';
import MainDashboard from './components/MainDashboard';

import clHackathonVideo from './assets/preloader.mp4'; 

function App() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {loading && (
        <VideoPreloader 
          videoSrc={clHackathonVideo} 
          onVideoEnd={handlePreloaderComplete}
        />
      )}
      <div className={`min-h-screen ${loading ? 'opacity-0' : 'opacity-100 transition-opacity duration-500 ease-in'}`}>
        <MainDashboard />
      </div>
    </>
  );
}

export default App;