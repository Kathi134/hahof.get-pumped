import { BrowserRouter, Route, Routes } from 'react-router-dom';
import GetPumpedLayout from './components/GetPumpedLayout';
import Home from './pages/Home';
import Schedules from './pages/Schedules'
import Exercises from './pages/Exercises';

function App() {
  return (
    <BrowserRouter>
      <GetPumpedLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedules" element={<Schedules />} />
          <Route path="/exercises" element={<Exercises />} />
        </Routes>
      </GetPumpedLayout>
    </BrowserRouter>
  );
}

export default App;
