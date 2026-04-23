import React from 'react';
import './ReviewsCollage.css';

function ReviewsCollage() {
  return (
    <div className="reviews-section">
      <h2>Over 350+ Customer reviews form our client</h2>
      <div className="collage">
        <div className="col-small">
          <div className="circle circle-sm">
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop" alt="Review 1" />
          </div>
          <div className="circle circle-sm">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop" alt="Review 2" />
          </div>
        </div>
        
        <div className="circle circle-lg">
           <img src="https://images.unsplash.com/photo-1520155695574-d4b977bc224e?w=800&auto=format&fit=crop" alt="Review Center 1" />
        </div>
        <div className="circle circle-lg">
           <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop" alt="Review Center 2" />
        </div>
        
        <div className="col-small">
          <div className="circle circle-sm">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop" alt="Review 3" />
          </div>
          <div className="circle circle-sm">
            <img src="https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300&auto=format&fit=crop" alt="Review 4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewsCollage;
