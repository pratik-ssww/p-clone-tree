import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import ReviewCard from '../components/ReviewCard';
import { ShoppingBag } from 'lucide-react';

// Import Assets
import heroImage from '../assets/hero_plant_1781178805843.png';
import calatheaImg from '../assets/calathea_plant_1781178817207.png';
import deskPlantImg from '../assets/desk_plant_1781178832468.png';
import cactusImg from '../assets/cactus_plant_1781178844727.png';
import showPlantImg from '../assets/show_plant_1781178857836.png';
import avatar1 from '../assets/avatar_1_1781178870181.png';
import avatar2 from '../assets/avatar_2_1781178880982.png';
import avatar3 from '../assets/avatar_3_1781178891767.png';

import './Home.css';

const Home = () => {
  const products = [
    {
      id: 1,
      image: calatheaImg,
      title: 'Calathea plant',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: '309',
    },
    {
      id: 2,
      image: deskPlantImg,
      title: 'Desk plant',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: '359',
    },
    {
      id: 3,
      image: showPlantImg, // Using show plant here to match 3 cols
      title: 'Calathea ai plant',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: '399',
    },
    {
      id: 4,
      image: cactusImg,
      title: 'Cal 874 plant',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: '259',
    },
    {
      id: 5,
      image: showPlantImg,
      title: 'Show plant',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: '759',
    },
    {
      id: 6,
      image: calatheaImg, // Reusing
      title: 'Calat 02 plant',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
      price: '659',
    },
  ];

  const reviews = [
    {
      id: 1,
      avatar: avatar1,
      name: 'Main Josi',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    },
    {
      id: 2,
      avatar: avatar2,
      name: 'Alina Thakur',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    },
    {
      id: 3,
      avatar: avatar3,
      name: 'Max Makvana',
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1>For Small Desk AI Plant</h1>
            <p className="text-muted">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>
            <div className="hero-price">Rs. 599/-</div>
            <div className="hero-actions">
              <button className="btn-primary">Buy Now</button>
              <button className="btn-icon">
                <ShoppingBag size={18} />
              </button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img src={heroImage} alt="Large Green Plant" className="hero-image" />
          </div>
        </div>
      </section>

      {/* Top Selling Section */}
      <section className="top-selling-section">
        <div className="container">
          <SectionHeading title="Our Top Selling" />
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Review Section */}
      <section className="customer-review-section">
        <div className="container">
          <SectionHeading title="Customer Review" />
          <div className="review-grid">
            {reviews.map((review) => (
              <ReviewCard key={review.id} {...review} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
