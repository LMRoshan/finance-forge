import './App.css'
import { Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Login from './components/Login'
import Dashboard from './components/Dashboard';
import Converter from './components/Converter';
import Investment from './components/Investment';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/converter" element={<Converter />} />
      <Route path="/investment" element={<Investment />} />
    </Routes>
  );
}

export default App;