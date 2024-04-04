import { BrowserRouter, Route, Routes } from 'react-router-dom';
import GetPumpedLayout from './components/GetPumpedLayout';
import Home from './pages/Home';
import Schedules from './pages/Schedules'
import Exercises from './pages/Exercises';
import ExerciseEditAdd from './components/edit-add-views/ExerciseEditAdd';
import ExerciseDetail from './pages/ExerciseDetail';
import ScheduleDetail from './pages/ScheduleDetail';
import WorkoutEditAdd from "./components/edit-add-views/WorkoutEditAdd";
import WorkoutDetail from './pages/WorkoutDetail';
import UserInfo from './pages/UserInfo';
import ScheduleEditAdd from './components/edit-add-views/ScheduleEditAdd';

function App() {
  return (
    <BrowserRouter>
      <GetPumpedLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user" element={<UserInfo />} />
          <Route path="/schedules" element={<Schedules />} />
          <Route path="/schedules/create" element={<ScheduleEditAdd add/>} />
          <Route path="/schedules/:id" element={<ScheduleDetail />} />
          <Route path="/schedules/:id/create?" element={<WorkoutEditAdd add/>} />
          <Route path="/schedules/:sId/:wId" element={<WorkoutDetail />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/exercises/:id" element={<ExerciseDetail />} />
          <Route path="/exercises/create" element={<ExerciseEditAdd add/>} />
        </Routes>
      </GetPumpedLayout>
    </BrowserRouter>
  );
}

export default App;

// TODO: instead of using user.schedule.bla provide Schedule::find and use user internally (take user as parameter)
// TODO: move model changes (create, read, update, delete) to models -> return the updated user Entity -> setUser() in each component (or maybe even global with a hook?)
// functions might be serializable with this.foo = () => {bar}

// TODO: refactor useCallback: wenn nur state Änderung F.24, useState immer als Dep (F.28)
// what is a dependency for useCallback? useRef? useState? useUser? only on calls of the function so why useUser?

// TODO: implement form validation on required fields
