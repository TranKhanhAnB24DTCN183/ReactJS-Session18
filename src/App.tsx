import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Bai1 from './components/PTIT_CNTT03_IT104_Session18_Bai01/PTIT_CNTT03_IT104_Session18_Bai01';
import Bai2 from './components/PTIT_CNTT03_IT104_Session18_Bai02/PTIT_CNTT03_IT104_Session18_Bai02';
import Bai3 from './components/PTIT_CNTT03_IT104_Session18_Bai03/PTIT_CNTT03_IT104_Session18_Bai03';
import Bai4 from './components/PTIT_CNTT03_IT104_Session18_Bai04/PTIT_CNTT03_IT104_Session18_Bai04';
import Bai5 from './components/PTIT_CNTT03_IT104_Session18_Bai05/PTIT_CNTT03_IT104_Session18_Bai05';
import Bai6 from './components/PTIT_CNTT03_IT104_Session18_Bai06/PTIT_CNTT03_IT104_Session18_Bai06';
import Bai7 from './components/PTIT_CNTT03_IT104_Session18_Bai07/PTIT_CNTT03_IT104_Session18_Bai07';
import Bai8 from './components/PTIT_CNTT03_IT104_Session18_Bai08/PTIT_CNTT03_IT104_Session18_Bai08';
import Bai9 from './components/PTIT_CNTT03_IT104_Session18_Bai09/PTIT_CNTT03_IT104_Session18_Bai09';
import Bai10 from './components/PTIT_CNTT03_IT104_Session18_Bai10/PTIT_CNTT03_IT104_Session18_Bai10';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/bai1" element={<Bai1 />} />
        <Route path="/bai2" element={<Bai2 />} />
        <Route path="/bai3" element={<Bai3 />} />
        <Route path="/bai4" element={<Bai4 />} />
        <Route path="/bai5" element={<Bai5 />} />
        <Route path="/bai6" element={<Bai6 />} />
        <Route path="/bai7" element={<Bai7 />} />
        <Route path="/bai8" element={<Bai8 />} />
        <Route path="/bai9" element={<Bai9 />} />
        <Route path="/bai10" element={<Bai10 />} />
      </Routes>
    </BrowserRouter>
  );
}
