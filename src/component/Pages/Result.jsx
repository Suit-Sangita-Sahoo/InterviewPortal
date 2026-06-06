import React, { useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const score = location.state?.score || 0;
  const total = location.state?.total || 0;

  useEffect(() => {
    saveResult();
  }, []);

  const saveResult = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const subjectId = localStorage.getItem("subjectId");

      console.log("User ID:", userId);
      console.log("Subject ID:", subjectId);

      await axios.post(
        "http://localhost:8080/api/result/save",
        {
          userId: Number(userId),
          subjectId: Number(subjectId),
          score: score,
          examDate: new Date().toISOString().split("T")[0],
        }
      );

      console.log("Result Saved Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">

        <h1 className="text-4xl font-bold text-green-600">
          Test Completed
        </h1>

        <h2 className="text-2xl mt-4">
          Your Score
        </h2>

        <p className="text-6xl font-bold text-blue-600 mt-4">
          {score} / {total}
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6"
        >
          Back To Dashboard
        </button>

      </div>
    </div>
  );
};

export default Result;