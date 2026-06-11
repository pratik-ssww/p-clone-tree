import React from 'react';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';

// Import Assets
import calatheaImg from '../assets/calathea_plant_1781178817207.png';
import deskPlantImg from '../assets/desk_plant_1781178832468.png';
import cactusImg from '../assets/cactus_plant_1781178844727.png';
import showPlantImg from '../assets/show_plant_1781178857836.png';

const Shop = () => {
  const allProducts = [
    {
      id: 1,
      image: calatheaImg,
      title: 'Calathea Ornata',
      description: 'Elegant striped leaves, perfect for medium light',
      price: '309',
    },
    {
      id: 2,
      image: deskPlantImg,
      title: 'Pilea Peperomioides',
      description: 'The Chinese Money Plant, great for small desks',
      price: '359',
    },
    {
      id: 3,
      image: showPlantImg,
      title: 'Monstera Deliciosa',
      description: 'A classic statement plant for any spacious room',
      price: '759',
    },
    {
      id: 4,
      image: cactusImg,
      title: 'San Pedro Cactus',
      description: 'Tall and architectural, requires bright direct sunlight',
      price: '259',
    },
    {
      id: 5,
      image: calatheaImg,
      title: 'Calathea Makoyana',
      description: 'Peacock plant with intricate leaf patterns',
      price: '399',
    },
    {
      id: 6,
      image: deskPlantImg,
      title: 'Mini Jade Plant',
      description: 'A cute succulent that brings good luck',
      price: '299',
    },
    {
      id: 7,
      image: showPlantImg,
      title: 'Ficus Lyrata',
      description: 'Fiddle Leaf Fig, a bold addition to your decor',
      price: '899',
    },
    {
      id: 8,
      image: cactusImg,
      title: 'Golden Barrel Cactus',
      description: 'A spherical desert beauty that needs minimal water',
      price: '349',
    },
  ];

  return (
    <div className="shop-page container" style={{ paddingTop: '120px', paddingBottom: '4rem', minHeight: '80vh' }}>
      <SectionHeading title="All Plants" />
      <div className="product-grid" style={{ marginTop: '2rem' }}>
        {allProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
