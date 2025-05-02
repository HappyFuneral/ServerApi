import React, { useEffect, useState } from 'react';
import './App.css';
import {BrowserRouter, Route, Router, Routes} from "react-router-dom";
import ProtectedLayout from "./layouts/ProtectedLayout";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./utils/Navbar";

const API_BASE = 'http://api.oldmestermc.hu/api/compose';
const API2_BASE = 'http://api.oldmestermc.hu/api/docker';

function App() {
  return (
      <BrowserRouter>
        <Navbar/>
        <Routes>
          {/* Nyilvános oldalak */}
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>

          {/* Védett oldalak */}
          <Route
              path="/"
              element={
                <ProtectedLayout>
                  <Home/>
                </ProtectedLayout>
              }
          />
          {/* További védett oldalak ide jöhetnek */}
        </Routes>
      </BrowserRouter>);
}

export default App;
