import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomePage, ProjectsPage, IdeasPage, WorkPage, SideQuestsPage, ContactPage, ProjectDetailPage, ResumePage, LegacyDocumentFrame } from '@/desktop/DesktopUI';
import ArchitectureDetail from '@/pages/ArchitectureDetail';
import FRDDetail from '@/pages/FRDDetail';
import '@/desktop.css';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/ideas" element={<IdeasPage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route path="/side-quests" element={<SideQuestsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/project/:projectId" element={<ProjectDetailPage />} />
      {/* Keep previously shared deep links for legacy technical documentation. */}
      <Route path="/project/:projectId/architecture" element={<LegacyDocumentFrame><ArchitectureDetail /></LegacyDocumentFrame>} />
      <Route path="/project/:projectId/frd" element={<LegacyDocumentFrame><FRDDetail /></LegacyDocumentFrame>} />
      <Route path="/resume" element={<ResumePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  </BrowserRouter>
);
export default App;
