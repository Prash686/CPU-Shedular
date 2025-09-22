import { SchedulingResult } from '@/types/scheduling';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface PerformanceMetricsProps {
  result: SchedulingResult;
  algorithmName: string;
}

export const PerformanceMetrics = ({ result, algorithmName }: PerformanceMetricsProps) => {
  return (
    <Card className="bg-gradient-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">{algorithmName} - Performance Metrics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Average Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-secondary rounded-lg border border-border">
            <h3 className="text-sm font-medium text-muted-foreground">Average Waiting Time</h3>
            <p className="text-2xl font-bold text-accent">{result.averageWaitingTime.toFixed(2)}</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg border border-border">
            <h3 className="text-sm font-medium text-muted-foreground">Average Turnaround Time</h3>
            <p className="text-2xl font-bold text-primary">{result.averageTurnaroundTime.toFixed(2)}</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg border border-border">
            <h3 className="text-sm font-medium text-muted-foreground">Average Response Time</h3>
            <p className="text-2xl font-bold text-foreground">{result.averageResponseTime.toFixed(2)}</p>
          </div>
        </div>

        {/* Detailed Process Results */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Process Details</h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-muted-foreground">Process</TableHead>
                  <TableHead className="text-muted-foreground">Arrival Time</TableHead>
                  <TableHead className="text-muted-foreground">Burst Time</TableHead>
                  <TableHead className="text-muted-foreground">Priority</TableHead>
                  <TableHead className="text-muted-foreground">Completion Time</TableHead>
                  <TableHead className="text-muted-foreground">Turnaround Time</TableHead>
                  <TableHead className="text-muted-foreground">Waiting Time</TableHead>
                  <TableHead className="text-muted-foreground">Response Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.processResults.map((processResult, index) => (
                  <TableRow key={processResult.process.id} className="border-border">
                    <TableCell className="font-medium text-foreground">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded border border-border/50"
                          style={{ backgroundColor: `hsl(var(--process-${(index % 5) + 1}))` }}
                        />
                        {processResult.process.name}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{processResult.process.arrivalTime}</TableCell>
                    <TableCell className="text-muted-foreground">{processResult.process.burstTime}</TableCell>
                    <TableCell className="text-muted-foreground">{processResult.process.priority}</TableCell>
                    <TableCell className="text-foreground">{processResult.completionTime}</TableCell>
                    <TableCell className="text-primary">{processResult.turnaroundTime}</TableCell>
                    <TableCell className="text-accent">{processResult.waitingTime}</TableCell>
                    <TableCell className="text-foreground">{processResult.responseTime}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};