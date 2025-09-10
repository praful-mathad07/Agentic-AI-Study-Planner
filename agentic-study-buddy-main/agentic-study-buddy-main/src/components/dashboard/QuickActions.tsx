import { motion } from 'framer-motion';
import { Plus, Calendar, MessageSquare, Clock, Target, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const quickActions = [
  {
    title: 'Add Task',
    description: 'Create a new study task',
    icon: Plus,
    action: '/planner?action=add',
    color: 'bg-primary',
  },
  {
    title: 'Schedule Session',
    description: 'Plan your study time',
    icon: Calendar,
    action: '/planner?view=calendar',
    color: 'bg-accent',
  },
  {
    title: 'Ask AI',
    description: 'Get study assistance',
    icon: MessageSquare,
    action: '/chat',
    color: 'bg-success',
  },
  {
    title: 'Start Timer',
    description: 'Begin focus session',
    icon: Clock,
    action: '/timer',
    color: 'bg-warning',
  },
  {
    title: 'Set Goal',
    description: 'Define study objectives',
    icon: Target,
    action: '/goals',
    color: 'bg-purple-500',
  },
  {
    title: 'Study Materials',
    description: 'Access your resources',
    icon: BookOpen,
    action: '/library',
    color: 'bg-blue-500',
  },
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <Card className="card-elevated">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Button
                variant="ghost"
                className="h-auto p-4 flex flex-col items-center space-y-2 w-full hover:bg-secondary/80 transition-colors"
                onClick={() => navigate(action.action)}
              >
                <div className={`p-3 rounded-lg ${action.color} text-white`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </Button>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}