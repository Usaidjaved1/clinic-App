import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/shared/SharedComponents';
import { mockPrescriptions } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FileText, Download, Eye, Pill, Clock } from 'lucide-react';
import { Prescription } from '@/types/clinic';
import { useAuth } from '@/contexts/AuthContext';

const PrescriptionsPage = () => {
  const { user } = useAuth();
  const [selected, setSelected] = useState<Prescription | null>(null);

  const prescriptions = user?.role === 'patient'
    ? mockPrescriptions.filter(p => p.patientId === 'p1')
    : mockPrescriptions;

  return (
    <>
      <PageHeader title="Prescriptions" description="Digital prescription management" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prescriptions.map((rx, i) => (
          <motion.div
            key={rx.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-elevated transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{rx.patientName}</p>
                  <p className="text-xs text-muted-foreground">{rx.doctorName}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />{rx.createdAt}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {rx.medicines.map((med, j) => (
                <div key={j} className="flex items-center gap-2 text-sm">
                  <Pill className="w-3.5 h-3.5 text-accent" />
                  <span className="text-foreground font-medium">{med.name}</span>
                  <span className="text-muted-foreground">— {med.dosage}, {med.frequency}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setSelected(rx)} className="text-xs">
                <Eye className="w-3.5 h-3.5 mr-1" /> View
              </Button>
              <Button size="sm" variant="outline" className="text-xs">
                <Download className="w-3.5 h-3.5 mr-1" /> PDF
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">Prescription Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-muted-foreground">Patient:</span> <span className="font-medium text-foreground">{selected.patientName}</span></div>
                  <div><span className="text-muted-foreground">Doctor:</span> <span className="font-medium text-foreground">{selected.doctorName}</span></div>
                  <div><span className="text-muted-foreground">Date:</span> <span className="font-medium text-foreground">{selected.createdAt}</span></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-2">Medicines</h4>
                  <div className="space-y-3">
                    {selected.medicines.map((med, i) => (
                      <div key={i} className="bg-muted rounded-lg p-3">
                        <p className="font-medium text-foreground text-sm">{med.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {med.dosage} • {med.frequency} • {med.duration}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">Instructions</h4>
                  <p className="text-sm text-muted-foreground">{selected.instructions}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PrescriptionsPage;
