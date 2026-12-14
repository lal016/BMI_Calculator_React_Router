
import React, { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight!");
      setBmi(null);
      setCategory("");
      return;
    }

    const heightInMeters = h / 100;
    const bmiValue = w / (heightInMeters * heightInMeters);

    setBmi(bmiValue.toFixed(2));
    setError("");

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal Weight");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetBMI = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
    setError("");
  };

  return (
    <div className="container">
      <div className="bmi-card">

        <h1>BMI Calculator</h1>
        <p className="subtitle">
          Calculate your Body Mass Index
        </p>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button onClick={calculateBMI}>
            Calculate BMI
          </button>

          <button className="reset-btn" onClick={resetBMI}>
            Reset
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {bmi !== null && (
          <div className="result">
            <h2>Your BMI Result</h2>
            <h1>{bmi}</h1>
            <p>Category: <strong>{category}</strong></p>
          </div>
        )}

        <div className="info">
          <h3>BMI Categories</h3>
          <p>Below 18.5 - Underweight</p>
          <p>18.5 - 24.9 - Normal Weight</p>
          <p>25 - 29.9 - Overweight</p>
          <p>30 and above - Obese</p>
        </div>

        <p className="footer">
          BMI Calculator | React Project
        </p>

      </div>
    </div>
  );
}

export default App;
