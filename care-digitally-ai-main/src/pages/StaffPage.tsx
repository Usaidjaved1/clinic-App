import { PageHeader } from '@/components/shared/SharedComponents';
import { mockUsers } from '@/data/mockData';
import { ClipboardList, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const StaffPage = () => {
  const staff = mockUsers.filter(u => u.role === 'receptionist');

  return (
    <>
      <PageHeader title="Staff" description="Manage clinic staff" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl border border-border p-5 shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center text-accent-foreground font-bold text-lg">
                {s.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-foreground">{s.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1"><Mail className="w-3 h-3" />{s.email}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><ClipboardList className="w-3 h-3" /> Receptionist</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default StaffPage;
