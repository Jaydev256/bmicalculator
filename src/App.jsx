import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  const calbmi = (e) => {
    e.preventDefault();

    if (weight === "" || height === "") {
      alert("Please enter values");
      return;
    }

    const bmiValue = (weight / (height * height)) * 703;
    setBmi(bmiValue.toFixed(1));

    if (bmiValue < 18.5) {
      setMessage("You are underweight");
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setMessage("You are healthy");
    } else {
      setMessage("You are overweight");
    }
  };

  const reload = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-xl font-bold text-center mb-4">BMI Calculator</h2>

        <form onSubmit={calbmi} className="space-y-4">
          <div>
            <label className="block mb-1">Weight (lbs)</label>
            <input
              type="number"
              className="w-full border p-2 rounded"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1">Height (inches)</label>
            <input
              type="number"
              className="w-full border p-2 rounded"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={reload}
              className="w-full border border-blue-500 text-blue-500 p-2 rounded hover:bg-blue-100"
            >
              Reload
            </button>
          </div>

          {bmi && (
            <div className="text-center mt-4">
              <h3 className="font-semibold">Your BMI: {bmi}</h3>
              <p>{message}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
