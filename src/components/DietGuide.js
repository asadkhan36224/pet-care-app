import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/DietGuide.css';

const DietGuide = () => {
  const petDiets = [
    {
      id: 1,
      name: 'Dogs',
      image: 'dog_food.jpg',
      description: 'Nutritional needs for dogs of all ages and breeds',
      keyPoints: [
        'High-quality commercial dog food appropriate for age, size, and activity level',
        'Fresh water available at all times',
        'Protein from meat, fish, eggs, and dairy',
        'Vegetables and fruits in moderation',
        'Avoid chocolate, grapes, onions, garlic, and xylitol'
      ]
    },
    {
      id: 2,
      name: 'Cats',
      image: 'cat_food.jpg',
      description: 'Balanced diet for your feline friends',
      keyPoints: [
        'High-protein diet with essential amino acids like taurine',
        'Wet food helps with hydration',
        'Limited carbohydrate intake',
        'Small, frequent meals',
        'Avoid milk (most cats are lactose intolerant)'
      ]
    },
    {
      id: 3,
      name: 'Birds',
      image: 'bird_food.jpg',
      description: 'Varied diet for healthy, happy birds',
      keyPoints: [
        'High-quality pelleted food as base diet',
        'Fresh vegetables and fruits daily',
        'Limited seeds and nuts (high in fat)',
        'Calcium sources like cuttlebone',
        'Clean, fresh water changed daily'
      ]
    },
    {
      id: 4,
      name: 'Small Pets',
      image: 'small_pets_food.jpg',
      description: 'Dietary needs for rabbits, hamsters, and more',
      keyPoints: [
        'Unlimited hay (for rabbits, guinea pigs, etc.)',
        'Fresh vegetables daily',
        'Limited pellets and treats',
        'Fresh water in a bottle or heavy bowl',
        'Species-specific requirements (research your pet)'
      ]
    }
  ];

  return (
    <div className="diet-guide">
      <div className="diet-header">
        <h1>Pet Nutrition Guide</h1>
        <p>Learn about proper nutrition for your pets to keep them healthy and happy</p>
      </div>
      
      <div className="diet-grid">
        {petDiets.map((pet) => (
          <div key={pet.id} className="diet-card">
            <div className="diet-image">
              <img src={`/images/${pet.image}`} alt={`${pet.name} food`} />
            </div>
            <div className="diet-content">
              <h2>{pet.name} Diet</h2>
              <p className="diet-description">{pet.description}</p>
              <h3>Key Points:</h3>
              <ul className="diet-points">
                {pet.keyPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
              <Link to={`/pets/${pet.name.toLowerCase()}`} className="learn-more">
                More about {pet.name} care <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      <div className="diet-tips">
        <h2>General Pet Nutrition Tips</h2>
        <div className="tips-grid">
          <div className="tip">
            <i className="fas fa-water"></i>
            <h3>Hydration is Key</h3>
            <p>Always provide fresh, clean water for your pets. Change it at least once a day.</p>
          </div>
          <div className="tip">
            <i className="fas fa-utensils"></i>
            <h3>Portion Control</h3>
            <p>Follow feeding guidelines and adjust based on your pet's activity level and weight.</p>
          </div>
          <div className="tip">
            <i className="fas fa-clock"></i>
            <h3>Consistent Schedule</h3>
            <p>Feed your pet at the same times each day to maintain a routine.</p>
          </div>
          <div className="tip">
            <i className="fas fa-ban"></i>
            <h3>Avoid Human Food</h3>
            <p>Many human foods are toxic to pets. Stick to pet-safe treats and foods.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietGuide;
