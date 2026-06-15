import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './assets/index.css';
import { AuthProvider } from './context/AuthContext.jsx';
// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// React Toastify CSS
import 'react-toastify/dist/ReactToastify.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
