import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Clock, BookOpen, Edit2, Trash2, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface TimeSlot {
  id: string;
  subject: string;
  startTime: string;
  endTime: string;
  day: string;
  type: 'lecture' | 'lab' | 'study' | 'exam';
  location?: string;
  color: string;
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

const typeColors = {
  lecture: '#8B5CF6',
  lab: '#06B6D4', 
  study: '#10B981',
  exam: '#EF4444'
};

const initialSlots: TimeSlot[] = [
  {
    id: '1',
    subject: 'Computer Science',
    startTime: '09:00',
    endTime: '10:00',
    day: 'Monday',
    type: 'lecture',
    location: 'Room 101',
    color: typeColors.lecture
  },
  {
    id: '2',
    subject: 'Mathematics',
    startTime: '11:00',
    endTime: '12:00',
    day: 'Monday',
    type: 'study',
    color: typeColors.study
  },
  {
    id: '3',
    subject: 'Physics Lab',
    startTime: '14:00',
    endTime: '16:00',
    day: 'Tuesday',
    type: 'lab',
    location: 'Lab 203',
    color: typeColors.lab
  }
];

export function Timetable() {
  const [slots, setSlots] = useState<TimeSlot[]>(initialSlots);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<TimeSlot | null>(null);
  const [newSlot, setNewSlot] = useState<{
    subject: string;
    startTime: string;
    endTime: string;
    day: string;
    type: 'lecture' | 'lab' | 'study' | 'exam';
    location: string;
  }>({
    subject: '',
    startTime: '09:00',
    endTime: '10:00',
    day: 'Monday',
    type: 'lecture',
    location: ''
  });

  const handleAddSlot = () => {
    if (!newSlot.subject.trim()) return;

    const slot: TimeSlot = {
      id: Date.now().toString(),
      subject: newSlot.subject,
      startTime: newSlot.startTime,
      endTime: newSlot.endTime,
      day: newSlot.day,
      type: newSlot.type,
      location: newSlot.location,
      color: typeColors[newSlot.type]
    };

    if (editingSlot) {
      setSlots(slots.map(s => s.id === editingSlot.id ? { ...slot, id: editingSlot.id } : s));
      setEditingSlot(null);
    } else {
      setSlots([...slots, slot]);
    }

    setNewSlot({
      subject: '',
      startTime: '09:00',
      endTime: '10:00',
      day: 'Monday',
      type: 'lecture',
      location: ''
    });
    setIsDialogOpen(false);
  };

  const handleEditSlot = (slot: TimeSlot) => {
    setEditingSlot(slot);
    setNewSlot({
      subject: slot.subject,
      startTime: slot.startTime,
      endTime: slot.endTime,
      day: slot.day,
      type: slot.type,
      location: slot.location || ''
    });
    setIsDialogOpen(true);
  };

  const handleDeleteSlot = (id: string) => {
    setSlots(slots.filter(slot => slot.id !== id));
  };

  const getSlotsForDay = (day: string) => {
    return slots.filter(slot => slot.day === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingSlot(null);
    setNewSlot({
      subject: '',
      startTime: '09:00',
      endTime: '10:00',
      day: 'Monday',
      type: 'lecture',
      location: ''
    });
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
          <h1 className="text-3xl font-bold text-foreground">Study Timetable</h1>
          <p className="text-muted-foreground">Organize your weekly study schedule</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => !open && closeDialog()}>
          <DialogTrigger asChild>
            <Button className="button-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Time Slot
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingSlot ? 'Edit Time Slot' : 'Add New Time Slot'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={newSlot.subject}
                  onChange={(e) => setNewSlot({ ...newSlot, subject: e.target.value })}
                  placeholder="Enter subject name"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="day">Day</Label>
                  <Select value={newSlot.day} onValueChange={(value) => setNewSlot({ ...newSlot, day: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map(day => (
                        <SelectItem key={day} value={day}>{day}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select value={newSlot.type} onValueChange={(value: any) => setNewSlot({ ...newSlot, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lecture">Lecture</SelectItem>
                      <SelectItem value="lab">Lab</SelectItem>
                      <SelectItem value="study">Study</SelectItem>
                      <SelectItem value="exam">Exam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime">Start Time</Label>
                  <Select value={newSlot.startTime} onValueChange={(value) => setNewSlot({ ...newSlot, startTime: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(time => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="endTime">End Time</Label>
                  <Select value={newSlot.endTime} onValueChange={(value) => setNewSlot({ ...newSlot, endTime: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map(time => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="location">Location (Optional)</Label>
                <Input
                  id="location"
                  value={newSlot.location}
                  onChange={(e) => setNewSlot({ ...newSlot, location: e.target.value })}
                  placeholder="Room number or location"
                />
              </div>

              <Button onClick={handleAddSlot} className="w-full button-primary">
                {editingSlot ? 'Update Time Slot' : 'Add Time Slot'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(typeColors).map(([type, color]) => {
          const count = slots.filter(slot => slot.type === type).length;
          return (
            <Card key={type} className="card-elevated">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <div>
                    <p className="text-lg font-bold text-foreground">{count}</p>
                    <p className="text-sm text-muted-foreground capitalize">{type}s</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Timetable Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        {days.map((day, dayIndex) => (
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: dayIndex * 0.1 }}
          >
            <Card className="card-elevated h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-center text-lg flex items-center justify-center space-x-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{day}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <AnimatePresence>
                  {getSlotsForDay(day).map((slot, index) => (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.05 }}
                      className="group"
                    >
                      <div 
                        className="p-3 rounded-lg border border-border hover:shadow-md transition-all cursor-pointer relative"
                        style={{ 
                          backgroundColor: `${slot.color}15`,
                          borderLeft: `4px solid ${slot.color}`
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground text-sm">
                              {slot.subject}
                            </h4>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                              <Clock className="h-3 w-3" />
                              <span>{slot.startTime} - {slot.endTime}</span>
                            </div>
                            {slot.location && (
                              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                <BookOpen className="h-3 w-3" />
                                <span>{slot.location}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditSlot(slot)}
                              className="h-6 w-6 p-0"
                            >
                              <Edit2 className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteSlot(slot.id)}
                              className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        
                        <Badge 
                          variant="secondary" 
                          className="mt-2 text-xs"
                          style={{ backgroundColor: `${slot.color}25`, color: slot.color }}
                        >
                          {slot.type}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {getSlotsForDay(day).length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No slots scheduled</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}