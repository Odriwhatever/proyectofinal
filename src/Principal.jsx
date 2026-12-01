import { Routes, Route } from 'react-router-dom';

import Pag0 from './Pag0.jsx';
import Pag1 from './Pag1.jsx';
import Pag2 from './Pag2.jsx';
import Pag3 from './Pag3.jsx';
import Pag4 from './Pag4.jsx';

function Principal() {
    return (
        <div className="">
            <Routes>
                <Route path="/" element={<Pag0 />} />
                <Route path="/pag0" element={<Pag0 />}/>
                <Route path="/pag1" element={<Pag1 />}/>
                <Route path="/pag2" element={<Pag2 />}/>
                <Route path="/pag3" element={<Pag3 />}/>
                <Route path="/pag4" element={<Pag4 />}/>
            </Routes>
        </div>
    );
}export default Principal;