import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element=<Login/> />
      <Route path="/Dashboard" element=<Dashboard/> />
    </Routes>
  );
}

export default App;
