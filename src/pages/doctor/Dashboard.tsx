import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { doctors, hospitals, drugs, pharmacies, Prescription } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Clipboard, 
  Pill, 
  ChevronRight,
  Activity,
  History,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

const DoctorDashboard = () => {
  const { appointments, updateAppointment, addPrescription } = useApp();
  const [isDiagnosisOpen, setIsDiagnosisOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [diagnosis, setDiagnosis] = useState('');
  const [prescriptionDrugs, setPrescriptionDrugs] = useState('');

  const activeAppointments = appointments.filter(app => app.status === 'scheduled');
  const completedAppointments = appointments.filter(app => app.status === 'completed');

  const handleCompleteVisit = () => {
    if (!diagnosis || !prescriptionDrugs) {
      toast.error('Please provide diagnosis and drugs');
      return;
    }

    const drugList = prescriptionDrugs.split(',').map(d => d.trim());
    
    updateAppointment(selectedApp.id, {
      status: 'completed',
      diagnosis,
      prescription: drugList
    });

    const newPrescription: Prescription = {
      id: Math.random().toString(36).substr(2, 9),
      appointmentId: selectedApp.id,
      patientName: selectedApp.patientName,
      drugs: drugList,
      date: new Date().toLocaleDateString()
    };

    addPrescription(newPrescription);
    
    setIsDiagnosisOpen(false);
    setSelectedApp(null);
    setDiagnosis('');
    setPrescriptionDrugs('');
    toast.success('Visit completed and prescription shared with patient.');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Medical Portal</h1>
          <p className="text-slate-500">Welcome back, Dr. Sarah Wilson. You have {activeAppointments.length} patients today.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-xl border shadow-sm">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hospital Status</p>
            <p className="text-sm font-bold text-emerald-600">Operations Normal</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <Activity className="w-6 h-6 text-emerald-600 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" />
            Today's Appointments
            <Badge className="ml-2 bg-primary">{activeAppointments.length}</Badge>
          </h2>

          {activeAppointments.length === 0 ? (
            <Card className="border-dashed py-12 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-slate-400" />
              </div>
              <CardTitle className="text-slate-500 mb-1">No more patients today</CardTitle>
              <CardDescription>All your scheduled visits are completed.</CardDescription>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeAppointments.map(app => (
                <Card key={app.id} className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                          <User className="w-6 h-6 text-slate-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold">{app.patientName}</h3>
                          <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {app.time}</span>
                            <span>•</span>
                            <span>Routine Checkup</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => toast.info('Patient history is currently unavailable in MVP')}>
                          <History className="w-4 h-4 mr-2" /> History
                        </Button>
                        <Button size="sm" onClick={() => {
                          setSelectedApp(app);
                          setIsDiagnosisOpen(true);
                        }}>
                          <Clipboard className="w-4 h-4 mr-2" /> Diagnose
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <h2 className="text-xl font-bold flex items-center gap-2 pt-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Completed Recently
          </h2>
          <div className="grid gap-4 opacity-75">
            {completedAppointments.slice(0, 3).map(app => (
              <Card key={app.id}>
                <CardContent className="p-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <div>
                      <p className="font-medium">{app.patientName}</p>
                      <p className="text-xs text-slate-500">{app.date} • {app.diagnosis?.substring(0, 30)}...</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">Done</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-lg">Facility Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-1">Queue Size</p>
                  <p className="text-3xl font-bold">12 Patients</p>
                </div>
                <Badge className="bg-emerald-500 mb-1">Low Latency</Badge>
              </div>
              <div className="space-y-2">
                <p className="text-slate-400 text-xs uppercase font-bold tracking-widest">Available Techs</p>
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-primary flex items-center justify-center text-[10px] font-bold">
                    +3
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Network Pharmacies</CardTitle>
              <CardDescription>Live availability status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pharmacies.map(p => (
                <div key={p.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-medium">{p.name}</span>
                  </div>
                  <span className="text-slate-500 text-xs">Connected</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={isDiagnosisOpen} onOpenChange={setIsDiagnosisOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Diagnosis & Prescription</DialogTitle>
            <CardDescription>
              Patient: {selectedApp?.patientName} • Date: {selectedApp?.date}
            </CardDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Final Diagnosis</label>
              <Textarea 
                placeholder="Enter patient diagnosis..." 
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Prescribe Medications</label>
              <div className="relative">
                <Pill className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <Input 
                  className="pl-9" 
                  placeholder="e.g. Paracetamol, Amoxicillin (comma separated)" 
                  value={prescriptionDrugs}
                  onChange={(e) => setPrescriptionDrugs(e.target.value)}
                />
              </div>
              <p className="text-[10px] text-slate-500">Patients will see pharmacies stocking these drugs automatically.</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDiagnosisOpen(false)}>Cancel</Button>
            <Button onClick={handleCompleteVisit}>Submit & Notify Patient</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DoctorDashboard;
