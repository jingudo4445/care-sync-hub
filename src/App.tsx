import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { 
  Stethoscope, 
  User, 
  Pill, 
  Calendar, 
  LayoutDashboard,
  Search,
  Activity,
  Menu
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from './components/ui/sheet';

// Pages
import PatientDashboard from './pages/patient/Dashboard';
import DoctorDashboard from './pages/doctor/Dashboard';
import PharmacistDashboard from './pages/pharmacist/Dashboard';
import LandingPage from './pages/LandingPage';

const Navigation = () => {
  const { userRole, setUserRole } = useApp();

  return (
    <nav className="border-b bg-card">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Activity className="w-6 h-6" />
          <span>HealthLink</span>
        </Link>
        
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-8">
                <Link to={`/${userRole}`} className="text-lg font-medium hover:text-primary flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5" />
                  Dashboard
                </Link>
                <div className="h-[1px] bg-border w-full" />
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Switch Role</p>
                <div className="grid gap-2">
                  <Button variant={userRole === 'patient' ? 'default' : 'outline'} onClick={() => setUserRole('patient')}>
                    Patient View
                  </Button>
                  <Button variant={userRole === 'doctor' ? 'default' : 'outline'} onClick={() => setUserRole('doctor')}>
                    Doctor View
                  </Button>
                  <Button variant={userRole === 'pharmacist' ? 'default' : 'outline'} onClick={() => setUserRole('pharmacist')}>
                    Pharmacist View
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to={`/${userRole}`} className="text-sm font-medium hover:text-primary flex items-center gap-1">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <div className="h-4 w-[1px] bg-border" />
          <div className="flex items-center gap-2">
            <Button 
              variant={userRole === 'patient' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setUserRole('patient')}
            >
              Patient
            </Button>
            <Button 
              variant={userRole === 'doctor' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setUserRole('doctor')}
            >
              Doctor
            </Button>
            <Button 
              variant={userRole === 'pharmacist' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setUserRole('pharmacist')}
            >
              Pharmacist
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <Navigation />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/patient/*" element={<PatientDashboard />} />
              <Route path="/doctor/*" element={<DoctorDashboard />} />
              <Route path="/pharmacist/*" element={<PharmacistDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
