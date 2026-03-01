import { PageHeader, StatCard } from '@/components/shared/SharedComponents';
import { mockAnalytics } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Users, Calendar, Stethoscope, DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const COLORS = ['hsl(210, 85%, 45%)', 'hsl(170, 60%, 45%)', 'hsl(38, 92%, 50%)', 'hsl(0, 72%, 55%)', 'hsl(280, 60%, 50%)'];

const AnalyticsPage = () => {
  const { user } = useAuth();

  return (
    <>
      <PageHeader title="Analytics" description="Clinic performance insights" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Patients" value={mockAnalytics.totalPatients} change="+12%" icon={Users} variant="primary" />
        <StatCard title="Doctors" value={mockAnalytics.totalDoctors} icon={Stethoscope} variant="accent" />
        <StatCard title="Appointments" value={mockAnalytics.totalAppointments} change="+8%" icon={Calendar} variant="warning" />
        <StatCard title="Revenue (PKR)" value={`₨${(mockAnalytics.monthlyRevenue / 1000).toFixed(0)}K`} change="+15%" icon={DollarSign} variant="primary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Appointment Trends</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={mockAnalytics.appointmentsByMonth}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(210, 85%, 45%)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(210, 85%, 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 18%, 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 12%, 50%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 12%, 50%)" />
              <Tooltip />
              <Area type="monotone" dataKey="count" stroke="hsl(210, 85%, 45%)" fillOpacity={1} fill="url(#colorCount)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Common Diagnoses</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockAnalytics.commonDiagnoses} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 18%, 90%)" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(215, 12%, 50%)" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} stroke="hsl(215, 12%, 50%)" />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(170, 60%, 45%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Patients by Gender</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={mockAnalytics.patientsByGender} dataKey="count" nameKey="gender" cx="50%" cy="50%" outerRadius={75} label>
                {mockAnalytics.patientsByGender.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="font-display font-semibold text-foreground mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Avg. Wait Time', value: '12 min', trend: '-3 min' },
              { label: 'Patient Satisfaction', value: '94%', trend: '+2%' },
              { label: 'Prescription Rate', value: '78%', trend: '+5%' },
              { label: 'Follow-up Rate', value: '65%', trend: '+8%' },
            ].map(stat => (
              <div key={stat.label} className="bg-muted/50 rounded-lg p-4">
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-display font-bold text-foreground mt-1">{stat.value}</p>
                <p className="text-xs text-success mt-0.5 font-medium">{stat.trend}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyticsPage;
