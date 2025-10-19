import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import type { TodoResponse, TodoCreate, TodoUpdate } from '../types/todo';
import { X, Save, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

interface TaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  onTaskSaved: () => void;
  editingTask?: TodoResponse | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ isOpen, onClose, onTaskSaved, editingTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 5,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 5,
      });
    }
  }, [editingTask, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Please enter a task title');
      return;
    }

    try {
      setIsSubmitting(true);
      const todoData: TodoCreate = {
        ...formData,
        created_at: new Date().toISOString(),
      };

      if (editingTask) {
        const updateData: TodoUpdate = {
          title: todoData.title,
          description: todoData.description,
          priority: todoData.priority,
        };
        await apiService.updateTodo(editingTask.id, updateData);
        toast.success('Task updated successfully!');
      } else {
        await apiService.createTodo(todoData);
        toast.success('Task created successfully!');
      }

      onTaskSaved();
      onClose();
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to save task';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'priority' ? parseInt(value) : value,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 w-full max-w-md border border-white/20 animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl animate-pulse">
              {editingTask ? <Save className="w-6 h-6 text-white" /> : <Plus className="w-6 h-6 text-white" />}
            </div>
            <h2 className="text-2xl font-bold text-white">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 transform hover:scale-110"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Task Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter task title"
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
              required
            />
          </div>

          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter task description (optional)"
              rows={3}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/15 resize-none"
            />
          </div>

          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Priority
            </label>
            <div className="space-y-2">
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
              >
                <option value={1} className="bg-gray-800">Low (1-2)</option>
                <option value={3} className="bg-gray-800">Medium Low (3-4)</option>
                <option value={5} className="bg-gray-800">Medium (5-6)</option>
                <option value={7} className="bg-gray-800">High (7-8)</option>
                <option value={9} className="bg-gray-800">Very High (9-10)</option>
              </select>
              <div className="text-xs text-white/60">
                {formData.priority >= 7 && '🔴 High Priority'}
                {formData.priority >= 3 && formData.priority < 7 && '🟡 Medium Priority'}
                {formData.priority < 3 && '🟢 Low Priority'}
              </div>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !formData.title.trim()}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  {editingTask ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  {editingTask ? <Save className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                  {editingTask ? 'Update Task' : 'Create Task'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
