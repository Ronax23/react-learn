import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './components/linkers/main.css';
import {  Route, Routes,BrowserRouter} from 'react-router-dom';
import "bootstrap/dist/js/bootstrap.bundle.js";
import Welcomepage from './components/normal/Welcomepage';
import Dashboard from './components/normal/Dashboard';
import Login from './components/normal/Login';
import Register from './components/normal/Register';
import Dash_comp from './components/normal/Dash_comp';
import ErrorPg from './components/shared/ErrorPg';
import Product from './components/normal/Product';
import ProductD from './components/normal/ProductD';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Welcomepage />}></Route>
      <Route path="signup" element={<Register />}></Route>
      <Route path='dashboard' element={<Dashboard />}>
      <Route path='products' element={<Product />}></Route>
      <Route path='' element={<Dash_comp />}></Route>
      <Route path='api' element={<Product />}></Route>
      <Route path="api/product/:id" element={<ProductD/>}></Route>
      </Route>
      <Route path='*' element={<ErrorPg/>}></Route>
      <Route path="login" element={<Login />}></Route>
           <Route path="login/register" element={<Register />}></Route>
    </Routes>
    </BrowserRouter>
  </React.StrictMode>
);