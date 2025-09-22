import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import { Process } from '@/types/scheduling';

interface ProcessFormProps {
  processes: Process[];
  onProcessesChange: (processes: Process[]) => void;
}

export const ProcessForm = ({ processes, onProcessesChange }: ProcessFormProps) => {
  const [newProcess, setNewProcess] = useState({
    name: '',
    arrivalTime: 0,
    burstTime: 1,
    priority: 1,
  });

  const addProcess = () => {
    if (!newProcess.name.trim()) return;

    const process: Process = {
      id: `P${Date.now()}`,
      name: newProcess.name,
      arrivalTime: newProcess.arrivalTime,
      burstTime: newProcess.burstTime,
      priority: newProcess.priority,
      remainingTime: newProcess.burstTime,
    };

    onProcessesChange([...processes, process]);
    setNewProcess({
      name: '',
      arrivalTime: 0,
      burstTime: 1,
      priority: 1,
    });
  };

  const removeProcess = (processId: string) => {
    onProcessesChange(processes.filter(p => p.id !== processId));
  };

  const addSampleProcesses = () => {
    const sampleProcesses: Process[] = [
      { id: 'P1', name: 'P1', arrivalTime: 0, burstTime: 8, priority: 3, remainingTime: 8 },
      { id: 'P2', name: 'P2', arrivalTime: 1, burstTime: 4, priority: 1, remainingTime: 4 },
      { id: 'P3', name: 'P3', arrivalTime: 2, burstTime: 9, priority: 4, remainingTime: 9 },
      { id: 'P4', name: 'P4', arrivalTime: 3, burstTime: 5, priority: 2, remainingTime: 5 },
    ];
    onProcessesChange(sampleProcesses);
  };

  return (
    <Card className="bg-gradient-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Process Management</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="processName" className="text-muted-foreground">Process Name</Label>
            <Input
              id="processName"
              value={newProcess.name}
              onChange={(e) => setNewProcess(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., P1"
              className="bg-input border-border text-foreground"
            />
          </div>
          <div>
            <Label htmlFor="arrivalTime" className="text-muted-foreground">Arrival Time</Label>
            <Input
              id="arrivalTime"
              type="number"
              min="0"
              value={newProcess.arrivalTime}
              onChange={(e) => setNewProcess(prev => ({ ...prev, arrivalTime: parseInt(e.target.value) || 0 }))}
              className="bg-input border-border text-foreground"
            />
          </div>
          <div>
            <Label htmlFor="burstTime" className="text-muted-foreground">Burst Time</Label>
            <Input
              id="burstTime"
              type="number"
              min="1"
              value={newProcess.burstTime}
              onChange={(e) => setNewProcess(prev => ({ ...prev, burstTime: parseInt(e.target.value) || 1 }))}
              className="bg-input border-border text-foreground"
            />
          </div>
          <div>
            <Label htmlFor="priority" className="text-muted-foreground">Priority</Label>
            <Input
              id="priority"
              type="number"
              min="1"
              value={newProcess.priority}
              onChange={(e) => setNewProcess(prev => ({ ...prev, priority: parseInt(e.target.value) || 1 }))}
              className="bg-input border-border text-foreground"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={addProcess} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Add Process
          </Button>
          <Button onClick={addSampleProcesses} variant="outline" className="border-border text-foreground hover:bg-secondary">
            Load Sample Data
          </Button>
        </div>

        {processes.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium text-foreground">Current Processes</h3>
            <div className="space-y-2">
              {processes.map((process, index) => (
                <div key={process.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: `hsl(var(--process-${(index % 5) + 1}))` }}
                    />
                    <span className="font-medium text-foreground">{process.name}</span>
                    <span className="text-sm text-muted-foreground">AT: {process.arrivalTime}</span>
                    <span className="text-sm text-muted-foreground">BT: {process.burstTime}</span>
                    <span className="text-sm text-muted-foreground">Priority: {process.priority}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeProcess(process.id)}
                    className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};