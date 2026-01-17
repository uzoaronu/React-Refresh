import ReactDOM from 'react-dom/client';

import App from './App.jsx'; // root component
import './index.css';

const entryPoint = document.getElementById('root'); //from index.html
ReactDOM.createRoot(entryPoint).render(<App />);
