import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Folders from './pages/Folders';
import FolderDetail from './pages/FolderDetail';
import Studies from './pages/Studies';
import StudyDetail from './pages/StudyDetail';
import UserManagement from './pages/UserManagement';
import CreditUsage from './pages/CreditUsage';
export function App() {
  return <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/folders" element={<Folders />} />
          <Route path="/folders/:folderId" element={<FolderDetail />} />
          <Route path="/studies" element={<Studies />} />
          <Route path="/studies/:studyId" element={<StudyDetail />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/credits" element={<CreditUsage />} />
        </Routes>
      </Layout>
    </Router>;
}