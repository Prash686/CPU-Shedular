import { GanttBlock } from '@/types/scheduling';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GanttChartProps {
  ganttChart: GanttBlock[];
  title: string;
}

export const GanttChart = ({ ganttChart, title }: GanttChartProps) => {
  if (ganttChart.length === 0) {
    return (
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No processes to display</p>
        </CardContent>
      </Card>
    );
  }

  const maxTime = Math.max(...ganttChart.map(block => block.endTime));
  const timeScale = Math.max(600 / maxTime, 20); // Minimum 20px per time unit

  return (
    <Card className="bg-gradient-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          {/* Gantt Chart */}
          <div className="flex items-center min-h-12 bg-secondary rounded-lg p-2 border border-border overflow-x-auto">
            {ganttChart.map((block, index) => (
              <div
                key={index}
                className="relative flex items-center justify-center text-sm font-medium text-white border border-border/50 rounded"
                style={{
                  backgroundColor: block.color,
                  width: `${(block.endTime - block.startTime) * timeScale}px`,
                  minWidth: '40px',
                  height: '40px',
                }}
              >
                {block.processName}
              </div>
            ))}
          </div>
          
          {/* Time Scale */}
          <div className="flex items-center mt-2 text-sm text-muted-foreground">
            {ganttChart.map((block, index) => (
              <div
                key={index}
                className="relative"
                style={{
                  width: `${(block.endTime - block.startTime) * timeScale}px`,
                  minWidth: '40px',
                }}
              >
                <span className="absolute left-0">{block.startTime}</span>
                {index === ganttChart.length - 1 && (
                  <span className="absolute right-0">{block.endTime}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Process Legend */}
        <div className="flex flex-wrap gap-2">
          {Array.from(new Set(ganttChart.map(block => ({ id: block.processId, name: block.processName, color: block.color }))))
            .map((process, index) => (
              <div key={process.id} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded border border-border/50"
                  style={{ backgroundColor: process.color }}
                />
                <span className="text-sm text-foreground">{process.name}</span>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
};