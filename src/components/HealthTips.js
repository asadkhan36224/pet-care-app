import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/HealthTips.css';

const HealthTips = () => {
  const [activeTab, setActiveTab] = useState('preventive');

  const healthData = {
    preventive: [
      {
        id: 1,
        title: 'Regular Veterinary Check-ups',
        description: 'Schedule annual wellness exams to catch potential health issues early and keep vaccinations up to date.',
        icon: 'stethoscope'
      },
      {
        id: 2,
        title: 'Parasite Prevention',
        description: 'Use veterinarian-recommended flea, tick, and heartworm prevention year-round.',
        icon: 'bug'
      },
      {
        id: 3,
        title: 'Dental Care',
        description: 'Brush your pet\'s teeth regularly and schedule professional cleanings as recommended.',
        icon: 'tooth'
      },
      {
        id: 4,
        title: 'Proper Nutrition',
        description: 'Feed a balanced diet appropriate for your pet\'s age, size, and health status.',
        icon: 'utensils'
      }
    ],
    emergency: [
      {
        id: 1,
        title: 'Poisoning',
        description: 'If you suspect poisoning, contact your vet or pet poison helpline immediately. Keep the product container if possible.',
        icon: 'flask'
      },
      {
        id: 2,
        title: 'Choking',
        description: 'If your pet is choking, check their mouth for obstructions and perform pet CPR if trained to do so.',
        icon: 'first-aid'
      },
      {
        id: 3,
        title: 'Heat Stroke',
        description: 'Move to a cool area, apply cool (not cold) water, and seek veterinary care immediately.',
        icon: 'temperature-high'
      },
      {
        id: 4,
        title: 'Injury',
        description: 'Stabilize your pet and transport carefully to prevent further injury. Cover wounds with clean cloth.',
        icon: 'band-aid'
      }
    ],
    common: {
      dogs: [
        'Ear infections',
        'Dental disease',
        'Obesity',
        'Arthritis',
        'Skin allergies'
      ],
      cats: [
        'Urinary tract disease',
        'Kidney disease',
        'Dental disease',
        'Obesity',
        'Hyperthyroidism'
      ]
    }
  };

  return (
    <div className="health-tips">
      <div className="health-header">
        <h1>Pet Health & Wellness</h1>
        <p>Essential information to keep your pets healthy and happy</p>
      </div>

      <div className="health-tabs">
        <button 
          className={`tab-button ${activeTab === 'preventive' ? 'active' : ''}`}
          onClick={() => setActiveTab('preventive')}
        >
          <i className="fas fa-shield-alt"></i> Preventive Care
        </button>
        <button 
          className={`tab-button ${activeTab === 'emergency' ? 'active' : ''}`}
          onClick={() => setActiveTab('emergency')}
        >
          <i className="fas fa-ambulance"></i> Emergency Care
        </button>
        <button 
          className={`tab-button ${activeTab === 'common' ? 'active' : ''}`}
          onClick={() => setActiveTab('common')}
        >
          <i className="fas fa-clipboard-list"></i> Common Conditions
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'preventive' && (
          <div className="preventive-care">
            <h2>Preventive Health Care</h2>
            <p className="section-description">Regular preventive care can help your pet live a longer, healthier life. Here are key aspects of preventive care:</p>
            
            <div className="preventive-grid">
              {healthData.preventive.map((item) => (
                <div key={item.id} className="preventive-card">
                  <div className="preventive-icon">
                    <i className={`fas fa-${item.icon}`}></i>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="vaccination-reminder">
              <h3><i className="fas fa-syringe"></i> Vaccination Schedule</h3>
              <p>Keep track of your pet's vaccination schedule. Core vaccines for dogs include rabies, distemper, parvovirus, and adenovirus. For cats, core vaccines are rabies, panleukopenia, calicivirus, and rhinotracheitis.</p>
            </div>
          </div>
        )}

        {activeTab === 'emergency' && (
          <div className="emergency-care">
            <h2>Emergency Situations</h2>
            <p className="section-description">In case of an emergency, stay calm and contact your veterinarian or emergency clinic immediately. Here are some common emergencies and first steps:</p>
            
            <div className="emergency-grid">
              {healthData.emergency.map((item) => (
                <div key={item.id} className="emergency-card">
                  <div className="emergency-icon">
                    <i className={`fas fa-${item.icon}`}></i>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="emergency-contacts">
              <h3><i className="fas fa-phone-alt"></i> Emergency Contacts</h3>
              <p>Save these important numbers in your phone:</p>
              <ul>
                <li>Your regular veterinarian: _________________</li>
                <li>Nearest 24-hour emergency clinic: _________________</li>
                <li>Animal Poison Control: (888) 426-4435</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'common' && (
          <div className="common-conditions">
            <h2>Common Pet Health Conditions</h2>
            <p className="section-description">Be aware of these common health issues in pets. Early detection and treatment are crucial.</p>
            
            <div className="conditions-container">
              <div className="conditions-section">
                <h3><i className="fas fa-dog"></i> Common in Dogs</h3>
                <ul className="conditions-list">
                  {healthData.common.dogs.map((condition, index) => (
                    <li key={`dog-${index}`}>
                      <i className="fas fa-paw"></i> {condition}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="conditions-section">
                <h3><i className="fas fa-cat"></i> Common in Cats</h3>
                <ul className="conditions-list">
                  {healthData.common.cats.map((condition, index) => (
                    <li key={`cat-${index}`}>
                      <i className="fas fa-paw"></i> {condition}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="when-to-see-vet">
              <h3><i className="fas fa-notes-medical"></i> When to See a Vet</h3>
              <p>Contact your veterinarian if your pet shows any of these signs:</p>
              <ul className="warning-signs">
                <li>Loss of appetite or excessive thirst</li>
                <li>Difficulty breathing</li>
                <li>Lethargy or depression</li>
                <li>Vomiting or diarrhea lasting more than 24 hours</li>
                <li>Difficulty urinating or defecating</li>
                <li>Sudden weight loss or gain</li>
                <li>Lumps, bumps, or skin irritation</li>
                <li>Changes in behavior or mobility</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="health-resources">
        <h2>Additional Resources</h2>
        <div className="resources-grid">
          <div className="resource-card">
            <i className="fas fa-book"></i>
            <h3>Pet First Aid Guide</h3>
            <p>Learn essential first aid techniques for common pet emergencies.</p>
            <Link to="/resources/first-aid" className="resource-link">Learn More</Link>
          </div>
          
          <div className="resource-card">
            <i className="fas fa-paw"></i>
            <h3>Find a Veterinarian</h3>
            <p>Locate a trusted veterinarian in your area.</p>
            <Link to="/find-vet" className="resource-link">Search Now</Link>
          </div>
          
          <div className="resource-card">
            <i className="fas fa-calendar-alt"></i>
            <h3>Wellness Calendar</h3>
            <p>Keep track of your pet's health schedule and appointments.</p>
            <Link to="/wellness-calendar" className="resource-link">View Calendar</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthTips;
