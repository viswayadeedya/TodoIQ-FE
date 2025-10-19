import React, { useState } from 'react';
import { apiService } from '../services/api';
import { Brain, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface ReprioritizeButtonProps {
  onReprioritized: () => void;
  disabled?: boolean;
}

const ReprioritizeButton: React.FC<ReprioritizeButtonProps> = ({ onReprioritized, disabled = false }) => {
  const [isReprioritizing, setIsReprioritizing] = useState(false);

  const handleReprioritize = async () => {
    try {
      setIsReprioritizing(true);
      const reprioritizedTasks = await apiService.reprioritizeTasks();
      toast.success(`AI has re-prioritized ${reprioritizedTasks.length} tasks!`);
      onReprioritized();
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to re-prioritize tasks';
      toast.error(errorMessage);
    } finally {
      setIsReprioritizing(false);
    }
  };

  return (
    <button
      onClick={handleReprioritize}
      disabled={disabled || isReprioritizing}
      className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center space-x-2"
    >
      {isReprioritizing ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>AI is thinking...</span>
        </>
      ) : (
        <>
          <Brain className="w-5 h-5" />
          <span>Re-prioritize Tasks</span>
        </>
      )}
    </button>
  );
};

export default ReprioritizeButton;
