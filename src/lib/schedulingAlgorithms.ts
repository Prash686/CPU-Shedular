import { Process, GanttBlock, ProcessResult, SchedulingResult } from '@/types/scheduling';

const PROCESS_COLORS = [
  'hsl(var(--process-1))',
  'hsl(var(--process-2))',
  'hsl(var(--process-3))',
  'hsl(var(--process-4))',
  'hsl(var(--process-5))',
];

function getProcessColor(index: number): string {
  return PROCESS_COLORS[index % PROCESS_COLORS.length];
}

function calculateMetrics(processes: Process[], completionTimes: number[], ganttChart: GanttBlock[]): SchedulingResult {
  const processResults: ProcessResult[] = processes.map((process, index) => {
    const completionTime = completionTimes[index];
    const turnaroundTime = completionTime - process.arrivalTime;
    const waitingTime = turnaroundTime - process.burstTime;
    
    // Find first occurrence of this process in Gantt chart for response time
    const firstBlock = ganttChart.find(block => block.processId === process.id);
    const responseTime = firstBlock ? firstBlock.startTime - process.arrivalTime : 0;

    return {
      process,
      completionTime,
      turnaroundTime,
      waitingTime,
      responseTime,
    };
  });

  const averageWaitingTime = processResults.reduce((sum, result) => sum + result.waitingTime, 0) / processes.length;
  const averageTurnaroundTime = processResults.reduce((sum, result) => sum + result.turnaroundTime, 0) / processes.length;
  const averageResponseTime = processResults.reduce((sum, result) => sum + result.responseTime, 0) / processes.length;

  return {
    ganttChart,
    processResults,
    averageWaitingTime,
    averageTurnaroundTime,
    averageResponseTime,
  };
}

export function fcfsScheduling(processes: Process[]): SchedulingResult {
  const sortedProcesses = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
  const ganttChart: GanttBlock[] = [];
  const completionTimes: number[] = [];
  let currentTime = 0;

  sortedProcesses.forEach((process, index) => {
    if (currentTime < process.arrivalTime) {
      currentTime = process.arrivalTime;
    }

    ganttChart.push({
      processId: process.id,
      processName: process.name,
      startTime: currentTime,
      endTime: currentTime + process.burstTime,
      color: getProcessColor(processes.findIndex(p => p.id === process.id)),
    });

    currentTime += process.burstTime;
    completionTimes[processes.findIndex(p => p.id === process.id)] = currentTime;
  });

  return calculateMetrics(processes, completionTimes, ganttChart);
}

export function sjfScheduling(processes: Process[]): SchedulingResult {
  const remainingProcesses = processes.map(p => ({ ...p, remainingTime: p.burstTime }));
  const ganttChart: GanttBlock[] = [];
  const completionTimes: number[] = new Array(processes.length);
  let currentTime = 0;

  while (remainingProcesses.some(p => p.remainingTime > 0)) {
    const availableProcesses = remainingProcesses.filter(p => 
      p.arrivalTime <= currentTime && p.remainingTime > 0
    );

    if (availableProcesses.length === 0) {
      currentTime++;
      continue;
    }

    const shortestJob = availableProcesses.reduce((shortest, current) =>
      current.burstTime < shortest.burstTime ? current : shortest
    );

    const processIndex = processes.findIndex(p => p.id === shortestJob.id);
    
    ganttChart.push({
      processId: shortestJob.id,
      processName: shortestJob.name,
      startTime: currentTime,
      endTime: currentTime + shortestJob.burstTime,
      color: getProcessColor(processIndex),
    });

    currentTime += shortestJob.burstTime;
    shortestJob.remainingTime = 0;
    completionTimes[processIndex] = currentTime;
  }

  return calculateMetrics(processes, completionTimes, ganttChart);
}

