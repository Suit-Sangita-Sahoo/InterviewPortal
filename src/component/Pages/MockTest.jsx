import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const MockTest = () => {
  const [selected, setSelected] = useState("");

  const question = {
    text: "What is JVM?",
    options: [
      "Java Virtual Machine",
      "Java Variable Method",
      "Java Verification Module",
      "None",
    ],
  };

  const navigate = useNavigate();

const submitTest = () => {
  navigate("/result");
};

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h2 className="text-xl font-bold mb-4">
          Question 1
        </h2>

        <p className="mb-6">{question.text}</p>

        {question.options.map((option) => (
          <label
            key={option}
            className="block border p-3 rounded-lg mb-3 cursor-pointer"
          >
            <input
              type="radio"
              name="answer"
              value={option}
              onChange={(e) =>
                setSelected(e.target.value)
              }
            />

            <span className="ml-2">{option}</span>
          </label>
        ))}

        <button
        onClick={() => navigate("/result")}
         className="bg-green-600 text-white px-6 py-2 rounded-lg">
          Next
        </button>

      </div>
    </div>
  );
};

export default MockTest;