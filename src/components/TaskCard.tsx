import { Task } from '@/types/task';
import { Calendar, Clock, Edit, Trash2, CheckCircle, Circle, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TaskCardProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }: TaskCardProps) => {
  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'bg-priority-high';
      case 'medium': return 'bg-priority-medium';
      case 'low': return 'bg-priority-low';
      default: return 'bg-gray-400';
    }
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle className="text-progress-completed" size={20} />;
      case 'in-progress': return <PlayCircle className="text-progress-in-progress" size={20} />;
      default: return <Circle className="text-progress-not-started" size={20} />;
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed': return 'bg-progress-completed';
      case 'in-progress': return 'bg-progress-in-progress';
      default: return 'bg-progress-not-started';
    }
  };

  const getProgressWidth = (status: Task['status']) => {
    switch (status) {
      case 'completed': return '100%';
      case 'in-progress': return '60%';
      default: return '10%';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-task-card rounded-xl p-6 shadow-card hover:shadow-hover transition-all duration-300 border border-border">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => onToggleStatus(task.id)}>
            {getStatusIcon(task.status)}
          </button>
          <div>
            <h3 className={`font-semibold text-lg ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-card-foreground'}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-muted-foreground text-sm mt-1">{task.description}</p>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            className="h-8 w-8 p-0 hover:bg-accent"
          >
            <Edit size={14} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(task.id)}
            className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 size={14} />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full bg-border rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${getStatusColor(task.status)} transition-all duration-500 rounded-full`}
            style={{ width: getProgressWidth(task.status) }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Priority Badge */}
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`} />
            <span className="text-sm capitalize text-muted-foreground">
              {task.priority} Priority
            </span>
          </div>
          
          {task.dueDate && (
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Calendar size={14} />
              <span>{formatDate(task.dueDate)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <Clock size={12} />
          <span>{formatDate(task.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
};