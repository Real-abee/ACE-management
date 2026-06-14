import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Curriculum } from './pages/Curriculum';
import { Contact } from './pages/Contact';
import { Dashboard } from './pages/Dashboard';
import { Students } from './pages/Students';
import { PaceTracking } from './pages/PaceTracking';
import { Attendance } from './pages/Attendance';
import { Fees } from './pages/Fees';
import { Reports } from './pages/Reports';
import { Communication } from './pages/Communication';

// Layout for public pages (Navbar + Footer)
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main className="min-h-screen">{children}</main>
    <Footer />
  </>
);

// Layout for dashboard pages (Sidebar + Header)
const DashboardLayout = ({ children }) => (
  <div className="flex">
    <Sidebar />
    <div className="flex-1 md:ml-64">
      <Header />
      <main className="p-6">{children}</main>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/curriculum" element={<PublicLayout><Curriculum /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        
        {/* Dashboard routes */}
        <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
        <Route path="/students" element={<DashboardLayout><Students /></DashboardLayout>} />
        <Route path="/pace-tracking" element={<DashboardLayout><PaceTracking /></DashboardLayout>} />
        <Route path="/attendance" element={<DashboardLayout><Attendance /></DashboardLayout>} />
        <Route path="/fees" element={<DashboardLayout><Fees /></DashboardLayout>} />
        <Route path="/reports" element={<DashboardLayout><Reports /></DashboardLayout>} />
         <Route path="/communication" element={<DashboardLayout><Communication /></DashboardLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;