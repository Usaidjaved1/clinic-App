import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader, StatusBadge } from '@/components/shared/SharedComponents';
import { mockAppointments, mockPatients } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Calendar, Clock, User } from 'lucide-react';
import { Appointment } from '@/types/clinic';
import { useAuth } from '@/contexts/AuthContext';

const AppointmentsPage = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  const filtered = appointments.filter(a => filter === 'all' || a.status === filter);

  const updateStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const patient = mockPatients.find(p => p.id === fd.get('patientId'));
    const newApt: Appointment = {
      id: `a${Date.now()}`,
      patientId: fd.get('patientId') as string,
      patientName: patient?.name || 'Unknown',
      doctorId: '2',
      doctorName: 'Dr. Sarah Ahmed',
      date: fd.get('date') as string,
      time: fd.get('time') as string,
      status: 'pending',
      reason: fd.get('reason') as string,
    };
    setAppointments(prev => [newApt, ...prev]);
    setIsAddOpen(false);
  };

  const canBook = user?.role === 'receptionist' || user?.role === 'admin';

  return (
    <>
      <PageHeader title="Appointments" description="Manage clinic appointments">
        {canBook && (
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-2" /> Book Appointment</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">Book Appointment</DialogTitle></DialogHeader>
              <form onSubmit={handleAdd} className="space-y-4 mt-2">
                <div>
                  <Label>Patient</Label>
                  <Select name="patientId" required>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select patient" /></SelectTrigger>
                    <SelectContent>
                      {mockPatients.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" name="date" type="date" required className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" name="time" type="time" required className="mt-1" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="reason">Reason</Label>
                  <Input id="reason" name="reason" className="mt-1" placeholder="Reason for visit" />
                </div>
                <Button type="submit" className="w-full">Book Appointment</Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </PageHeader>

      <div className="flex gap-2 mb-6 flex-wrap">
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${filter === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="divide-y divide-border">
          {filtered.map((apt, i) => (
            <motion.div
              key={apt.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {apt.patientName.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{apt.patientName}</p>
                  <p className="text-xs text-muted-foreground">{apt.doctorName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" />{apt.date}
                <Clock className="w-3.5 h-3.5 ml-2" />{apt.time}
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={apt.status} />
                {canBook && apt.status === 'pending' && (
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" onClick={() => updateStatus(apt.id, 'confirmed')} className="text-xs h-7">Confirm</Button>
                    <Button size="sm" variant="outline" onClick={() => updateStatus(apt.id, 'cancelled')} className="text-xs h-7 text-destructive">Cancel</Button>
                  </div>
                )}
                {user?.role === 'doctor' && apt.status === 'confirmed' && (
                  <Button size="sm" variant="outline" onClick={() => updateStatus(apt.id, 'completed')} className="text-xs h-7">Complete</Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AppointmentsPage;
