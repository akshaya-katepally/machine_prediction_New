import React, { useState } from "react";
import axios from "axios";
import '../assets/styles.css'; // Corrected path

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    "Type": "",
    "Air temperature [K]": "",
    "Process temperature [K]": "",
    "Rotational speed [rpm]": "",
    "Torque [Nm]": "",
    "Tool wear [min]": "",
    "TWF": "",
    "HDF": "",
    "PWF": "",
    "OSF": "",
    "RNF": ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "Type" ? value : value === "" ? "" : parseFloat(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const missingFields = Object.entries(formData).filter(
      ([, value]) => value === ""
    );
    if (missingFields.length > 0) {
      alert(`Please fill in all fields: ${missingFields.map(([k]) => k).join(", ")}`);
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/predict", formData);
      setResult(response.data);
    } catch (error) {
      console.error("Prediction error", error);
      alert("Prediction failed. Please try again.");
    }
  };

  return (
    <>
      <div className="prediction-form-container">
        <h2>Machine Failure Prediction</h2>
        <form onSubmit={handleSubmit} className="prediction-form">
          {Object.keys(formData).map((key) => {
            if (key === "Type") {
              return (
                <div key={key} className="form-group">
                  <label>Type:</label>
                  <select
                    name="Type"
                    value={formData["Type"]}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Type --</option>
                    <option value="L">L</option>
                    <option value="M">M</option>
                    <option value="H">H</option>
                  </select>
                </div>
              );
            } else {
              return (
                <div key={key} className="form-group">
                  <label>{key}:</label>
                  <input
                    type="number"
                    name={key}
                    value={formData[key]}
                    onChange={handleChange}
                    placeholder={`Enter ${key}`}
                    required
                  />
                </div>
              );
            }
          })}

          <button type="submit" className="submit-button">Predict</button>
        </form>

        {result && (
          <div className="result-container">
            <h3>Prediction: {result.failure === 1 ? "Failure" : "No Failure"}</h3>
            <p>Probability: {(result.probability * 100).toFixed(2)}%</p>
          </div>
        )}
      </div>
    </>
  );
};

export default PredictionForm;