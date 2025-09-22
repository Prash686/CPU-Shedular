import { ProcessForm } from '@/components/ProcessForm';
import { useScheduling } from '@/contexts/SchedulingContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings, Users, Info } from 'lucide-react';

const ProcessManager = () => {
  const { processes, setProcesses } = useScheduling();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Settings className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold text-foreground">Process Manager</h1>
          <p className="text-muted-foreground">Create and manage your process queue for scheduling simulation</p>
        </div>
      </div>

      {/* Info Card */}
      <Card className="bg-gradient-card border-border border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold text-foreground mb-2">Process Parameters</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">Arrival Time:</strong> When the process arrives in the ready queue
                </div>
                <div>
                  <strong className="text-foreground">Burst Time:</strong> CPU time required by the process
                </div>
                <div>
                  <strong className="text-foreground">Priority:</strong> Process priority (lower number = higher priority)
                </div>
                <div>
                  <strong className="text-foreground">Process Name:</strong> Unique identifier for the process
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Process Form */}
      <ProcessForm processes={processes} onProcessesChange={setProcesses} />

      {/* Process Statistics */}
      {processes.length > 0 && (
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Users className="w-5 h-5 text-accent" />
              Process Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <div className="text-2xl font-bold text-primary">{processes.length}</div>
                <div className="text-sm text-muted-foreground">Total Processes</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <div className="text-2xl font-bold text-accent">
                  {(processes.reduce((sum, p) => sum + p.burstTime, 0) / processes.length).toFixed(1)}
                </div>
                <div className="text-sm text-muted-foreground">Avg Burst Time</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <div className="text-2xl font-bold text-foreground">
                  {Math.min(...processes.map(p => p.arrivalTime))}
                </div>
                <div className="text-sm text-muted-foreground">First Arrival</div>
              </div>
              <div className="p-4 bg-secondary rounded-lg border border-border">
                <div className="text-2xl font-bold text-foreground">
                  {Math.max(...processes.map(p => p.arrivalTime))}
                </div>
                <div className="text-sm text-muted-foreground">Last Arrival</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProcessManager;