import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import './index.css';
import Esqueleto from './Esqueleto.jsx';

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Esqueleto />
    </BrowserRouter>
);