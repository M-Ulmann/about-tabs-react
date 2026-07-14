import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import { About } from './page/About/About';
import { NothingHere } from './page/NothingHere/Nothing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/about-tabs-react/' element={<About />} />
        <Route path='/nothing' element={<NothingHere />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App