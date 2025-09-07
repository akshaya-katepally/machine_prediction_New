import React from 'react';
import './assets/styles.css';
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
        <PredictionForm />
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Machine Failure Prediction. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