export function roundRobinScheduling(processes: Process[], timeQuantum: number = 2): SchedulingResult {
  const queue = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
  const remainingTimes = processes.map(p => p.burstTime);
  const ganttChart: GanttBlock[] = [];
  const completionTimes: number[] = new Array(processes.length);
  let currentTime = 0;
  let currentIndex = 0;

  while (queue.some((_, index) => remainingTimes[index] > 0)) {
    const process = queue[currentIndex];
    const processIndex = processes.findIndex(p => p.id === process.id);

    if (remainingTimes[processIndex] > 0 && process.arrivalTime <= currentTime) {
      const executeTime = Math.min(timeQuantum, remainingTimes[processIndex]);
      
      ganttChart.push({
        processId: process.id,
        processName: process.name,
        startTime: currentTime,
        endTime: currentTime + executeTime,
        color: getProcessColor(processIndex),
      });

      currentTime += executeTime;
      remainingTimes[processIndex] -= executeTime;

      if (remainingTimes[processIndex] === 0) {
        completionTimes[processIndex] = currentTime;
      }
    }

    currentIndex = (currentIndex + 1) % queue.length;
    if (currentIndex === 0 && queue.every((_, index) => remainingTimes[index] === 0 || processes[index].arrivalTime > currentTime)) {
      currentTime++;
    }
  }

  return calculateMetrics(processes, completionTimes, ganttChart);
}

export function priorityScheduling(processes: Process[]): SchedulingResult {
  const sortedProcesses = [...processes].sort((a, b) => {
    if (a.arrivalTime !== b.arrivalTime) {
      return a.arrivalTime - b.arrivalTime;
    }
    return a.priority - b.priority; // Lower number = higher priority
  });

  const ganttChart: GanttBlock[] = [];
  const completionTimes: number[] = [];
  let currentTime = 0;

  sortedProcesses.forEach((process, index) => {
    if (currentTime < process.arrivalTime) {
      currentTime = process.arrivalTime;
    }

    ganttChart.push({
      processId: process.id,
      processName: process.name,
      startTime: currentTime,
      endTime: currentTime + process.burstTime,
      color: getProcessColor(processes.findIndex(p => p.id === process.id)),
    });

    currentTime += process.burstTime;
    completionTimes[processes.findIndex(p => p.id === process.id)] = currentTime;
  });

  return calculateMetrics(processes, completionTimes, ganttChart);
}

export function srtfScheduling(processes: Process[]): SchedulingResult {
  const remainingProcesses = processes.map(p => ({ ...p, remainingTime: p.burstTime }));
  const ganttChart: GanttBlock[] = [];
  const completionTimes: number[] = new Array(processes.length);
  let currentTime = 0;

  while (remainingProcesses.some(p => p.remainingTime > 0)) {
    const availableProcesses = remainingProcesses.filter(p => 
      p.arrivalTime <= currentTime && p.remainingTime > 0
    );

    if (availableProcesses.length === 0) {
      currentTime++;
      continue;
    }

    const shortestRemainingJob = availableProcesses.reduce((shortest, current) =>
      current.remainingTime < shortest.remainingTime ? current : shortest
    );

    const processIndex = processes.findIndex(p => p.id === shortestRemainingJob.id);
    
    ganttChart.push({
      processId: shortestRemainingJob.id,
      processName: shortestRemainingJob.name,
      startTime: currentTime,
      endTime: currentTime + 1,
      color: getProcessColor(processIndex),
    });

    currentTime += 1;
    shortestRemainingJob.remainingTime -= 1;

    if (shortestRemainingJob.remainingTime === 0) {
      completionTimes[processIndex] = currentTime;
    }
  }

  // Merge consecutive blocks of the same process
  const mergedGanttChart: GanttBlock[] = [];
  for (const block of ganttChart) {
    const lastBlock = mergedGanttChart[mergedGanttChart.length - 1];
    if (lastBlock && lastBlock.processId === block.processId && lastBlock.endTime === block.startTime) {
      lastBlock.endTime = block.endTime;
    } else {
      mergedGanttChart.push(block);
    }
  }

  return calculateMetrics(processes, completionTimes, mergedGanttChart);
}