import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { StatCard, PageHeader } from '@/components/shared/SharedComponents';
import { mockAnalytics, mockAppointments, mockPatients } from '@/data/mockData';
import { Users, Calendar, Stethoscope, DollarSign, TrendingUp, Activity, Clock, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { StatusBadge } from '@/components/shared/SharedComponents';

const COLORS = ['hsl(210, 85%, 45%)', 'hsl(170, 60%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 72%, 55%)', 'hsl(280, 60%, 50%)'];

const AdminDashboard = () => (
  <>
    <PageHeader title="Admin Dashboard" description="System overview and analytics" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard title="Total Patients" value={mockAnalytics.totalPatients} change="+12% this month" icon={Users} variant="primary" />
      <StatCard title="Total Doctors" value={mockAnalytics.totalDoctors} icon={Stethoscope} variant="accent" />
      <StatCard title="Appointments" value={mockAnalytics.totalAppointments} change="+8% this month" icon={Calendar} variant="warning" />
      <StatCard title="Revenue (PKR)" value={`₨${(mockAnalytics.monthlyRevenue / 1000).toFixed(0)}K`} change="+15%" icon={DollarSign} variant="primary" />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-xl border border-border p-6 shadow-card">
        <h3 className="font-display font-semibold text-foreground mb-4">Appointments Trend</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={mockAnalytics.appointmentsByMonth}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 18%, 90%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 12%, 50%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 12%, 50%)" />
            <Tooltip />
            <Bar dataKey="count" fill="hsl(210, 85%, 45%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-xl border border-border p-6 shadow-card">
        <h3 className="font-display font-semibold text-foreground mb-4">Common Diagnoses</h3>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={mockAnalytics.commonDiagnoses} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name }) => name}>
              {mockAnalytics.commonDiagnoses.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  </>
);

const DoctorDashboard = () => {
  const todayAppts = mockAppointments.filter(a => a.date === '2026-02-28');
  return (
    <>
      <PageHeader title="Doctor Dashboard" description="Your daily overview" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Today's Appointments" value={todayAppts.length} icon={Calendar} variant="primary" />
        <StatCard title="Pending" value={todayAppts.filter(a => a.status === 'pending').length} icon={Clock} variant="warning" />
        <StatCard title="Completed" value={todayAppts.filter(a => a.status === 'completed').length} icon={Activity} variant="accent" />
        <StatCard title="Prescriptions" value={12} change="+3 this week" icon={FileText} variant="primary" />
      </div>
      <div className="bg-card rounded-xl border border-border shadow-card">
        <div className="p-5 border-b border-border">
          <h3 className="font-display font-semibold text-foreground">Today's Schedule</h3>
        </div>
        <div className="divide-y divide-border">
          {todayAppts.map(apt => (
            <div key={apt.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {apt.patientName.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{apt.patientName}</p>
                  <p className="text-xs text-muted-foreground">{apt.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{apt.time}</span>
                <StatusBadge status={apt.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const ReceptionistDashboard = () => (
  <>
    <PageHeader title="Reception Dashboard" description="Manage daily operations" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <StatCard title="Today's Appointments" value={mockAppointments.filter(a => a.date === '2026-02-28').length} icon={Calendar} variant="primary" />
      <StatCard title="New Patients Today" value={2} icon={Users} variant="accent" />
      <StatCard title="Pending Confirmations" value={mockAppointments.filter(a => a.status === 'pending').length} icon={Clock} variant="warning" />
    </div>
    <div className="bg-card rounded-xl border border-border shadow-card">
      <div className="p-5 border-b border-border">
        <h3 className="font-display font-semibold text-foreground">Upcoming Appointments</h3>
      </div>
      <div className="divide-y divide-border">
        {mockAppointments.slice(0, 5).map(apt => (
          <div key={apt.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-foreground text-sm">{apt.patientName}</p>
              <p className="text-xs text-muted-foreground">{apt.doctorName} • {apt.date} at {apt.time}</p>
            </div>
            <StatusBadge status={apt.status} />
          </div>
        ))}
      </div>
    </div>
  </>
);

const PatientDashboard = () => (
  <>
    <PageHeader title="My Dashboard" description="Your health overview" />
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <StatCard title="Upcoming Appointments" value={2} icon={Calendar} variant="primary" />
      <StatCard title="Prescriptions" value={1} icon={FileText} variant="accent" />
      <StatCard title="Last Visit" value="Feb 25" icon={Activity} variant="default" />
    </div>
    <div className="bg-card rounded-xl border border-border shadow-card p-6">
      <h3 className="font-display font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { label: 'View Appointments', icon: Calendar, desc: 'Check your upcoming visits' },
          { label: 'My Prescriptions', icon: FileText, desc: 'View and download prescriptions' },
          { label: 'Medical History', icon: Activity, desc: 'Complete health timeline' },
          { label: 'Profile Settings', icon: Users, desc: 'Update your information' },
        ].map(item => (
          <div key={item.label} className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-primary/30 hover:shadow-card transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
              <item.icon className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
);

const DashboardPage = () => {
  const { user } = useAuth();
  if (!user) return null;
  
  switch (user.role) {
    case 'admin': return <AdminDashboard />;
    case 'doctor': return <DoctorDashboard />;
    case 'receptionist': return <ReceptionistDashboard />;
    case 'patient': return <PatientDashboard />;
    default: return null;
  }
};

export default DashboardPage;
