import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ShortRedirect from './pages/ShortRedirect';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import ProtectedRoute from './pages/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
        </Route>

        <Route path="/:shortCode" element={<ShortRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;