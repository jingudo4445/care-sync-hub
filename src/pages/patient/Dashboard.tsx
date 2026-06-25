import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { doctors, hospitals, pharmacies, drugs, Appointment } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Search, 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Pill, 
  User, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  Stethoscope,
  ChevronRight,
  Activity,
  TrendingUp,
  Hospital
} from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const PatientDashboard = () => {
  const { appointments, addAppointment, prescriptions } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [drugSearch, setDrugSearch] = useState('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
  const [bookingTime, setBookingTime] = useState('');

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDrugs = drugs.filter(d => 
    d.name.toLowerCase().includes(drugSearch.toLowerCase())
  );

  const handleBook = () => {
    if (!selectedDoctor || !bookingTime) {
      toast.error('Please select a doctor and time');
      return;
    }

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientName: 'John Doe', // Mock current user
      doctorId: selectedDoctor.id,
      date: new Date().toLocaleDateString(),
      time: bookingTime,
      status: 'scheduled'
    };

    addAppointment(newAppointment);
    setIsBookingOpen(false);
    setSelectedDoctor(null);
    setBookingTime('');
    toast.success('Appointment scheduled successfully!');
  };

  const getDoctorName = (id: string) => doctors.find(d => d.id === id)?.name || 'Unknown Doctor';
  const getHospitalName = (id: string) => hospitals.find(h => h.id === id)?.name || 'Unknown Hospital';
  const getPharmacyName = (id: string) => pharmacies.find(p => p.id === id)?.name || 'Unknown Pharmacy';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Patient Dashboard</h1>
          <p className="text-slate-500">Welcome back, John Doe. How can we help you today?</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-3 py-1 bg-cyan-50 text-cyan-700 border-cyan-100 gap-1">
            <Activity className="w-3 h-3" />
            Healthy
          </Badge>
          <Badge variant="outline" className="px-3 py-1 bg-emerald-50 text-emerald-700 border-emerald-100 gap-1">
            <CheckCircle2 className="w-3 h-3" />
            Verified
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="appointments" className="space-y-6">
        <TabsList className="bg-slate-100 p-1">
          <TabsTrigger value="appointments" className="gap-2">
            <CalendarIcon className="w-4 h-4" /> My Appointments
          </TabsTrigger>
          <TabsTrigger value="find-doctor" className="gap-2">
            <Stethoscope className="w-4 h-4" /> Find Doctors
          </TabsTrigger>
          <TabsTrigger value="pharmacy" className="gap-2">
            <Pill className="w-4 h-4" /> Drugs & Pharmacies
          </TabsTrigger>
        </TabsList>

        <TabsContent value="appointments" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                Upcoming Visits
                <Badge className="ml-2">{appointments.length}</Badge>
              </h2>
              {appointments.length === 0 ? (
                <Card className="border-dashed py-12 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <CalendarIcon className="w-6 h-6 text-slate-400" />
                  </div>
                  <CardTitle className="text-slate-500 mb-2">No upcoming appointments</CardTitle>
                  <CardDescription className="mb-6">Start by finding a doctor that fits your needs.</CardDescription>
                  <Button variant="outline" onClick={() => document.querySelector('[value="find-doctor"]')?.dispatchEvent(new MouseEvent('click', {bubbles: true}))}>
                    Book Now
                  </Button>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {appointments.map(app => (
                    <Card key={app.id} className="overflow-hidden">
                      <div className="flex flex-col sm:flex-row">
                        <div className="p-6 flex-1">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <CardTitle className="text-lg mb-1">{getDoctorName(app.doctorId)}</CardTitle>
                              <CardDescription className="flex items-center gap-1">
                                <Hospital className="w-3 h-3" />
                                {getHospitalName(doctors.find(d => d.id === app.doctorId)?.hospitalId || '')}
                              </CardDescription>
                            </div>
                            <Badge variant={app.status === 'scheduled' ? 'default' : 'secondary'}>
                              {app.status}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
                            <div className="flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-primary" />
                              {app.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-primary" />
                              {app.time}
                            </div>
                          </div>
                        </div>
                        {app.status === 'completed' && (
                          <div className="bg-slate-50 border-l p-6 sm:w-64 flex flex-col justify-center">
                            <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              Diagnosis
                            </h4>
                            <p className="text-sm text-slate-600 mb-4">{app.diagnosis || 'General checkup results.'}</p>
                            <Button size="sm" variant="outline" className="w-fit" onClick={() => document.querySelector('[value="pharmacy"]')?.dispatchEvent(new MouseEvent('click', {bubbles: true}))}>
                              View Meds
                            </Button>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Prescriptions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {prescriptions.length === 0 ? (
                    <p className="text-sm text-slate-500 italic">No prescriptions found yet.</p>
                  ) : (
                    prescriptions.map(p => (
                      <div key={p.id} className="flex items-center gap-3 p-3 rounded-lg border bg-slate-50">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                          <Pill className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{p.drugs.join(', ')}</p>
                          <p className="text-xs text-slate-500">{p.date}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" /> Health Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold mb-2">92%</div>
                  <p className="text-sm text-primary-foreground/80">Excellent! You've kept all your appointments this month.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="find-doctor" className="space-y-6">
          <div className="relative max-w-2xl mx-auto mb-10">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input 
              placeholder="Search by specialty, name, or hospital..." 
              className="pl-10 h-12 text-lg shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map(doctor => (
              <Card key={doctor.id} className="hover:shadow-md transition-shadow group">
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <User className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{doctor.name}</CardTitle>
                      <Badge variant="secondary" className="mt-1">{doctor.specialty}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-primary" />
                    {getHospitalName(doctor.hospitalId)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-primary" />
                    Available Today: {doctor.availability.join(', ')}
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Dialog open={isBookingOpen && selectedDoctor?.id === doctor.id} onOpenChange={(open) => {
                    setIsBookingOpen(open);
                    if (open) setSelectedDoctor(doctor);
                  }}>
                    <DialogTrigger asChild>
                      <Button className="w-full gap-2" onClick={() => setSelectedDoctor(doctor)}>
                        <CalendarIcon className="w-4 h-4" /> Book Appointment
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Schedule Appointment</DialogTitle>
                        <CardDescription>
                          Booking with {doctor.name} at {getHospitalName(doctor.hospitalId)}
                        </CardDescription>
                      </DialogHeader>
                      <div className="py-6 space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Select Time Slot</label>
                          <Select onValueChange={setBookingTime}>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a time" />
                            </SelectTrigger>
                            <SelectContent>
                              {doctor.availability.map(time => (
                                <SelectItem key={time} value={time}>{time}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg border text-sm text-slate-600">
                          <p className="flex items-center gap-2 mb-1">
                            <CalendarIcon className="w-4 h-4 text-primary" />
                            Date: {new Date().toLocaleDateString()}
                          </p>
                          <p className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary" />
                            Provider: {doctor.name}
                          </p>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsBookingOpen(false)}>Cancel</Button>
                        <Button onClick={handleBook}>Confirm Booking</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pharmacy" className="space-y-6">
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <Pill className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-emerald-900">Drug Finder</h2>
                <p className="text-emerald-700">Find the best prices at reputable pharmacies near you.</p>
              </div>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 w-5 h-5" />
              <Input 
                placeholder="Search for drugs..." 
                className="pl-10 bg-white border-emerald-200"
                value={drugSearch}
                onChange={(e) => setDrugSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-6">
            {drugSearch ? (
              <div className="grid gap-4">
                {filteredDrugs.length > 0 ? (
                  filteredDrugs.map(drug => (
                    <Card key={drug.id} className="overflow-hidden border-l-4 border-l-emerald-500">
                      <CardContent className="p-0">
                        <div className="flex flex-col sm:flex-row items-center p-6 gap-6 text-center sm:text-left">
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                              <h3 className="text-xl font-bold">{drug.name}</h3>
                              <Badge variant={drug.available ? "secondary" : "destructive"}>
                                {drug.available ? "In Stock" : "Out of Stock"}
                              </Badge>
                            </div>
                            <p className="text-slate-600 text-sm mb-1">Available at {getPharmacyName(drug.pharmacyId)}</p>
                            <p className="text-slate-500 text-xs flex items-center justify-center sm:justify-start gap-1">
                              <MapPin className="w-3 h-3" />
                              {pharmacies.find(p => p.id === drug.pharmacyId)?.address}
                            </p>
                          </div>
                          <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l sm:pl-6 pt-4 sm:pt-0 w-full sm:w-auto">
                            <p className="text-2xl font-bold text-slate-900 mb-1">${drug.price.toFixed(2)}</p>
                            <Button size="sm" variant="outline" className="text-emerald-600 border-emerald-200 hover:bg-emerald-50" disabled={!drug.available}>
                              Get Direction
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12 text-slate-500">No drugs found matching "{drugSearch}"</div>
                )}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {pharmacies.map(pharmacy => (
                  <Card key={pharmacy.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{pharmacy.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {pharmacy.address}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <CheckCircle2 key={i} className={`w-3 h-3 ${i < Math.floor(pharmacy.rating) ? 'fill-current' : 'text-slate-200'}`} />
                          ))}
                        </div>
                        <span className="text-sm font-medium">{pharmacy.rating}</span>
                      </div>
                      <p className="text-xs text-slate-500 bg-slate-100 p-2 rounded">Reputable partner with adequate supply chains.</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="ghost" className="w-full text-xs" onClick={() => setDrugSearch('Paracetamol')}>
                        View Catalog
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PatientDashboard;
