import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/clinic';
import { Heart, Stethoscope, Shield, User, UserCog, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const roleConfig: { role: UserRole; label: string; icon: React.ElementType; desc: string }[] = [
  { role: 'admin', label: 'Admin', icon: Shield, desc: 'System management & analytics' },
  { role: 'doctor', label: 'Doctor', icon: Stethoscope, desc: 'Patient care & AI diagnosis' },
  { role: 'receptionist', label: 'Receptionist', icon: ClipboardList, desc: 'Appointments & registration' },
  { role: 'patient', label: 'Patient', icon: User, desc: 'View records & prescriptions' },
];

const LoginPage = () => {
  const { login, loginAs } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'login' | 'quick'>('quick');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(email, password)) {
      setError('Invalid credentials. Try quick login instead.');
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-primary-foreground/20"
              style={{
                width: `${200 + i * 120}px`,
                height: `${200 + i * 120}px`,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-display font-bold text-primary-foreground">MediSync</h1>
          </div>
          <p className="text-xl text-primary-foreground/80 max-w-md leading-relaxed">
            AI-Powered Clinic Management System. Digitize your practice, enhance patient care.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 text-left max-w-sm mx-auto">
            {['Smart Diagnosis', 'Digital Prescriptions', 'Real-time Analytics', 'Patient Portal'].map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-2 text-primary-foreground/90 text-sm"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60" />
                {f}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="flex items-center gap-2 mb-2 lg:hidden">
            <Heart className="w-7 h-7 text-primary" />
            <span className="text-2xl font-display font-bold text-foreground">MediSync</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Welcome back</h2>
          <p className="text-muted-foreground mb-8">Sign in to access your dashboard</p>

          {/* Toggle */}
          <div className="flex gap-2 mb-6 p-1 bg-muted rounded-lg">
            <button
              onClick={() => setMode('quick')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'quick' ? 'bg-card shadow-card text-foreground' : 'text-muted-foreground'}`}
            >
              Quick Login
            </button>
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'login' ? 'bg-card shadow-card text-foreground' : 'text-muted-foreground'}`}
            >
              Email Login
            </button>
          </div>

          {mode === 'quick' ? (
            <div className="grid grid-cols-2 gap-3">
              {roleConfig.map(({ role, label, icon: Icon, desc }, i) => (
                <motion.button
                  key={role}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => loginAs(role)}
                  className="group flex flex-col items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-elevated transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-5 h-5 text-secondary-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@medisync.com" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="mt-1" />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full">Sign In</Button>
            </form>
          )}

          <p className="text-xs text-muted-foreground text-center mt-8">
            Demo mode — use Quick Login to explore each role
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
