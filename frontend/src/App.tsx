import { Routes, Route, Navigate } from 'react-router-dom';
import { SearchPage } from './pages/Search';
import { DictionaryPage } from './pages/Dictionary';
import { ProfilePage } from './pages/Profile';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/dictionary" element={<DictionaryPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<Navigate to="/dictionary" replace />} />
    </Routes>
  );
}
