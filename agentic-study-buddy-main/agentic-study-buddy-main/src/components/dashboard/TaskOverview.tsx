import { motion } from 'framer-motion';
import { Clock, AlertCircle, CheckCircle2, Circle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockTasks, type Task } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

const getPriorityColor = (priority: Task['priority']) => {
  switch (priority) {
    case 'urgent':
      return 'bg-destructive text-destructive-foreground';
    case 'high':
      return 'bg-warning text-warning-foreground';
    case 'medium':
      return 'bg-accent text-accent-foreground';
    case 'low':
      return 'bg-secondary text-secondary-foreground';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getStatusIcon = (status: Task['status']) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-success" />;
    case 'in-progress':
      return <Clock className="h-4 w-4 text-warning" />;
    case 'pending':
      return <Circle className="h-4 w-4 text-muted-foreground" />;
    default:
      return <Circle className="h-4 w-4 text-muted-foreground" />;
  }
};

const formatTimeUntilDue = (dueDate: Date) => {
  const now = new Date();
  const diffTime = dueDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'Overdue';
  if (diffDays === 0) return 'Due today';
  if (diffDays === 1) return 'Due tomorrow';
  return `Due in ${diffDays} days`;
};

export function TaskOverview() {
  const navigate = useNavigate();
  
  // Get today's tasks and upcoming urgent tasks
  const todaysTasks = mockTasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 2 && task.status !== 'completed';
  }).slice(0, 5);

  return (
    <Card className="card-elevated">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Upcoming Tasks</CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/planner')}
          className="text-primary hover:text-primary-dark"
        >
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {todaysTasks.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">All caught up! 🎉</p>
            <p className="text-xs text-muted-foreground">No urgent tasks for today</p>
          </div>
        ) : (
          todaysTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
              onClick={() => navigate('/planner')}
            >
              {getStatusIcon(task.status)}
              
              <div className="flex-1 space-y-1">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-foreground line-clamp-1">
                    {task.title}
                  </p>
                  <Badge
                    variant="secondary"
                    className={cn("text-xs", getPriorityColor(task.priority))}
                  >
                    {task.priority}
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <span>{task.subject}</span>
                  <span>•</span>
                  <span>{task.estimatedTime}m</span>
                  <span>•</span>
                  <span className={cn(
                    formatTimeUntilDue(task.dueDate).includes('Overdue') && 'text-destructive',
                    formatTimeUntilDue(task.dueDate).includes('today') && 'text-warning'
                  )}>
                    {formatTimeUntilDue(task.dueDate)}
                  </span>
                </div>
              </div>

              {(task.priority === 'urgent' || formatTimeUntilDue(task.dueDate).includes('today')) && (
                <AlertCircle className="h-4 w-4 text-destructive" />
              )}
            </motion.div>
          ))
        )}

        {todaysTasks.length > 0 && (
          <div className="pt-2 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={() => navigate('/planner?action=add')}
            >
              Add New Task
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}