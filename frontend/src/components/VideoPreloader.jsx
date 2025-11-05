
import React, { useRef, useEffect, useState, useCallback } from 'react';

/**
 *
 * @param {object} props
 * @param {string} props.videoSrc 
 * @param {function} props.onVideoEnd 
 */
const VideoPreloader = ({ videoSrc, onVideoEnd }) => {
  const videoRef = useRef(null);
  const [exiting, setExiting] = useState(false);
  const TRANSITION_DURATION_MS = 1000; 

  const handleVideoFinished = useCallback(() => {
    
    setExiting(true);

    setTimeout(() => {
      
      onVideoEnd();
    }, TRANSITION_DURATION_MS);
  }, [onVideoEnd]);


  useEffect(() => {
    const videoElement = videoRef.current;
    
    if (videoElement) {
      
      videoElement.addEventListener('ended', handleVideoFinished);
      
     
      videoElement.play().catch(error => {
        console.warn("Video auto-play failed (Browser restriction).", error);
        
      });

      return () => {
        videoElement.removeEventListener('ended', handleVideoFinished);
      };
    }
  }, [handleVideoFinished]);

  const baseClasses = "fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden transition-all duration-1000 ease-out";
  
  const transitionClasses = exiting 
    ? "opacity-0 scale-125" 
    : "opacity-100 scale-100"; 

  return (
    <div className={`${baseClasses} ${transitionClasses}`}>
      <video
        ref={videoRef}
        src={videoSrc}
        className="w-9/12 h-9/10 object-cover" 
        muted
        playsInline 
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPreloader;