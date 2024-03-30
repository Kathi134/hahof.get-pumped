import { BrowserRouter, Route, Routes } from 'react-router-dom';
import GetPumpedLayout from './components/GetPumpedLayout';
import Home from './pages/Home';
import Schedules from './pages/Schedules'
import Exercises from './pages/Exercises';
import CreateExercise from './pages/CreateExercise';
import CreateSchedule from './pages/CreateSchedule';

function App() {
  return (
    <BrowserRouter>
      <GetPumpedLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedules" element={<Schedules />} />
          <Route path="/schedules/create" element={<CreateSchedule />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/exercises/create" element={<CreateExercise />} />
        </Routes>
      </GetPumpedLayout>
    </BrowserRouter>
  );
}

export default App;
