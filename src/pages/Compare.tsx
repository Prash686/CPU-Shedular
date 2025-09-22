import { useState } from 'react';
import { useScheduling } from '@/contexts/SchedulingContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GitCompare, TrendingUp, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fcfsScheduling, sjfScheduling, roundRobinScheduling, priorityScheduling, srtfScheduling } from '@/lib/schedulingAlgorithms';
import { SchedulingResult, SchedulingAlgorithm } from '@/types/scheduling';

const Compare = () => {
  const { processes, timeQuantum } = useScheduling();
  const [selectedAlgorithms, setSelectedAlgorithms] = useState<SchedulingAlgorithm[]>([]);
  const [comparisonResults, setComparisonResults] = useState<{
    algorithm: SchedulingAlgorithm;
    name: string;
    result: SchedulingResult;
  }[]>([]);

  const algorithms = [
    { value: 'FCFS' as SchedulingAlgorithm, name: 'First Come First Serve' },
    { value: 'SJF' as SchedulingAlgorithm, name: 'Shortest Job First' },
    { value: 'RR' as SchedulingAlgorithm, name: `Round Robin (Q=${timeQuantum})` },
    { value: 'Priority' as SchedulingAlgorithm, name: 'Priority Scheduling' },
    { value: 'SRTF' as SchedulingAlgorithm, name: 'Shortest Remaining Time First' },
  ];

  const executeComparison = () => {
    if (processes.length === 0 || selectedAlgorithms.length === 0) return;

    const results = selectedAlgorithms.map(algorithm => {
      let result: SchedulingResult;
      let name: string;

      switch (algorithm) {
        case 'FCFS':
          result = fcfsScheduling(processes);
          name = 'First Come First Serve';
          break;
        case 'SJF':
          result = sjfScheduling(processes);
          name = 'Shortest Job First';
          break;
        case 'RR':
          result = roundRobinScheduling(processes, timeQuantum);
          name = `Round Robin (Q=${timeQuantum})`;
          break;
        case 'Priority':
          result = priorityScheduling(processes);
          name = 'Priority Scheduling';
          break;
        case 'SRTF':
          result = srtfScheduling(processes);
          name = 'Shortest Remaining Time First';
          break;
        default:
          throw new Error('Unknown algorithm');
      }

      return { algorithm, name, result };
    });

    setComparisonResults(results);
  };

  const addAlgorithm = (algorithm: SchedulingAlgorithm) => {
    if (!selectedAlgorithms.includes(algorithm)) {
      setSelectedAlgorithms([...selectedAlgorithms, algorithm]);
    }
  };

  const removeAlgorithm = (algorithm: SchedulingAlgorithm) => {
    setSelectedAlgorithms(selectedAlgorithms.filter(a => a !== algorithm));
  };

  const getBestPerformer = (metric: 'waiting' | 'turnaround' | 'response') => {
    if (comparisonResults.length === 0) return null;
    
    return comparisonResults.reduce((best, current) => {
      const currentValue = metric === 'waiting' ? current.result.averageWaitingTime :
                          metric === 'turnaround' ? current.result.averageTurnaroundTime :
                          current.result.averageResponseTime;
      
      const bestValue = metric === 'waiting' ? best.result.averageWaitingTime :
                       metric === 'turnaround' ? best.result.averageTurnaroundTime :
                       best.result.averageResponseTime;
      
      return currentValue < bestValue ? current : best;
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <GitCompare className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold text-foreground">Algorithm Comparison</h1>
          <p className="text-muted-foreground">Compare the performance of different scheduling algorithms</p>
        </div>
      </div>

      {/* Algorithm Selection */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Select Algorithms to Compare</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {selectedAlgorithms.map(algorithm => {
              const algorithmInfo = algorithms.find(a => a.value === algorithm);
              return (
                <div key={algorithm} className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  <span className="text-sm">{algorithmInfo?.name}</span>
                  <button 
                    onClick={() => removeAlgorithm(algorithm)}
                    className="hover:bg-primary-foreground/20 rounded-full p-1"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
          
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Select onValueChange={(value) => addAlgorithm(value as SchedulingAlgorithm)}>
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="Select an algorithm to add" />
                </SelectTrigger>
                <SelectContent>
                  {algorithms
                    .filter(alg => !selectedAlgorithms.includes(alg.value))
                    .map(algorithm => (
                      <SelectItem key={algorithm.value} value={algorithm.value}>
                        {algorithm.name}
                      </SelectItem>
                    ))
                  }
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={executeComparison}
              disabled={selectedAlgorithms.length < 2 || processes.length === 0}
              className="bg-primary hover:bg-primary/90"
            >
              Compare Algorithms
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Select at least 2 algorithms to compare. Current processes: {processes.length}
          </p>
        </CardContent>
      </Card>

      {/* Results */}
      {comparisonResults.length > 0 && (
        <div className="space-y-6">
          {/* Performance Overview */}
          <Card className="bg-gradient-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <TrendingUp className="w-5 h-5 text-accent" />
                Performance Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Average Waiting Time */}
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-foreground">Average Waiting Time</h3>
                  </div>
                  <div className="space-y-2">
                    {comparisonResults
                      .sort((a, b) => a.result.averageWaitingTime - b.result.averageWaitingTime)
                      .map((result, index) => {
                        const best = getBestPerformer('waiting');
                        const isBest = best?.algorithm === result.algorithm;
                        return (
                          <div key={result.algorithm} className="flex items-center justify-between">
                            <span className={`text-sm ${isBest ? 'text-green-500 font-medium' : 'text-muted-foreground'}`}>
                              {index + 1}. {result.name}
                              {isBest && ' 🏆'}
                            </span>
                            <span className={`text-sm font-medium ${isBest ? 'text-green-500' : 'text-foreground'}`}>
                              {result.result.averageWaitingTime.toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Average Turnaround Time */}
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Average Turnaround Time</h3>
                  </div>
                  <div className="space-y-2">
                    {comparisonResults
                      .sort((a, b) => a.result.averageTurnaroundTime - b.result.averageTurnaroundTime)
                      .map((result, index) => {
                        const best = getBestPerformer('turnaround');
                        const isBest = best?.algorithm === result.algorithm;
                        return (
                          <div key={result.algorithm} className="flex items-center justify-between">
                            <span className={`text-sm ${isBest ? 'text-green-500 font-medium' : 'text-muted-foreground'}`}>
                              {index + 1}. {result.name}
                              {isBest && ' 🏆'}
                            </span>
                            <span className={`text-sm font-medium ${isBest ? 'text-green-500' : 'text-foreground'}`}>
                              {result.result.averageTurnaroundTime.toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Average Response Time */}
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-yellow-500" />
                    <h3 className="font-semibold text-foreground">Average Response Time</h3>
                  </div>
                  <div className="space-y-2">
                    {comparisonResults
                      .sort((a, b) => a.result.averageResponseTime - b.result.averageResponseTime)
                      .map((result, index) => {
                        const best = getBestPerformer('response');
                        const isBest = best?.algorithm === result.algorithm;
                        return (
                          <div key={result.algorithm} className="flex items-center justify-between">
                            <span className={`text-sm ${isBest ? 'text-green-500 font-medium' : 'text-muted-foreground'}`}>
                              {index + 1}. {result.name}
                              {isBest && ' 🏆'}
                            </span>
                            <span className={`text-sm font-medium ${isBest ? 'text-green-500' : 'text-foreground'}`}>
                              {result.result.averageResponseTime.toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Comparison Table */}
          <Card className="bg-gradient-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Detailed Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Algorithm</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Avg Wait Time</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Avg Turnaround</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Avg Response</th>
                      <th className="text-right py-3 px-4 font-medium text-muted-foreground">Processes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonResults.map((result) => (
                      <tr key={result.algorithm} className="border-b border-border">
                        <td className="py-3 px-4 font-medium text-foreground">{result.name}</td>
                        <td className="py-3 px-4 text-right text-accent">{result.result.averageWaitingTime.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-primary">{result.result.averageTurnaroundTime.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-foreground">{result.result.averageResponseTime.toFixed(2)}</td>
                        <td className="py-3 px-4 text-right text-muted-foreground">{result.result.processResults.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {processes.length === 0 && (
        <Card className="bg-gradient-card border-border">
          <CardContent className="py-12">
            <div className="text-center">
              <GitCompare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Processes to Compare</h3>
              <p className="text-muted-foreground mb-6">
                Add some processes first to compare algorithm performance
              </p>
              <Button asChild>
                <Link to="/processes">Add Processes</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Compare;