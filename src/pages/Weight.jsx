import React, { useState } from "react";
import axios from "axios";

export default function Weight() {
  const [weight, setWeight] = useState("");
  const [message, setMessage] = useState("");

  const submitWeight = async () => {
    if (!weight) return alert("Please enter your weight!");

    try {
      const token = localStorage.getItem("token");

       await axios.post(
        "http://localhost:4000/api/weight",
        { weight },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMessage("Weight saved successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Error saving weight");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Enter Today's Weight
      </h2>

      <input
        type="number"
        step="0.1"
        placeholder="Your weight (kg)"
        className="border p-2 w-full rounded mb-4"
        onChange={(e) => setWeight(e.target.value)}
      />

      <button
        onClick={submitWeight}
        className="bg-blue-600 text-white p-2 w-full rounded hover:bg-blue-700"
      >
        Submit Weight
      </button>

      {message && (
        <p className="text-center mt-4 text-green-600">{message}</p>
      )}
    </div>
  );
}
