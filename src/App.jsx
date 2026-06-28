import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateResume from "./pages/CreateResume";
import UploadResume from "./pages/UploadResume.jsx";
import AnalyzeResume from "./pages/AnalyzeResume";
import CoverLetter from "./pages/CoverLetter";
import InterviewQuestions from "./pages/InterviewQuestions";
import InterviewResult from "./pages/InterviewResult";
import Result from "./pages/Result";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />}/>

        <Route path="/create-resume" element={<CreateResume />}/>

        <Route path="/upload-resume" element={<UploadResume />}/>

        <Route
  path="/analyze-resume"
  element={<AnalyzeResume />}
/>

<Route
  path="/cover-letter"
  element={<CoverLetter />}
/>

<Route
  path="/interview-questions"
  element={<InterviewQuestions />}
/>

<Route
  path="/interview-result"
  element={<InterviewResult />}
/>

<Route
  path="/result"
  element={<Result />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;