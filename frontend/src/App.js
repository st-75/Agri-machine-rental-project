import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import Login from './pages/Login';
import AddMachinery from './pages/AddMachinery';
import MachineryList from './pages/MachineryList';
import RentMachinery from './pages/RentMachinery';
import MyRentals from './pages/MyRentals';
import MyMachineries from './pages/MyMachineries';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-machinery" element={<AddMachinery />} />
        <Route path="/machinery-list" element={<MachineryList />} />
        <Route path="/my-rentals" element={<MyRentals />} />
        <Route path="/my-machineries" element={<MyMachineries />} />
        <Route path="/rent/:id" element={<RentMachinery />} />
      </Routes>
    </Router>
  );
}

export default App;
