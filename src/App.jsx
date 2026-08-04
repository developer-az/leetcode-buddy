import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import Shell from './components/Shell';
import Dashboard from './pages/Dashboard';
import SkillPath from './pages/SkillPath';
import SkillDetail from './pages/SkillDetail';
import MethodDetail from './pages/MethodDetail';
import PracticeWorkspace from './pages/PracticeWorkspace';
import NotesLibrary from './pages/NotesLibrary';

function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Dashboard />} />
            <Route path="path" element={<SkillPath />} />
            <Route path="skill/:skillId" element={<SkillDetail />} />
            <Route path="method/:methodId" element={<MethodDetail />} />
            <Route path="practice/:problemId" element={<PracticeWorkspace />} />
            <Route path="notes" element={<NotesLibrary />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}

export default App;
