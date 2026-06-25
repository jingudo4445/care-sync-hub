import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { 
  ShieldCheck, 
  Clock, 
  MapPin, 
  ArrowRight,
  Activity,
  Heart,
  Stethoscope,
  Pill
} from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const { setUserRole } = useApp();

  const features = [
    {
      icon: <Clock className="w-10 h-10 text-cyan-600" />,
      title: "Quick Scheduling",
      description: "Book appointments with top specialists in minutes. View real-time availability across hospitals."
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-emerald-600" />,
      title: "Verified Pharmacies",
      description: "Get drugs from reputable stores. We link your diagnosis directly to available, affordable medication."
    },
    {
      icon: <MapPin className="w-10 h-10 text-blue-600" />,
      title: "Hospital Network",
      description: "Access a wide network of hospitals and clinics, all connected to a single health ecosystem."
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-cyan-50 to-white overflow-hidden text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-6">
            <Activity className="w-4 h-4" />
            <span>Integrated Healthcare Ecosystem</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Seamless Connection Between <span className="text-primary">Doctor</span> & <span className="text-emerald-600">Pharmacy</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            The all-in-one platform to find doctors, schedule appointments, and source prescribed drugs from verified pharmacies near you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/patient" onClick={() => setUserRole('patient')}>
              <Button size="lg" className="h-12 px-8 text-lg gap-2">
                Get Started <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/doctor" onClick={() => setUserRole('doctor')}>
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                For Healthcare Providers
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-slate-500 font-medium">Verified Doctors</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">120+</p>
              <p className="text-sm text-slate-500 font-medium">Linked Hospitals</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">1k+</p>
              <p className="text-sm text-slate-500 font-medium">Pharmacies</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">50k+</p>
              <p className="text-sm text-slate-500 font-medium">Happy Patients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              We bridge the gap between diagnosis and treatment, ensuring you get the care you need without the hassle.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="mb-6 p-3 rounded-xl bg-slate-50 w-fit">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to take control of your health?</h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of users who have simplified their healthcare journey with HealthLink.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/patient" onClick={() => setUserRole('patient')}>
              <Button size="lg" variant="secondary" className="h-12 px-8 font-bold">
                Create Patient Account
              </Button>
            </Link>
            <Link to="/pharmacist" onClick={() => setUserRole('pharmacist')}>
              <Button size="lg" variant="outline" className="h-12 px-8 border-primary-foreground hover:bg-white hover:text-primary">
                Pharmacy Registration
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <Activity className="w-6 h-6" />
            <span>HealthLink</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2024 HealthLink. All rights reserved. Connecting care, one link at a time.
          </p>
          <div className="flex gap-6">
            <Heart className="w-5 h-5 text-slate-400" />
            <Stethoscope className="w-5 h-5 text-slate-400" />
            <Pill className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
