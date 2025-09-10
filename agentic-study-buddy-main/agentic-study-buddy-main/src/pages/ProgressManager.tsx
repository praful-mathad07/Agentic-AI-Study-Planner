import { motion } from 'framer-motion';
import { TrendingUp, Target, Clock, Award, CheckCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/ui/stat-card';
import { mockTasks, mockDashboardStats } from '@/data/mockData';

export function ProgressManager() {
  const completedTasks = mockTasks.filter(task => task.status === 'completed');
  const pendingTasks = mockTasks.filter(task => task.status === 'pending');
  const inProgressTasks = mockTasks.filter(task => task.status === 'in-progress');
  
  const totalTasks = mockTasks.length;
  const completedCount = completedTasks.length;
  const progressPercentage = (completedCount / totalTasks) * 100;

  const subjectProgress = mockTasks.reduce((acc, task) => {
    if (!acc[task.subject]) {
      acc[task.subject] = { total: 0, completed: 0 };
    }
    acc[task.subject].total++;
    if (task.status === 'completed') {
      acc[task.subject].completed++;
    }
    return acc;
  }, {} as Record<string, { total: number; completed: number }>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Progress Manager</h1>
          <p className="text-muted-foreground">Track your study progress and achievements</p>
        </div>
        <Badge variant="secondary" className="bg-success/10 text-success">
          <TrendingUp className="w-4 h-4 mr-1" />
          {progressPercentage.toFixed(0)}% Complete
        </Badge>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tasks"
          value={totalTasks.toString()}
          subtitle="Overall tasks"
          icon={Target}
          trend={{ value: 12, label: "+12%", direction: "up" }}
        />
        <StatCard
          title="Completed"
          value={completedCount.toString()}
          subtitle="Tasks finished"
          icon={CheckCircle}
          trend={{ value: 8, label: "+8%", direction: "up" }}
        />
        <StatCard
          title="In Progress"
          value={inProgressTasks.length.toString()}
          subtitle="Currently working"
          icon={Clock}
          trend={{ value: 2, label: "+2%", direction: "up" }}
        />
        <StatCard
          title="Study Streak"
          value={mockDashboardStats.streak.toString()}
          subtitle="Days in a row"
          icon={Award}
          trend={{ value: 3, label: "+3 days", direction: "up" }}
        />
      </div>

      {/* Main Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Progress */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>Overall Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {progressPercentage.toFixed(1)}%
              </div>
              <p className="text-muted-foreground">
                {completedCount} of {totalTasks} tasks completed
              </p>
            </div>
            
            <Progress value={progressPercentage} className="h-3" />
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold text-success">{completedCount}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-warning">{inProgressTasks.length}</div>
                <div className="text-xs text-muted-foreground">In Progress</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-destructive">{pendingTasks.length}</div>
                <div className="text-xs text-muted-foreground">Pending</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Progress */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Subject Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(subjectProgress).map(([subject, progress]) => {
              const percentage = (progress.completed / progress.total) * 100;
              return (
                <motion.div
                  key={subject}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">{subject}</span>
                    <span className="text-sm text-muted-foreground">
                      {progress.completed}/{progress.total}
                    </span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </motion.div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="card-elevated">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary" />
            <span>Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTasks.slice(0, 5).map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4 p-3 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
              >
                <div className={`p-2 rounded-full ${
                  task.status === 'completed' ? 'bg-success/10 text-success' :
                  task.status === 'in-progress' ? 'bg-warning/10 text-warning' :
                  'bg-destructive/10 text-destructive'
                }`}>
                  {task.status === 'completed' ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{task.title}</h4>
                  <p className="text-sm text-muted-foreground">{task.subject}</p>
                </div>
                <Badge variant={
                  task.priority === 'urgent' ? 'destructive' :
                  task.priority === 'high' ? 'default' :
                  task.priority === 'medium' ? 'secondary' : 'outline'
                }>
                  {task.priority}
                </Badge>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}