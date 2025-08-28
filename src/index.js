import React from 'react';
import ReactDOM from 'react-dom/client'; // Note the change here
import App from './components/App';
import './styles.css';

const root = ReactDOM.createRoot(document.getElementById('root')); // Create a root
root.render(<App />); // Render the App component
