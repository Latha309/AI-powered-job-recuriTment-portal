import { useState } from 'react';
import { Upload, FileText, CheckCircle, Bot } from 'lucide-react';

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function CandidateDashboard() {
  const { user } = useContext(AuthContext);
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [skills, setSkills] = useState([]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return;
    setAnalyzing(true);
    // Simulate AI parsing delay
    setTimeout(() => {
      setAnalyzing(false);
      setSkills(['React.js', 'Node.js', 'Machine Learning', 'Python', 'System Design']);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Candidate Portal {user ? `\u2013 ${user.name || ''}` : ''}
        </h1>
        <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium">
          <CheckCircle className="h-4 w-4" />
          <span>Profile Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Resume & Skills */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-500" /> Upload Resume
            </h2>
            
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <label htmlFor="file-upload" className="cursor-pointer font-medium text-blue-600 hover:text-blue-500">
                    <span>Upload a file</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={(e) => setFile(e.target.files[0])} accept=".pdf,.doc,.docx" />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">PDF, DOCX up to 10MB</p>
                {file && <div className="mt-4 text-sm font-medium text-indigo-600">{file.name}</div>}
              </div>
              <button
                type="submit"
                disabled={!file || analyzing}
                className="w-full py-3 px-4 rounded-xl text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800 font-medium transition-colors"
              >
                {analyzing ? 'AI is analyzing your resume...' : 'Parse with AI Profile Matching'}
              </button>
            </form>
          </div>

          {skills.length > 0 && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 animate-fade-in-up">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Extracted Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-800">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Chatbot Placeholder */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 h-[600px] flex flex-col">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center bg-gray-50 dark:bg-gray-800/50 rounded-t-2xl">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
                <p className="text-xs text-green-500">Online</p>
              </div>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-2xl rounded-tl-none text-sm text-gray-800 dark:text-gray-200">
                  Hello! I'm your AI screening assistant. Upload your resume and I'll ask you a few initial questions to match you with top roles.
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 dark:border-gray-800 relative">
              <input
                type="text"
                placeholder="Type your message..."
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 dark:text-white placeholder-gray-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
