import React from 'react';

const FeaturesSection = () => {
  const features = [
    {
      title: 'Feature One',
      description: 'Description of feature one.',
    },
    {
      title: 'Feature Two',
      description: 'Description of feature two.',
    },
    {
      title: 'Feature Three',
      description: 'Description of feature three.',
    },
  ];

  return (
    <section className="features-section">
      <h2>Our Features</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;