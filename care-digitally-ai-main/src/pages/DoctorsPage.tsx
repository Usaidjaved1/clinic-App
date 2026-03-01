import { PageHeader } from '@/components/shared/SharedComponents';
import { mockUsers } from '@/data/mockData';
import { Stethoscope, Mail, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorsPage = () => {
  const doctors = mockUsers.filter(u => u.role === 'doctor');

  return (
    <>
      <PageHeader title="Doctors" description="Manage clinic doctors" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl border border-border p-5 shadow-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                {doc.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-foreground">{doc.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1"><Mail className="w-3 h-3" />{doc.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Stethoscope className="w-3.5 h-3.5" /> General Practitioner
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default DoctorsPage;
