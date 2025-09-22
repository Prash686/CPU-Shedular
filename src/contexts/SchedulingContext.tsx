import React, { createContext, useContext, useState } from 'react';
import { Process, SchedulingAlgorithm, SchedulingResult } from '@/types/scheduling';

interface SchedulingResultWithName extends SchedulingResult {
  algorithmName: string;
  timestamp: number;
}

interface SchedulingContextType {
  processes: Process[];
  setProcesses: (processes: Process[]) => void;
  selectedAlgorithm: SchedulingAlgorithm;
  setSelectedAlgorithm: (algorithm: SchedulingAlgorithm) => void;
  timeQuantum: number;
  setTimeQuantum: (quantum: number) => void;
  results: SchedulingResultWithName[];
  addResult: (result: SchedulingResult, algorithmName: string) => void;
  clearResults: () => void;
}

const SchedulingContext = createContext<SchedulingContextType | undefined>(undefined);

export const SchedulingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [processes, setProcesses] = useState<Process[]>([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<SchedulingAlgorithm>('FCFS');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [results, setResults] = useState<SchedulingResultWithName[]>([]);

  const addResult = (result: SchedulingResult, algorithmName: string) => {
    const resultWithName: SchedulingResultWithName = {
      ...result,
      algorithmName,
      timestamp: Date.now(),
    };
    setResults(prev => [resultWithName, ...prev].slice(0, 10)); // Keep last 10 results
  };

  const clearResults = () => {
    setResults([]);
  };

  return (
    <SchedulingContext.Provider
      value={{
        processes,
        setProcesses,
        selectedAlgorithm,
        setSelectedAlgorithm,
        timeQuantum,
        setTimeQuantum,
        results,
        addResult,
        clearResults,
      }}
    >
      {children}
    </SchedulingContext.Provider>
  );
};

export const useScheduling = () => {
  const context = useContext(SchedulingContext);
  if (context === undefined) {
    throw new Error('useScheduling must be used within a SchedulingProvider');
  }
  return context;
};