import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Lightbulb, BookOpen, Calculator, FileText, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { mockChatMessages, type ChatMessage } from '@/data/mockData';
import { cn } from '@/lib/utils';

const quickPrompts = [
  {
    icon: Lightbulb,
    text: "Explain quantum physics concepts",
    category: "Physics"
  },
  {
    icon: Calculator,
    text: "Help with calculus derivatives",
    category: "Mathematics"
  },
  {
    icon: FileText,
    text: "Review my essay structure",
    category: "Writing"
  },
  {
    icon: BookOpen,
    text: "Create a study schedule",
    category: "Planning"
  }
];

export function ChatAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText?: string) => {
    const messageToSend = messageText || newMessage.trim();
    if (!messageToSend) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: messageToSend,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: generateAIResponse(messageToSend),
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): string => {
    const responses = [
      "That's a great question! Let me break this down for you step by step...",
      "I'd be happy to help you with that. Here's what I recommend...",
      "Excellent! Based on your study pattern, here's my suggestion...",
      "Let me provide you with a comprehensive explanation for this topic...",
      "I understand your concern. Here's how we can approach this..."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)] + 
           " This is a mock response to demonstrate the chat interface. In a real application, this would be connected to an AI service like OpenAI's GPT or similar.";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Study Assistant</h1>
          <p className="text-muted-foreground">
            Get instant help with your studies, explanations, and study planning
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-success/10 text-success">
            <div className="w-2 h-2 bg-success rounded-full mr-2" />
            Online
          </Badge>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick prompts to get started:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickPrompts.map((prompt, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleSendMessage(prompt.text)}
              className="p-3 text-left rounded-lg border border-border hover:bg-secondary/50 transition-colors group"
            >
              <div className="flex items-center space-x-2 mb-2">
                <div className="p-1 rounded bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <prompt.icon className="h-4 w-4" />
                </div>
                <Badge variant="outline" className="text-xs">
                  {prompt.category}
                </Badge>
              </div>
              <p className="text-sm text-foreground">{prompt.text}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <Card className="flex-1 flex flex-col card-elevated">
        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={cn(
                  "flex items-start space-x-3",
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                )}
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className={cn(
                    message.sender === 'ai' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary text-secondary-foreground'
                  )}>
                    {message.sender === 'ai' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </AvatarFallback>
                </Avatar>

                <div className={cn(
                  "flex flex-col space-y-1 max-w-[80%]",
                  message.sender === 'user' ? 'items-end' : 'items-start'
                )}>
                  <div className={cn(
                    "px-4 py-2 rounded-lg text-sm",
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  )}>
                    <p className="whitespace-pre-wrap">{message.message}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-start space-x-3"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </CardContent>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <div className="flex items-end space-x-3">
            <div className="flex-1">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about your studies..."
                className="min-h-[44px] resize-none"
                disabled={isTyping}
              />
            </div>
            <Button
              onClick={() => handleSendMessage()}
              disabled={!newMessage.trim() || isTyping}
              className="button-primary h-11 px-4"
            >
              {isTyping ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
          
          <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-3 w-3" />
              <span>AI-powered study assistant</span>
            </div>
            <span>Press Enter to send</span>
          </div>
        </div>
      </Card>
    </div>
  );
}