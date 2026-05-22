import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ClientProfileMaya from './pages/ClientProfileMaya';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/client/maya" element={<ClientProfileMaya />} />
    </Routes>
  );
}

export default App;