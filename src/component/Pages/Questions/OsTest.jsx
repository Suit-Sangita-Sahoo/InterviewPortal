import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const OsTest = () => {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/question/subject/Operating System"
      );

      setQuestions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  };

  const handleSubmit = () => {
    let score = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    navigate("/result", {
      state: {
        score,
        total: questions.length,
      },
    });
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold text-center mb-6">
        Operating System Test
      </h1>

      {questions.length === 0 ? (
        <h2 className="text-center text-red-500">
          No Questions Found
        </h2>
      ) : (
        questions.map((q, index) => (
          <div
            key={q.id}
            className="bg-white p-5 rounded-xl shadow mb-4"
          >
            <h2 className="font-semibold mb-3">
              {index + 1}. {q.questionText}
            </h2>

            <div>
              <input
                type="radio"
                name={`q${q.id}`}
                value={q.option1}
                onChange={(e) =>
                  handleAnswerChange(q.id, e.target.value)
                }
              />
              <label className="ml-2">{q.option1}</label>
            </div>

            <div>
              <input
                type="radio"
                name={`q${q.id}`}
                value={q.option2}
                onChange={(e) =>
                  handleAnswerChange(q.id, e.target.value)
                }
              />
              <label className="ml-2">{q.option2}</label>
            </div>

            <div>
              <input
                type="radio"
                name={`q${q.id}`}
                value={q.option3}
                onChange={(e) =>
                  handleAnswerChange(q.id, e.target.value)
                }
              />
              <label className="ml-2">{q.option3}</label>
            </div>

            <div>
              <input
                type="radio"
                name={`q${q.id}`}
                value={q.option4}
                onChange={(e) =>
                  handleAnswerChange(q.id, e.target.value)
                }
              />
              <label className="ml-2">{q.option4}</label>
            </div>
          </div>
        ))
      )}

      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-6 py-3 rounded"
      >
        Submit Test
      </button>
    </div>
  );
};

export default OsTest;