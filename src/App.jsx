import { Route, Routes } from "react-router-dom";
import CVProjects from "./pages/CVProjects";
import CVProjectDetail from "./pages/CVProjectDetail";
import FinalProject from "./pages/FinalProject";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CVProjects />} />
      <Route path="/final-project" element={<FinalProject />} />
      <Route path="/:projectId" element={<CVProjectDetail />} />
    </Routes>
  );
}

export default App;
