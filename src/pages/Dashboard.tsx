import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useScheduling } from '@/contexts/SchedulingContext';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Play, 
  BarChart3, 
  Users, 
  Clock, 
  TrendingUp,
  Zap,
  Activity
} from 'lucide-react';

const Dashboard = () => {
  const { processes, results } = useScheduling();

  const stats = [
    {
      title: "Total Processes",
      value: processes.length,
      icon: Users,
      color: "text-blue-500",
      change: "+12%"
    },
    {
      title: "Simulations Run",
      value: results.length,
      icon: Activity,
      color: "text-green-500",
      change: "+5%"
    },
    {
      title: "Avg. Wait Time",
      value: results.length > 0 ? results[0].averageWaitingTime.toFixed(1) : "0",
      icon: Clock,
      color: "text-yellow-500",
      change: "-8%"
    },
    {
      title: "Performance",
      value: "98%",
      icon: TrendingUp,
      color: "text-purple-500",
      change: "+2%"
    }
  ];

  const quickActions = [
    {
      title: "Add Processes",
      description: "Create and manage your process queue",
      icon: Users,
      link: "/processes",
      color: "bg-blue-500"
    },
    {
      title: "Run Simulation",
      description: "Execute scheduling algorithms",
      icon: Play,
      link: "/simulation",
      color: "bg-green-500"
    },
    {
      title: "View Results",
      description: "Analyze performance metrics",
      icon: BarChart3,
      link: "/results",
      color: "bg-purple-500"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Monitor your CPU scheduling simulations</p>
        </div>
        <div className="flex items-center gap-2">
          <Cpu className="w-8 h-8 text-primary animate-pulse-slow" />
          <span className="text-sm text-muted-foreground">System Active</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="bg-gradient-card border-border hover:scale-105 transition-transform duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-sm text-green-500">{stat.change}</span>
                  <span className="text-sm text-muted-foreground">from last week</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Zap className="w-5 h-5 text-primary" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.title} to={action.link}>
                  <Card className="bg-secondary border-border hover:bg-secondary/80 transition-colors cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${action.color} text-white group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {action.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{action.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Processes</CardTitle>
          </CardHeader>
          <CardContent>
            {processes.length > 0 ? (
              <div className="space-y-3">
                {processes.slice(0, 5).map((process, index) => (
                  <div key={process.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: `hsl(var(--process-${(index % 5) + 1}))` }}
                      />
                      <span className="font-medium text-foreground">{process.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      BT: {process.burstTime} | AT: {process.arrivalTime}
                    </div>
                  </div>
                ))}
                {processes.length > 5 && (
                  <Link to="/processes">
                    <Button variant="outline" className="w-full mt-3">
                      View All Processes ({processes.length})
                    </Button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No processes added yet</p>
                <Link to="/processes">
                  <Button className="mt-3">Add Your First Process</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Simulations</CardTitle>
          </CardHeader>
          <CardContent>
            {results.length > 0 ? (
              <div className="space-y-3">
                {results.slice(0, 5).map((result, index) => (
                  <div key={index} className="p-3 rounded-lg bg-secondary">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">{result.algorithmName}</span>
                      <span className="text-sm text-muted-foreground">
                        {new Date(result.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Wait:</span>
                        <span className="text-accent ml-1">{result.averageWaitingTime.toFixed(1)}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Turn:</span>
                        <span className="text-primary ml-1">{result.averageTurnaroundTime.toFixed(1)}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Resp:</span>
                        <span className="text-foreground ml-1">{result.averageResponseTime.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <Link to="/results">
                  <Button variant="outline" className="w-full">
                    View All Results
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-8">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No simulations run yet</p>
                <Link to="/simulation">
                  <Button className="mt-3">Run Your First Simulation</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;