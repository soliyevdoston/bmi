import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Lessons from './pages/Lessons.jsx';
import LessonDetail from './pages/LessonDetail.jsx';
import Problems from './pages/Problems.jsx';
import ProblemDetail from './pages/ProblemDetail.jsx';
import Editor from './pages/Editor.jsx';
import Tests from './pages/Tests.jsx';
import TestDetail from './pages/TestDetail.jsx';
import Progress from './pages/Progress.jsx';
import About from './pages/About.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/darslar" element={<Lessons />} />
        <Route path="/darslar/:id" element={<LessonDetail />} />
        <Route path="/muammolar" element={<Problems />} />
        <Route path="/muammolar/:id" element={<ProblemDetail />} />
        <Route path="/muharrir" element={<Editor />} />
        <Route path="/testlar" element={<Tests />} />
        <Route path="/testlar/:id" element={<TestDetail />} />
        <Route path="/statistika" element={<Progress />} />
        <Route path="/metodika" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
