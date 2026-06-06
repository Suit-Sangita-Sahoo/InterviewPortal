import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const subjects = [
    { id: 1, name: "Java" },
    { id: 2, name: "DBMS" },
    { id: 3, name: "Operating System" },
    { id: 4, name: "Computer Network" },
    { id: 5, name: "Aptitude" },
  ];

  const handleTest = async (subjectId, subjectName) => {
    localStorage.setItem("subjectId", subjectId);
    try {
      await axios.post(
        "http://localhost:8080/api/subject/save",
        {
          subjectId,
          subjectName,
        }
      );

      console.log("Subject Saved");
    } catch (error) {
      console.log(error);
    }

    switch (subjectName) {
      case "Java":
        navigate("/java-test");
        break;

      case "DBMS":
        navigate("/dbms-test");
        break;

      case "Operating System":
        navigate("/os-test");
        break;

      case "Computer Network":
        navigate("/cn-test");
        break;

      case "Aptitude":
        navigate("/aptitude-test");
        break;

      default:
        navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-700 text-white p-5 shadow-lg">
        <h1 className="text-3xl font-bold">
          Interview Preparation Portal
        </h1>
      </div>

      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">
          Select Subject
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">
                {subject.name}
              </h3>

              <button
                onClick={() =>
                  handleTest(subject.id, subject.name)
                }
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Start {subject.name} Test
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;