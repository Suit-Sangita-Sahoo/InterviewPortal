import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../Services/app";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("/user/register", user);

console.log(response.data);

localStorage.setItem(
  "userId",
  response.data.id
);

alert("Registration Successful");
navigate("/login");

  } catch (error) {
    console.error(error);
    alert("Registration Failed");
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-green-400 to-blue-500">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">

        <h2 className="text-3xl font-bold text-center mb-6">
          Register
        </h2>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Name"
            value={user.name}
            className="w-full p-3 border rounded-lg mb-4"
            onChange={(e) =>
              setUser({ ...user, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={user.email}
            className="w-full p-3 border rounded-lg mb-4"
            onChange={(e) =>
              setUser({ ...user, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={user.password}
            className="w-full p-3 border rounded-lg mb-4"
            onChange={(e) =>
              setUser({ ...user, password: e.target.value })
            }
            required
          />

          {/* Role Field */}
          <select
            value={user.role}
            className="w-full p-3 border rounded-lg mb-4"
            onChange={(e) =>
              setUser({ ...user, role: e.target.value })
            }
            required
          >
            <option value="">Select Role</option>
            <option value="STUDENT">Student</option>
            <option value="ADMIN">Admin</option>
          </select>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Register
          </button>

          <button
  type="button"
  onClick={() => navigate("/login")}
  className="w-full mt-3 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
>
  Already Registered? Login
</button>

        </form>

      </div>
    </div>
  );
};

export default Register;