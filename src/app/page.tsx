import React from 'react';
import { Play, Rocket, Mic, Keyboard, MoreHorizontal } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl w-full mx-auto">
        <div className="text-xl font-bold text-[#007B8F]">PrepPilotAI</div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-gray-900 transition-colors">Features</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Pricing</a>
          <a href="#" className="hover:text-gray-900 transition-colors">About</a>
        </div>
        <div className="flex items-center space-x-6 text-sm font-medium">
          <a href="#" className="text-[#007B8F] hover:text-[#005f6e] transition-colors">Log In</a>
          <button className="bg-white text-gray-800 px-6 py-2.5 rounded-full shadow-[6px_6px_12px_#d1d9e6,-6px_-6px_12px_#ffffff] hover:shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] transition-shadow duration-300">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center max-w-7xl w-full mx-auto px-8 py-12 lg:py-24 gap-16">
        
        {/* Left Column */}
        <div className="flex-1 flex flex-col items-start space-y-8 z-10">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-[4px_4px_10px_#d1d9e6,-4px_-4px_10px_#ffffff]">
            <Rocket className="w-4 h-4 text-pink-500" />
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Elevate your career</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1]">
            Master Your Next <br />
            <span className="text-[#007B8F]">Interview</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            Practice with hyper-realistic AI mock interviews tailored to your industry. Get instant, actionable feedback and land your dream job with confidence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
            <button className="bg-white text-gray-900 font-semibold px-8 py-4 rounded-xl shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff] hover:shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff] transition-all duration-300">
              Start Practicing Free
            </button>
            <button className="flex items-center space-x-3 text-gray-700 font-medium hover:text-gray-900 transition-colors group">
              <span className="flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-[4px_4px_10px_#d1d9e6,-4px_-4px_10px_#ffffff] group-hover:shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] transition-all duration-300">
                <Play className="w-5 h-5 ml-1" />
              </span>
              <span>See how it works</span>
            </button>
          </div>
        </div>

        {/* Right Column - Floating UI */}
        <div className="flex-1 relative w-full max-w-lg flex justify-center items-center">
          {/* Background Decorative Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full shadow-[20px_20px_60px_#d1d9e6,-20px_-20px_60px_#ffffff] opacity-50"></div>
          
          {/* Pink Gradient Blob */}
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>

          {/* Floating Card */}
          <div className="relative w-full bg-white/90 backdrop-blur-md border border-white/40 rounded-3xl p-6 shadow-[10px_10px_30px_rgba(0,0,0,0.05),-10px_-10px_30px_rgba(255,255,255,0.8)] z-10">
            {/* Card Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-500 font-bold shadow-inner">
                  <span className="text-xl">8</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Technical Interview</h3>
                  <p className="text-xs text-gray-500 font-medium">Senior Frontend Developer</p>
                </div>
              </div>
              <MoreHorizontal className="text-gray-400 w-5 h-5" />
            </div>

            {/* AI Message */}
            <div className="bg-gray-50 rounded-2xl p-5 mb-6 rounded-tl-sm shadow-sm border border-gray-100">
              <p className="text-gray-700 text-sm leading-relaxed">
                "Can you explain the difference between classical inheritance and prototypal inheritance in JavaScript?"
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="flex-1 flex justify-center items-center space-x-2 bg-white text-gray-700 font-medium py-3 rounded-xl shadow-[4px_4px_10px_#d1d9e6,-4px_-4px_10px_#ffffff] hover:shadow-[inset_2px_2px_5px_#d1d9e6,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 text-sm">
                <Mic className="w-4 h-4 text-pink-500" />
                <span>Record Answer</span>
              </button>
              <button className="flex-1 flex justify-center items-center space-x-2 bg-white text-gray-700 font-medium py-3 rounded-xl shadow-[4px_4px_10px_#d1d9e6,-4px_-4px_10px_#ffffff] hover:shadow-[inset_2px_2px_5px_#d1d9e6,inset_-2px_-2px_5px_#ffffff] transition-all duration-300 text-sm">
                <Keyboard className="w-4 h-4 text-gray-500" />
                <span>Type Answer</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Element */}
      <div className="w-full max-w-7xl mx-auto px-8 pb-8">
        <div className="bg-gray-50 rounded-3xl py-16 flex items-center justify-center shadow-inner">
          <span className="text-xl font-bold text-[#007B8F]">PrepPilotAI</span>
        </div>
      </div>
    </div>
  );
}
