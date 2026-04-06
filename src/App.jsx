import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import IncidentDetails from './pages/IncidentDetails';
import NewIncident from './pages/NewIncident';
import CallSupport from './components/CallSupport';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950 text-gray-100">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/incidents/:id" element={<IncidentDetails />} />
            <Route path="/new" element={<NewIncident />} />
          </Routes>
        </main>
        <CallSupport />
      </div>
    </BrowserRouter>
  );
}
