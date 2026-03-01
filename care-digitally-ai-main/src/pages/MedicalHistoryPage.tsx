import { motion } from 'framer-motion';
import { PageHeader, StatusBadge } from '@/components/shared/SharedComponents';
import { mockAppointments, mockPrescriptions, mockDiagnosisLogs } from '@/data/mockData';
import { Calendar, FileText, Brain, Clock } from 'lucide-react';

interface TimelineEvent {
  id: string;
  type: 'appointment' | 'prescription' | 'diagnosis';
  title: string;
  description: string;
  date: string;
  status?: string;
  icon: React.ElementType;
}

const MedicalHistoryPage = () => {
  // Combine all events into timeline
  const events: TimelineEvent[] = [
    ...mockAppointments.map(a => ({
      id: a.id,
      type: 'appointment' as const,
      title: `Appointment with ${a.doctorName}`,
      description: a.reason || 'General consultation',
      date: a.date,
      status: a.status,
      icon: Calendar,
    })),
    ...mockPrescriptions.map(rx => ({
      id: rx.id,
      type: 'prescription' as const,
      title: `Prescription by ${rx.doctorName}`,
      description: rx.medicines.map(m => m.name).join(', '),
      date: rx.createdAt,
      icon: FileText,
    })),
    ...mockDiagnosisLogs.map(d => ({
      id: d.id,
      type: 'diagnosis' as const,
      title: 'AI Diagnosis',
      description: d.possibleConditions.join(', '),
      date: d.createdAt,
      status: d.riskLevel,
      icon: Brain,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const typeStyles = {
    appointment: 'bg-primary/10 text-primary',
    prescription: 'bg-accent/10 text-accent',
    diagnosis: 'bg-warning/10 text-warning',
  };

  return (
    <>
      <PageHeader title="Medical History" description="Complete patient health timeline" />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-4">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative pl-14"
            >
              {/* Dot */}
              <div className={`absolute left-[17px] top-5 w-[18px] h-[18px] rounded-full border-2 border-card flex items-center justify-center ${typeStyles[event.type]}`}>
                <div className="w-2 h-2 rounded-full bg-current" />
              </div>

              <div className="bg-card rounded-xl border border-border p-4 shadow-card hover:shadow-elevated transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${typeStyles[event.type]}`}>
                      <event.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {event.status && <StatusBadge status={event.status} />}
                    <span className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                      <Clock className="w-3 h-3" />{event.date}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default MedicalHistoryPage;
