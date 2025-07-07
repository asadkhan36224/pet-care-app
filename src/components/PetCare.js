import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/PetCare.css';

const petsData = [
  {
    id: 1,
    name: 'Dogs',
    image: 'Dogi.jpg',
    description: 'Comprehensive care guides for your canine companions',
    link: '/pets/dogs'
  },
  {
    id: 2,
    name: 'Cats',
    image: 'cati.jpg',
    description: 'Essential care tips for your feline friends',
    link: '/pets/cats'
  },
  {
    id: 3,
    name: 'Birds',
    image: 'bardi.jpg',
    description: 'Everything you need to know about bird care',
    link: '/pets/birds'
  },
  {
    id: 4,
    name: 'Small Pets',
    image: 'small-pet.jpg',
    description: 'Care guides for rabbits, hamsters, and more',
    link: '/pets/small-pets'
  }
];

const PetCare = () => {
  const [selectedPet, setSelectedPet] = useState(null);

  const handlePetSelect = (pet) => {
    setSelectedPet(pet);
  };

  return (
    <div className="pet-care">
      <div className="pet-care-header">
        <h1>Pet Care Guides</h1>
        <p>Select a pet to learn more about their care requirements</p>
      </div>
      
      <div className="pet-grid">
        {petsData.map((pet) => (
          <div 
            key={pet.id} 
            className={`pet-card ${selectedPet?.id === pet.id ? 'selected' : ''}`}
            onClick={() => handlePetSelect(pet)}
          >
            <div className="pet-image">
              <img src={`/images/${pet.image}`} alt={pet.name} />
            </div>
            <div className="pet-info">
              <h3>{pet.name}</h3>
              <p>{pet.description}</p>
              <Link to={pet.link} className="learn-more">
                Learn More <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {selectedPet && (
        <div className="pet-detail">
          <h2>{selectedPet.name} Care Guide</h2>
          <div className="care-sections">
            <div className="care-section">
              <h3>Diet</h3>
              <p>Proper nutrition is essential for your {selectedPet.name.toLowerCase()}'s health. 
              {selectedPet.name === 'Dogs' && ' Feed them high-quality dog food appropriate for their age, size, and activity level.'}
              {selectedPet.name === 'Cats' && ' Provide a balanced diet of wet and dry food formulated for cats.'}
              {selectedPet.name === 'Birds' && ' Offer a varied diet including seeds, pellets, fruits, and vegetables.'}
              {selectedPet.name === 'Small Pets' && ' Provide a diet specific to the type of small pet, including hay, fresh vegetables, and specialized pellets.'}
              </p>
            </div>
            <div className="care-section">
              <h3>Health</h3>
              <p>Regular veterinary check-ups are important. Watch for signs of illness such as changes in appetite, behavior, or energy levels.</p>
            </div>
            <div className="care-section">
              <h3>Exercise</h3>
              <p>Ensure your {selectedPet.name.toLowerCase()} gets plenty of physical and mental stimulation through play and exercise.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetCare;
