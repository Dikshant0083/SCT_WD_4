import { List, Plus, BarChart3, Edit, MessageSquare } from 'lucide-react';
import { TaskFilter } from '@/types/task';

interface TaskSidebarProps {
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  onNewTask: () => void;
  taskCounts: {
    all: number;
    high: number;
    medium: number;
    low: number;
    completed: number;
    pending: number;
  };
}

export const TaskSidebar = ({
  activeFilter,
  onFilterChange,
  onNewTask,
  taskCounts,
}: TaskSidebarProps) => {
  const menuItems = [
    {
      id: 'all' as TaskFilter,
      label: 'Task List',
      icon: List,
      count: taskCounts.all,
    },
    {
      id: 'pending' as TaskFilter,
      label: 'Task Page',
      icon: BarChart3,
      count: taskCounts.pending,
    },
    {
      id: 'high' as TaskFilter,
      label: 'High Priority',
      icon: Edit,
      count: taskCounts.high,
    },
    {
      id: 'medium' as TaskFilter,
      label: 'Medium Priority',
      icon: MessageSquare,
      count: taskCounts.medium,
    },
    {
      id: 'low' as TaskFilter,
      label: 'Low Priority',
      icon: List,
      count: taskCounts.low,
    },
    {
      id: 'completed' as TaskFilter,
      label: 'Completed',
      icon: BarChart3,
      count: taskCounts.completed,
    },
  ];

  return (
    <div className="w-64 bg-task-sidebar h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-task-sidebar-foreground text-xl font-bold mb-8">TASKS</h1>
      </div>

      <nav className="flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeFilter === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onFilterChange(item.id)}
              className={`w-full flex items-center justify-between px-6 py-4 text-left transition-all duration-200 hover:bg-white/10 ${
                isActive ? 'bg-white/20 border-r-4 border-white' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={20} className="text-task-sidebar-foreground" />
                <span className="text-task-sidebar-foreground font-medium">
                  {item.label}
                </span>
              </div>
              {item.count > 0 && (
                <span className="bg-white/20 text-task-sidebar-foreground text-xs px-2 py-1 rounded-full">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-6">
        <button
          onClick={onNewTask}
          className="w-full bg-white/20 hover:bg-white/30 text-task-sidebar-foreground font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          New Task
        </button>
      </div>
    </div>
  );
};