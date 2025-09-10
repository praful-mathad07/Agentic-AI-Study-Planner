import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  MessageSquare,
  User,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  BarChart3,
  BookOpen,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Overview and statistics'
  },
  {
    name: 'Study Planner',
    href: '/planner',
    icon: Calendar,
    description: 'Plan and organize tasks'
  },
  {
    name: 'Progress Manager',
    href: '/progress',
    icon: BarChart3,
    description: 'Track your progress'
  },
  {
    name: 'Subjects & Credits',
    href: '/subjects',
    icon: BookOpen,
    description: 'Manage subjects'
  },
  {
    name: 'Timetable',
    href: '/timetable',
    icon: Calendar,
    description: 'Weekly schedule'
  },
  {
    name: 'AI Assistant',
    href: '/chat',
    icon: MessageSquare,
    description: 'Get help from AI'
  },
  {
    name: 'Profile',
    href: '/profile',
    icon: User,
    description: 'Account settings'
  }
];

export function Sidebar({ collapsed: controlledCollapsed, onToggle }: SidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const location = useLocation();

  const collapsed = controlledCollapsed ?? internalCollapsed;
  const handleToggle = onToggle ?? (() => setInternalCollapsed(!internalCollapsed));

  return (
    <motion.div
      className={cn(
        "relative flex flex-col h-screen bg-card border-r border-border",
        "transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64"
      )}
      initial={false}
      animate={{ width: collapsed ? 64 : 256 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <motion.div
            className="flex items-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">StudyAI</h2>
              <p className="text-xs text-muted-foreground">Smart Study Planner</p>
            </div>
          </motion.div>
        )}
        
        {collapsed && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary mx-auto">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  "hover:bg-secondary/80 hover:text-foreground",
                  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground",
                  collapsed && "justify-center px-2"
                )
              }
            >
              <item.icon className={cn("h-5 w-5 flex-shrink-0", collapsed && "h-6 w-6")} />
              {!collapsed && (
                <motion.div
                  className="flex flex-col"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                >
                  <span>{item.name}</span>
                  {!isActive && (
                    <span className="text-xs text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </motion.div>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Toggle Button */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggle}
          className={cn(
            "w-full justify-start",
            collapsed && "justify-center px-0"
          )}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="mr-2 h-4 w-4" />
              Collapse
            </>
          )}
        </Button>
      </div>

      {/* User Status (when not collapsed) */}
      {!collapsed && (
        <motion.div
          className="p-4 border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex items-center space-x-3 rounded-lg bg-secondary/50 p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success">
              <div className="h-2 w-2 rounded-full bg-success-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Study Mode</p>
              <p className="text-xs text-muted-foreground">Focus time: 25m</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}