import React from 'react';
import { Star } from 'lucide-react';
import './ReviewCard.css';

const ReviewCard = ({ avatar, name, text }) => {
  return (
    <div className="review-card glass-card">
      <div className="review-header">
        <img src={avatar} alt={name} className="review-avatar" />
        <div className="review-user-info">
          <h4 className="review-name">{name}</h4>
          <div className="review-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={14} fill="var(--star-color)" color="var(--star-color)" />
            ))}
          </div>
        </div>
      </div>
      <p className="review-text text-muted">{text}</p>
    </div>
  );
};

export default ReviewCard;
