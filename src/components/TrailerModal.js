import React from 'react';
import { FaTimes } from 'react-icons/fa';

const TrailerModal = ({ movie, onClose }) => {
  if (!movie) return null;

  // Ekstrak ID video YouTube dari URL
  const getYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getYouTubeId(movie.trailer);
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : movie.trailer;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>
          <FaTimes />
        </button>
        <div className="trailer-container">
          <iframe 
            src={embedUrl} 
            title={`${movie.title} Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
        <div className="modal-info">
          <h3>{movie.title} - Trailer</h3>
          <p>{movie.review}</p>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;