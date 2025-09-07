import React from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import PredictionForm from './components/PredictionForm';
import SpinningSphere from './components/SpinningSphere';

const App = () => {
  return (
    <div className="app-container">
      <SpinningSphere />
      <header className="app-header">
        <h1>Machine Failure Prediction</h1>
        <p>Predict the likelihood of machine failure based on input parameters.</p>
      </header>
      <main className="app-main">
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <PredictionForm />
      </main>
      <footer className="app-footer">
        <Footer />
      </footer>
    </div>
  );
};

export default App;