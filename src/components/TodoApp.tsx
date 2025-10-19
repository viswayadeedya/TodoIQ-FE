import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import type { TodoResponse } from '../types/todo';
import { LogOut, Plus, CheckSquare, Brain } from 'lucide-react';
import TaskGenerator from './TaskGenerator';
import TaskList from './TaskList';
import ReprioritizeButton from './ReprioritizeButton';
import TaskForm from './TaskForm';
import toast from 'react-hot-toast';

const TodoApp: React.FC = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<TodoResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TodoResponse | null>(null);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const fetchedTasks = await apiService.getTodos();
      setTasks(fetchedTasks);
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to fetch tasks';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskUpdate = () => {
    fetchTasks();
  };

  const handleEditTask = (task: TodoResponse) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleCloseTaskForm = () => {
    setIsTaskFormOpen(false);
    setEditingTask(null);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsTaskFormOpen(true);
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const highPriorityTasks = tasks.filter(task => task.priority >= 7).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/5 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white/10 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-white/5 rounded-full animate-pulse delay-700"></div>
      </div>

      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl animate-pulse">
                <CheckSquare className="w-6 h-6 text-white" />
              </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white">TodoIQ</h1>
                    <p className="text-white/80 text-sm">Smarter to-do app powered by AI</p>
                  </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white font-medium text-sm">{user?.email}</p>
                <p className="text-white/70 text-xs">
                  {completedTasks}/{totalTasks} completed
                </p>
              </div>
              <button
                onClick={logout}
                className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Task Generator */}
          <div className="lg:col-span-1">
            <TaskGenerator onTasksGenerated={handleTaskUpdate} />
          </div>

          {/* Right Column - Task Management */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 shadow-lg hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg animate-pulse">
                    <CheckSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">Total Tasks</p>
                    <p className="text-2xl font-bold text-white">{totalTasks}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 shadow-lg hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg animate-pulse">
                    <CheckSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">Completed</p>
                    <p className="text-2xl font-bold text-white">{completedTasks}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 shadow-lg hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg animate-pulse">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">High Priority</p>
                    <p className="text-2xl font-bold text-white">{highPriorityTasks}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleCreateTask}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Task Manually</span>
              </button>

              <ReprioritizeButton 
                onReprioritized={handleTaskUpdate} 
                disabled={tasks.length === 0}
              />
            </div>

            {/* Task List */}
            {isLoading ? (
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20 shadow-lg">
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-white/30 border-t-white"></div>
                  <span className="ml-3 text-white">Loading tasks...</span>
                </div>
              </div>
            ) : (
              <TaskList 
                tasks={tasks} 
                onTaskUpdate={handleTaskUpdate} 
                onEditTask={handleEditTask}
              />
            )}
          </div>
        </div>
      </main>

      {/* Task Form Modal */}
      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={handleCloseTaskForm}
        onTaskSaved={handleTaskUpdate}
        editingTask={editingTask}
      />
    </div>
  );
};

export default TodoApp;
