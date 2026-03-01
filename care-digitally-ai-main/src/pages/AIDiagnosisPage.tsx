import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader, StatusBadge } from '@/components/shared/SharedComponents';
import { mockDiagnosisLogs } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Brain, Sparkles, AlertTriangle, TestTube, Loader2 } from 'lucide-react';

const AIDiagnosisPage = () => {
  const [symptoms, setSymptoms] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof mockDiagnosisLogs[0] | null>(null);

  const handleAnalyze = () => {
    if (!symptoms.trim()) return;
    setIsAnalyzing(true);
    // Simulate AI response
    setTimeout(() => {
      setResult({
        id: `d${Date.now()}`,
        patientId: 'p1',
        symptoms: symptoms.split(',').map(s => s.trim()),
        aiResponse: `Based on the reported symptoms (${symptoms}), the patient shows signs consistent with an upper respiratory infection. Given the age (${age || 'N/A'}) and gender (${gender || 'N/A'}), I recommend the following assessment. Monitor for 48 hours and consider antibiotic therapy if symptoms persist.`,
        riskLevel: 'medium',
        suggestedTests: ['Complete Blood Count (CBC)', 'C-Reactive Protein (CRP)', 'Chest X-Ray'],
        possibleConditions: ['Upper Respiratory Infection', 'Bronchitis', 'Seasonal Allergies'],
        createdAt: new Date().toISOString().split('T')[0],
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <>
      <PageHeader title="AI Smart Diagnosis" description="AI-powered symptom analysis and risk assessment" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground">Symptom Checker</h3>
          </div>
          <div className="space-y-4">
            <div>
              <Label>Symptoms (comma-separated)</Label>
              <Textarea value={symptoms} onChange={e => setSymptoms(e.target.value)} placeholder="e.g., Fever, Cough, Headache, Fatigue" className="mt-1" rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Age</Label>
                <Input value={age} onChange={e => setAge(e.target.value)} type="number" placeholder="34" className="mt-1" />
              </div>
              <div>
                <Label>Gender</Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={handleAnalyze} disabled={isAnalyzing || !symptoms.trim()} className="w-full">
              {isAnalyzing ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...</> : <><Sparkles className="w-4 h-4 mr-2" /> Analyze Symptoms</>}
            </Button>
          </div>
        </div>

        {/* Result */}
        <div className="space-y-4">
          {result ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground">AI Analysis</h3>
                <StatusBadge status={result.riskLevel} />
              </div>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{result.aiResponse}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" /> Possible Conditions
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.possibleConditions.map(c => (
                    <span key={c} className="px-3 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning">{c}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <TestTube className="w-4 h-4 text-primary" /> Suggested Tests
                </h4>
                <div className="space-y-1.5">
                  {result.suggestedTests.map(t => (
                    <div key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />{t}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="bg-card rounded-xl border border-border p-6 shadow-card flex flex-col items-center justify-center min-h-[300px] text-center">
              <Brain className="w-12 h-12 text-muted-foreground/30 mb-3" />
              <p className="text-muted-foreground">Enter symptoms and click analyze to get AI-powered diagnosis suggestions</p>
            </div>
          )}
        </div>
      </div>

      {/* Previous diagnoses */}
      <div className="mt-8">
        <h3 className="font-display font-semibold text-foreground mb-4">Previous AI Diagnoses</h3>
        <div className="space-y-3">
          {mockDiagnosisLogs.map(log => (
            <div key={log.id} className="bg-card rounded-xl border border-border p-4 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <div className="flex gap-2 flex-wrap">
                  {log.symptoms.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded text-xs bg-secondary text-secondary-foreground">{s}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={log.riskLevel} />
                  <span className="text-xs text-muted-foreground">{log.createdAt}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{log.aiResponse}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AIDiagnosisPage;
