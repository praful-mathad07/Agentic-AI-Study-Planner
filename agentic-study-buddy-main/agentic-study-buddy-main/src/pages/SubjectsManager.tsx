import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookOpen, Star, GraduationCap, ArrowUpDown, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Subject {
  id: string;
  name: string;
  credits: number;
  description: string;
  color: string;
}

const initialSubjects: Subject[] = [
  { id: '1', name: 'Computer Science', credits: 4, description: 'Programming and algorithms', color: '#8B5CF6' },
  { id: '2', name: 'Mathematics', credits: 3, description: 'Calculus and statistics', color: '#06B6D4' },
  { id: '3', name: 'Physics', credits: 4, description: 'Mechanics and thermodynamics', color: '#10B981' },
  { id: '4', name: 'History', credits: 2, description: 'World history and civilizations', color: '#F59E0B' },
  { id: '5', name: 'Literature', credits: 3, description: 'Classic and modern literature', color: '#EF4444' },
];

const colorOptions = [
  '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', 
  '#EC4899', '#84CC16', '#F97316', '#6366F1', '#14B8A6'
];

export function SubjectsManager() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSubject, setNewSubject] = useState({
    name: '',
    credits: 1,
    description: '',
    color: colorOptions[0]
  });

  const sortedSubjects = [...subjects].sort((a, b) => 
    sortOrder === 'desc' ? b.credits - a.credits : a.credits - b.credits
  );

  const handleAddSubject = () => {
    if (!newSubject.name.trim()) return;

    const subject: Subject = {
      id: Date.now().toString(),
      name: newSubject.name,
      credits: newSubject.credits,
      description: newSubject.description,
      color: newSubject.color
    };

    setSubjects([...subjects, subject]);
    setNewSubject({ name: '', credits: 1, description: '', color: colorOptions[0] });
    setIsDialogOpen(false);
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects(subjects.filter(subject => subject.id !== id));
  };

  const getImportanceLevel = (credits: number) => {
    if (credits >= 4) return { level: 'High', color: 'destructive' };
    if (credits >= 3) return { level: 'Medium', color: 'default' };
    return { level: 'Low', color: 'secondary' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Subjects Manager</h1>
          <p className="text-muted-foreground">Manage your subjects and their credit values</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="flex items-center space-x-2"
          >
            <ArrowUpDown className="h-4 w-4" />
            <span>Credits {sortOrder === 'desc' ? '↓' : '↑'}</span>
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="button-primary">
                <Plus className="h-4 w-4 mr-2" />
                Add Subject
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Subject</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Subject Name</Label>
                  <Input
                    id="name"
                    value={newSubject.name}
                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                    placeholder="Enter subject name"
                  />
                </div>
                <div>
                  <Label htmlFor="credits">Credits</Label>
                  <Select 
                    value={newSubject.credits.toString()} 
                    onValueChange={(value) => setNewSubject({ ...newSubject, credits: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map(credit => (
                        <SelectItem key={credit} value={credit.toString()}>
                          {credit} Credit{credit > 1 ? 's' : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newSubject.description}
                    onChange={(e) => setNewSubject({ ...newSubject, description: e.target.value })}
                    placeholder="Brief description"
                  />
                </div>
                <div>
                  <Label>Color</Label>
                  <div className="flex space-x-2 mt-2">
                    {colorOptions.map(color => (
                      <button
                        key={color}
                        onClick={() => setNewSubject({ ...newSubject, color })}
                        className={`w-6 h-6 rounded-full border-2 ${
                          newSubject.color === color ? 'border-foreground' : 'border-border'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <Button onClick={handleAddSubject} className="w-full button-primary">
                  Add Subject
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{subjects.length}</p>
                <p className="text-sm text-muted-foreground">Total Subjects</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-full bg-success/10 text-success">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {subjects.reduce((sum, subject) => sum + subject.credits, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Credits</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-full bg-warning/10 text-warning">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {subjects.filter(s => s.credits >= 4).length}
                </p>
                <p className="text-sm text-muted-foreground">High Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {sortedSubjects.map((subject, index) => {
            const importance = getImportanceLevel(subject.credits);
            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                layout
              >
                <Card className="card-elevated relative group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: subject.color }}
                        />
                        <CardTitle className="text-lg">{subject.name}</CardTitle>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSubject(subject.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{subject.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <GraduationCap className="h-4 w-4 text-primary" />
                        <span className="text-lg font-bold text-foreground">
                          {subject.credits} Credit{subject.credits > 1 ? 's' : ''}
                        </span>
                      </div>
                      <Badge variant={importance.color as any}>
                        {importance.level} Priority
                      </Badge>
                    </div>

                    {subject.credits >= 4 && (
                      <div className="flex items-center space-x-2 p-2 rounded-md bg-destructive/10 text-destructive">
                        <Star className="h-4 w-4" />
                        <span className="text-sm font-medium">High Importance</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}