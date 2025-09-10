import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { motion } from 'framer-motion';

export function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock user data - in a real app, this would come from auth context
  const user = {
    name: 'Alex Johnson',
    email: 'alex.johnson@student.edu',
    avatar: undefined // Will show initials
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        
        <main className="flex-1 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="container mx-auto p-6"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}