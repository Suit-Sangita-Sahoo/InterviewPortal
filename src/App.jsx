import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./component/Pages/Login";
import Register from "./component/Pages/Register";
import Dashboard from "./component/Pages/Dashboard";
import MockTest from "./component/Pages/MockTest";
import Result from "./component/Pages/Result";
import JavaTest from "./component/Pages/Questions/JavaTest";
import OsTest from "./component/Pages/Questions/OsTest";
import CnTest from "./component/Pages/Questions/CnTest";
import AptitudeTest from "./component/Pages/Questions/Aptitude";
import DbmsTest from "./component/Pages/Questions/DbmsTest";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Page */}
        <Route path="/" element={<Navigate to="/register" />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mocktest" element={<MockTest />} />
        <Route path="/result" element={<Result />} />

        <Route path="/java-test" element={<JavaTest />} />
<Route path="/dbms-test" element={<DbmsTest />} />
<Route path="/os-test" element={<OsTest />} />
<Route path="/cn-test" element={<CnTest />} />
<Route path="/aptitude-test" element={<AptitudeTest />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;