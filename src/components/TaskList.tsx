import React, { useState } from 'react';
import { apiService } from '../services/api';
import type { TodoResponse } from '../types/todo';
import { Edit2, Trash2, Check, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

interface TaskListProps {
  tasks: TodoResponse[];
  onTaskUpdate: () => void;
  onEditTask: (task: TodoResponse) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskUpdate, onEditTask }) => {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const getPriorityColor = (priority: number) => {
    if (priority >= 7) return 'text-red-100 bg-gradient-to-r from-red-500 to-pink-500 border-red-400';
    if (priority >= 3) return 'text-yellow-100 bg-gradient-to-r from-yellow-500 to-orange-500 border-yellow-400';
    return 'text-green-100 bg-gradient-to-r from-green-500 to-emerald-500 border-green-400';
  };

  const getPriorityLabel = (priority: number) => {
    if (priority >= 7) return 'High';
    if (priority >= 3) return 'Medium';
    return 'Low';
  };

  const getPriorityIcon = (priority: number) => {
    if (priority >= 7) return <AlertCircle className="w-4 h-4" />;
    if (priority >= 3) return <Clock className="w-4 h-4" />;
    return <CheckCircle className="w-4 h-4" />;
  };

  const handleDelete = async (id: number) => {
    try {
      setDeletingId(id);
      await apiService.deleteTodo(id);
      toast.success('Task deleted successfully!');
      onTaskUpdate();
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to delete task';
      toast.error(errorMessage);
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleComplete = async (task: TodoResponse) => {
    try {
      await apiService.updateTodo(task.id, {
        completed: !task.completed,
      });
      toast.success(`Task marked as ${!task.completed ? 'completed' : 'incomplete'}!`);
      onTaskUpdate();
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to update task';
      toast.error(errorMessage);
    }
  };

  // Sort tasks by priority (highest first), then by creation date
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
  });

  if (tasks.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 shadow-lg text-center">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4 animate-bounce">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No tasks yet</h3>
          <p className="text-white/80 mb-4">Create your first task or use AI to generate some!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">Your Tasks</h2>
        <div className="text-white/80 text-sm bg-white/10 px-3 py-1 rounded-full">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="space-y-3">
        {sortedTasks.map((task, index) => (
          <div
            key={task.id}
            className={`bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 shadow-lg transition-all duration-300 hover:bg-white/15 hover:shadow-xl transform hover:scale-105 ${
              task.completed ? 'opacity-60' : ''
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <button
                  onClick={() => handleToggleComplete(task)}
                  className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                    task.completed
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-400 text-white shadow-lg'
                      : 'border-white/40 hover:border-white/60 hover:bg-white/10'
                  }`}
                >
                  {task.completed && <Check className="w-3 h-3" />}
                </button>

                <div className="flex-1 min-w-0">
                  <h3 className={`text-white font-semibold text-lg ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className={`text-white/80 text-sm mt-1 ${task.completed ? 'line-through' : ''}`}>
                      {task.description}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-3 mt-3">
                    <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold border shadow-lg ${getPriorityColor(task.priority)}`}>
                      {getPriorityIcon(task.priority)}
                      <span>{getPriorityLabel(task.priority)}</span>
                    </div>
                    
                    <div className="text-white/60 text-xs bg-white/10 px-2 py-1 rounded-full">
                      {new Date(task.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => onEditTask(task)}
                  className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 transform hover:scale-110"
                  title="Edit task"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => handleDelete(task.id)}
                  disabled={deletingId === task.id}
                  className="p-2 text-white/60 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-all duration-300 transform hover:scale-110 disabled:opacity-50"
                  title="Delete task"
                >
                  {deletingId === task.id ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
