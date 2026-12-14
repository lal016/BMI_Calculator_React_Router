# Ex06 BMI Calculator

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

### App.css
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
  min-height: 100vh;
}

.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.bmi-card {
  background: white;
  width: 100%;
  max-width: 430px;
  padding: 35px;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  text-align: center;
}

h1 {
  color: #333;
  margin-bottom: 10px;
}

.subtitle {
  color: #777;
  margin-bottom: 30px;
}

.input-group {
  text-align: left;
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  font-weight: bold;
  margin-bottom: 8px;
  color: #444;
}

.input-group input {
  width: 100%;
  padding: 13px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
}

.input-group input:focus {
  border-color: #667eea;
  box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 25px;
}

button {
  flex: 1;
  padding: 13px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #4d5fc7;
  transform: translateY(-2px);
}

.reset-btn {
  background: #e74c3c;
}

.reset-btn:hover {
  background: #c0392b;
}

.error {
  color: red;
  margin-top: 18px;
}

.result {
  background: #f0f3ff;
  padding: 20px;
  border-radius: 12px;
  margin-top: 25px;
}

.result h2 {
  color: #444;
  font-size: 20px;
  margin-bottom: 10px;
}

.result h1 {
  color: #667eea;
  font-size: 38px;
}

.result p {
  color: #444;
}

.info {
  background: #f8f8f8;
  padding: 18px;
  margin-top: 25px;
  border-radius: 10px;
  text-align: left;
}

.info h3 {
  text-align: center;
  margin-bottom: 12px;
  color: #333;
}

.info p {
  color: #555;
  margin: 8px 0;
  font-size: 14px;
}

.footer {
  margin-top: 25px;
  font-size: 12px;
  color: #999;
}

/* Responsive design */

@media (max-width: 480px) {
  .bmi-card {
    padding: 25px 20px;
  }

  .bmi-card h1 {
    font-size: 25px;
  }

  .button-group {
    flex-direction: column;
  }
}
```

### App.jsx
```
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
```

### main.jsx
```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## OUTPUT

![alt text](image.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.