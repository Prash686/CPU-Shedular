import { useScheduling } from '@/contexts/SchedulingContext';
import { GanttChart } from '@/components/GanttChart';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, Trash2, Download, Eye } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Results = () => {
  const { results, clearResults } = useScheduling();
  const [selectedResult, setSelectedResult] = useState<number | null>(null);

  const exportResults = () => {
    const dataStr = JSON.stringify(results, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'cpu-scheduling-results.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Results</h1>
            <p className="text-muted-foreground">View and analyze your simulation results</p>
          </div>
        </div>
        {results.length > 0 && (
          <div className="flex gap-2">
            <Button onClick={exportResults} variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button onClick={clearResults} variant="outline" className="flex items-center gap-2 text-destructive">
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <Card className="bg-gradient-card border-border">
          <CardContent className="py-16">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Results Yet</h3>
              <p className="text-muted-foreground mb-6">
                Run some simulations to see results here
              </p>
              <Button asChild>
                <Link to="/simulation">Run Simulation</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Results List */}
          <Card className="bg-gradient-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Simulation History ({results.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {results.map((result, index) => (
                  <div 
                    key={index} 
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${
                      selectedResult === index 
                        ? 'bg-primary/10 border-primary' 
                        : 'bg-secondary border-border hover:bg-secondary/80'
                    }`}
                    onClick={() => setSelectedResult(selectedResult === index ? null : index)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4 text-primary" />
                          <span className="font-medium text-foreground">{result.algorithmName}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(result.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <div className="text-accent font-medium">{result.averageWaitingTime.toFixed(1)}</div>
                          <div className="text-muted-foreground">Wait Time</div>
                        </div>
                        <div className="text-center">
                          <div className="text-primary font-medium">{result.averageTurnaroundTime.toFixed(1)}</div>
                          <div className="text-muted-foreground">Turnaround</div>
                        </div>
                        <div className="text-center">
                          <div className="text-foreground font-medium">{result.averageResponseTime.toFixed(1)}</div>
                          <div className="text-muted-foreground">Response</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Detailed View */}
          {selectedResult !== null && (
            <div className="space-y-6 animate-scale-in">
              <h2 className="text-2xl font-bold text-foreground">
                {results[selectedResult].algorithmName} - Detailed Analysis
              </h2>
              
              <GanttChart 
                ganttChart={results[selectedResult].ganttChart} 
                title={`${results[selectedResult].algorithmName} - Gantt Chart`}
              />
              
              <PerformanceMetrics 
                result={results[selectedResult]} 
                algorithmName={results[selectedResult].algorithmName}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Results;