import React, { useState } from 'react';
import { apiService } from '../services/api';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface TaskGeneratorProps {
  onTasksGenerated: () => void;
}

const TaskGenerator: React.FC<TaskGeneratorProps> = ({ onTasksGenerated }) => {
  const [sentence, setSentence] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sentence.trim()) {
      toast.error('Please enter a sentence to generate tasks from');
      return;
    }

    try {
      setIsGenerating(true);
      const generatedTasks = await apiService.generateSubtasks(sentence);
      toast.success(`Generated ${generatedTasks.length} tasks successfully!`);
      setSentence('');
      onTasksGenerated(); // Refresh the task list
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to generate tasks';
      toast.error(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-lg hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center mb-4">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mr-3 animate-pulse">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">AI Task Generator</h3>
          <p className="text-white/80 text-sm">Describe what you want to accomplish</p>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="relative group">
          <textarea
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            placeholder="e.g., 'Plan a birthday party for my daughter' or 'Organize my home office'"
            className="w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 hover:bg-white/15 resize-none"
            rows={3}
            disabled={isGenerating}
          />
        </div>

        <button
          type="submit"
          disabled={isGenerating || !sentence.trim()}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating Tasks...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Generate Tasks
            </>
          )}
        </button>
      </form>

      <div className="mt-4 text-xs text-white/60">
        <p>💡 Tip: Be specific about your goals for better task suggestions</p>
      </div>
    </div>
  );
};

export default TaskGenerator;
