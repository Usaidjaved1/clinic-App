import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader, StatusBadge } from '@/components/shared/SharedComponents';
import { mockPatients } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Search, User, Phone, Mail, MapPin, Droplets } from 'lucide-react';
import { Patient } from '@/types/clinic';

const PatientsPage = () => {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.contact.includes(search)
  );

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newPatient: Patient = {
      id: `p${Date.now()}`,
      name: fd.get('name') as string,
      age: Number(fd.get('age')),
      gender: fd.get('gender') as Patient['gender'],
      contact: fd.get('contact') as string,
      email: fd.get('email') as string,
      bloodGroup: fd.get('bloodGroup') as string,
      address: fd.get('address') as string,
      createdBy: '4',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setPatients(prev => [newPatient, ...prev]);
    setIsAddOpen(false);
  };

  return (
    <>
      <PageHeader title="Patients" description={`${patients.length} registered patients`}>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" /> Add Patient</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">Register New Patient</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAdd} className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" name="age" type="number" required className="mt-1" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Gender</Label>
                  <Select name="gender" required>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="bloodGroup">Blood Group</Label>
                  <Input id="bloodGroup" name="bloodGroup" className="mt-1" />
                </div>
              </div>
              <div>
                <Label htmlFor="contact">Contact</Label>
                <Input id="contact" name="contact" required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input id="address" name="address" className="mt-1" />
              </div>
              <Button type="submit" className="w-full">Register Patient</Button>
            </form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search patients by name or contact..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((patient, i) => (
          <motion.div
            key={patient.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => setSelectedPatient(patient)}
            className="bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-elevated hover:border-primary/20 transition-all cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                {patient.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.age}y • {patient.gender}</p>
              </div>
              {patient.bloodGroup && (
                <span className="flex items-center gap-1 text-xs font-medium text-destructive bg-destructive/10 px-2 py-1 rounded-full">
                  <Droplets className="w-3 h-3" />{patient.bloodGroup}
                </span>
              )}
            </div>
            <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" />{patient.contact}</div>
              {patient.email && <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" />{patient.email}</div>}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Patient detail dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedPatient && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">{selectedPatient.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Age:</span> <span className="text-foreground font-medium">{selectedPatient.age}</span></div>
                  <div><span className="text-muted-foreground">Gender:</span> <span className="text-foreground font-medium">{selectedPatient.gender}</span></div>
                  <div><span className="text-muted-foreground">Blood:</span> <span className="text-foreground font-medium">{selectedPatient.bloodGroup || 'N/A'}</span></div>
                  <div><span className="text-muted-foreground">Registered:</span> <span className="text-foreground font-medium">{selectedPatient.createdAt}</span></div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><Phone className="w-4 h-4" />{selectedPatient.contact}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><Mail className="w-4 h-4" />{selectedPatient.email}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="w-4 h-4" />{selectedPatient.address || 'N/A'}</div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PatientsPage;
