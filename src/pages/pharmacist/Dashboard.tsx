import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { drugs as initialDrugs, pharmacies, Prescription } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Pill, 
  Search, 
  Package, 
  RefreshCcw, 
  CheckCircle2, 
  XCircle,
  TrendingUp,
  Truck,
  ClipboardList
} from 'lucide-react';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const PharmacistDashboard = () => {
  const { prescriptions } = useApp();
  const [pharmacyDrugs, setPharmacyDrugs] = useState(initialDrugs.filter(d => d.pharmacyId === 'p1'));
  const [searchTerm, setSearchTerm] = useState('');

  const toggleAvailability = (id: string) => {
    setPharmacyDrugs(prev => prev.map(d => 
      d.id === id ? { ...d, available: !d.available } : d
    ));
    toast.success('Inventory updated');
  };

  const filteredInventory = pharmacyDrugs.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Pharmacy Hub</h1>
          <p className="text-slate-500">Managing <span className="font-bold text-slate-900">MedLife Pharmacy</span> inventory and prescriptions.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-3 rounded-xl border shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
              <Package className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Stock Level</p>
              <p className="text-sm font-bold">94% Optimal</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              Inventory Management
            </h2>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input 
                placeholder="Search inventory..." 
                className="pl-9 h-9 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4">
            {filteredInventory.map(drug => (
              <Card key={drug.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center p-4 gap-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${drug.available ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                      <Pill className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold">{drug.name}</h3>
                        <Badge variant="outline" className="text-[10px] h-4">SKU: {drug.id.toUpperCase()}</Badge>
                      </div>
                      <p className="text-sm text-slate-500">${drug.price.toFixed(2)} per unit</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center space-x-2">
                        <Switch 
                          id={`available-${drug.id}`} 
                          checked={drug.available} 
                          onCheckedChange={() => toggleAvailability(drug.id)}
                        />
                        <Label htmlFor={`available-${drug.id}`} className="text-xs font-medium">
                          {drug.available ? 'In Stock' : 'Out of Stock'}
                        </Label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-slate-50 border-dashed border-2">
            <CardContent className="py-8 text-center">
              <p className="text-slate-400 text-sm mb-4">Need to add new pharmaceutical stock?</p>
              <Button variant="outline" className="gap-2">
                <RefreshCcw className="w-4 h-4" /> Sync with Supplier
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-primary" />
                Incoming Requests
              </CardTitle>
              <CardDescription>Verified prescriptions in your area</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {prescriptions.length === 0 ? (
                <div className="text-center py-6">
                  <Truck className="w-10 h-10 text-slate-200 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 italic">No pending collection requests.</p>
                </div>
              ) : (
                prescriptions.map(p => (
                  <div key={p.id} className="p-4 rounded-xl border bg-slate-50 relative group">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-primary">NEW REQUEST</p>
                      <span className="text-[10px] text-slate-400">{p.date}</span>
                    </div>
                    <p className="text-sm font-bold mb-1">{p.patientName}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {p.drugs.map((d, i) => (
                        <Badge key={i} variant="secondary" className="text-[10px] px-1.5 py-0">
                          {d}
                        </Badge>
                      ))}
                    </div>
                    <Button size="sm" variant="ghost" className="w-full text-xs h-7 hover:bg-white hover:text-emerald-600 border border-transparent hover:border-emerald-100">
                      View Details
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
            <CardFooter className="bg-slate-50 border-t p-4">
              <p className="text-[10px] text-slate-500 text-center w-full">
                Notifications are sent to patients when drugs are flagged as 'In Stock'.
              </p>
            </CardFooter>
          </Card>

          <Card className="bg-emerald-600 text-white overflow-hidden relative">
            <CardHeader>
              <CardTitle className="text-lg">Revenue Report</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1">$4,280.50</div>
              <p className="text-emerald-100 text-xs flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +12% from last week
              </p>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 opacity-20">
              <TrendingUp className="w-24 h-24" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PharmacistDashboard;
