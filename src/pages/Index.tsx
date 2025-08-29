import { useState, useMemo } from 'react';
import { TaskFilter, Task } from '@/types/task';
import { useTasks } from '@/hooks/useTasks';
import { TaskSidebar } from '@/components/TaskSidebar';
import { TaskCard } from '@/components/TaskCard';
import { TaskDialog } from '@/components/TaskDialog';
import { TaskSearch } from '@/components/TaskSearch';
import { Button } from '@/components/ui/button';
import { Plus, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskStatus } = useTasks();
  const { toast } = useToast();
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    // Apply filter
    if (activeFilter !== 'all') {
      if (activeFilter === 'pending') {
        filtered = filtered.filter(task => task.status !== 'completed');
      } else if (['high', 'medium', 'low'].includes(activeFilter)) {
        filtered = filtered.filter(task => task.priority === activeFilter);
      } else if (activeFilter === 'completed') {
        filtered = filtered.filter(task => task.status === 'completed');
      }
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [tasks, activeFilter, searchQuery]);

  const taskCounts = useMemo(() => ({
    all: tasks.length,
    high: tasks.filter(t => t.priority === 'high').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    low: tasks.filter(t => t.priority === 'low').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status !== 'completed').length,
  }), [tasks]);

  const getFilterTitle = (filter: TaskFilter) => {
    switch (filter) {
      case 'all': return 'All Tasks';
      case 'high': return 'High Priority Tasks';
      case 'medium': return 'Medium Priority Tasks';
      case 'low': return 'Low Priority Tasks';
      case 'completed': return 'Completed Tasks';
      case 'pending': return 'Pending Tasks';
      default: return 'Tasks';
    }
  };

  const handleNewTask = () => {
    setEditingTask(null);
    setIsDialogOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    toast({
      title: "Task deleted",
      description: "The task has been successfully deleted.",
    });
  };

  const handleTaskCreated = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    addTask(taskData);
    toast({
      title: "Task created",
      description: "Your new task has been successfully created.",
    });
  };

  const handleTaskUpdated = (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    updateTask(id, updates);
    toast({
      title: "Task updated",
      description: "Your task has been successfully updated.",
    });
  };

  const handleToggleStatus = (id: string) => {
    toggleTaskStatus(id);
    const task = tasks.find(t => t.id === id);
    if (task) {
      const newStatus = task.status === 'not-started' ? 'in-progress' 
        : task.status === 'in-progress' ? 'completed' : 'not-started';
      toast({
        title: "Task status updated",
        description: `Task marked as ${newStatus.replace('-', ' ')}.`,
      });
    }
  };

  return (
    <div className="flex h-screen bg-task-main">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <TaskSidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onNewTask={handleNewTask}
          taskCounts={taskCounts}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-background border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-foreground">
                {getFilterTitle(activeFilter)}
              </h1>
              <span className="text-muted-foreground">
                {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-80 hidden md:block">
                <TaskSearch
                  onSearch={setSearchQuery}
                  placeholder="Search tasks..."
                />
              </div>
              
              <Button
                onClick={handleNewTask}
                className="bg-gradient-primary hover:opacity-90 gap-2"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">New Task</span>
              </Button>
              
              <div className="flex items-center gap-2 text-muted-foreground">
                <User size={20} />
                <span className="hidden sm:inline">John Doe</span>
              </div>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="mt-4 md:hidden">
            <TaskSearch
              onSearch={setSearchQuery}
              placeholder="Search tasks..."
            />
          </div>
        </header>

        {/* Tasks Grid */}
        <main className="flex-1 overflow-auto p-6">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="bg-gradient-primary w-20 h-20 rounded-full flex items-center justify-center mb-4">
                <Plus size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {searchQuery ? 'No matching tasks found' : 'No tasks yet'}
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                {searchQuery 
                  ? 'Try adjusting your search terms or create a new task.'
                  : 'Get started by creating your first task. Stay organized and boost your productivity!'
                }
              </p>
              {!searchQuery && (
                <Button
                  onClick={handleNewTask}
                  className="bg-gradient-primary gap-2"
                >
                  <Plus size={20} />
                  Create Your First Task
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleStatus={handleToggleStatus}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Task Dialog */}
      <TaskDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleTaskCreated}
        onUpdate={handleTaskUpdated}
        task={editingTask}
      />
    </div>
  );
};

export default Index;
