import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appointment, Prescription, doctors, hospitals, pharmacies, drugs } from '../data/mockData';

interface AppContextType {
  appointments: Appointment[];
  prescriptions: Prescription[];
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  addPrescription: (prescription: Prescription) => void;
  userRole: 'patient' | 'doctor' | 'pharmacist';
  setUserRole: (role: 'patient' | 'doctor' | 'pharmacist') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('hc_appointments');
    return saved ? JSON.parse(saved) : [];
  });

  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() => {
    const saved = localStorage.getItem('hc_prescriptions');
    return saved ? JSON.parse(saved) : [];
  });

  const [userRole, setUserRole] = useState<'patient' | 'doctor' | 'pharmacist'>(() => {
    const saved = localStorage.getItem('hc_userRole');
    return (saved as any) || 'patient';
  });

  useEffect(() => {
    localStorage.setItem('hc_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('hc_prescriptions', JSON.stringify(prescriptions));
  }, [prescriptions]);

  useEffect(() => {
    localStorage.setItem('hc_userRole', userRole);
  }, [userRole]);

  const addAppointment = (appointment: Appointment) => {
    setAppointments((prev) => [...prev, appointment]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updates } : app))
    );
  };

  const addPrescription = (prescription: Prescription) => {
    setPrescriptions((prev) => [...prev, prescription]);
  };

  return (
    <AppContext.Provider
      value={{
        appointments,
        prescriptions,
        addAppointment,
        updateAppointment,
        addPrescription,
        userRole,
        setUserRole,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
