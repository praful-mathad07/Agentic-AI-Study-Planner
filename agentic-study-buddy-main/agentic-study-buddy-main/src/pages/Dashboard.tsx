import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Target, 
  Clock, 
  TrendingUp, 
  Calendar,
  Award,
  Zap,
  Brain
} from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { TaskOverview } from '@/components/dashboard/TaskOverview';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, BarChart, Bar, ResponsiveContainer } from 'recharts';
import { mockDashboardStats, weeklyStudyData, subjectDistribution, progressData, aiRecommendations } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Dashboard() {
  const completionRate = Math.round((mockDashboardStats.todayTasks.completed / mockDashboardStats.todayTasks.total) * 100);
  const weeklyProgress = Math.round((mockDashboardStats.weeklyHours.actual / mockDashboardStats.weeklyHours.target) * 100);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back, Alex! 👋</h1>
          <p className="text-muted-foreground mt-1">
            You're doing great! Here's what's happening with your studies today.
          </p>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </motion.div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Tasks"
          value={`${mockDashboardStats.todayTasks.completed}/${mockDashboardStats.todayTasks.total}`}
          subtitle={`${completionRate}% completed`}
          icon={Target}
          trend={{
            value: 12,
            label: 'vs yesterday',
            direction: 'up'
          }}
        >
          <Progress value={completionRate} className="h-2" />
        </StatCard>

        <StatCard
          title="Study Hours"
          value={`${mockDashboardStats.weeklyHours.actual}h`}
          subtitle={`${mockDashboardStats.weeklyHours.target}h weekly goal`}
          icon={Clock}
          trend={{
            value: 8,
            label: 'vs last week',
            direction: 'up'
          }}
        >
          <Progress value={weeklyProgress} className="h-2" />
        </StatCard>

        <StatCard
          title="Productivity"
          value={`${mockDashboardStats.productivity}%`}
          subtitle="Based on focus time"
          icon={TrendingUp}
          trend={{
            value: 5,
            label: 'this week',
            direction: 'up'
          }}
        />

        <StatCard
          title="Study Streak"
          value={`${mockDashboardStats.streak}`}
          subtitle="Days in a row"
          icon={Award}
          trend={{
            value: 2,
            label: 'days added',
            direction: 'up'
          }}
        />
      </div>

      {/* AI Recommendations */}
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-primary" />
            <CardTitle>AI Recommendations</CardTitle>
          </div>
          <CardDescription>
            Personalized suggestions to optimize your study performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {aiRecommendations.map((rec, index) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:bg-secondary/50 transition-colors"
              >
                <div className={`p-2 rounded-lg ${
                  rec.type === 'urgent' ? 'bg-destructive/10 text-destructive' :
                  rec.type === 'productivity' ? 'bg-primary/10 text-primary' :
                  'bg-success/10 text-success'
                }`}>
                  {rec.type === 'urgent' ? <Clock className="h-4 w-4" /> :
                   rec.type === 'productivity' ? <TrendingUp className="h-4 w-4" /> :
                   <Zap className="h-4 w-4" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                </div>
                <Button variant="outline" size="sm">
                  {rec.action}
                </Button>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weekly Study Hours */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Weekly Study Hours</CardTitle>
              <CardDescription>Your study time vs target goals</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyStudyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="day" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="target" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} opacity={0.5} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Progress Over Time */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Progress Over Time</CardTitle>
              <CardDescription>Tasks completed vs planned</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="month" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="completed" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="planned" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: 'hsl(var(--accent))', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Subject Distribution */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle>Study Distribution</CardTitle>
              <CardDescription>Time spent by subject this week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={subjectDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {subjectDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {subjectDistribution.map((subject, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: subject.color }}
                      />
                      <span className="text-muted-foreground">{subject.name}</span>
                    </div>
                    <span className="font-medium">{subject.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Task Overview */}
          <TaskOverview />
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions />
    </div>
  );
}