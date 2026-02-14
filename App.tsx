
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import PollCreator from './components/PollCreator';
import PollRoom from './components/PollRoom';
import FairnessNotes from './components/FairnessNotes';
import { LayoutGrid, Vote, ShieldCheck, ChevronRight } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
            <Vote size={20} />
          </div>
          <span className="tracking-tight">PollSync</span>
        </Link>
        <div className="flex gap-4 items-center">
          <Link to="/fairness" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors flex items-center gap-1">
            <ShieldCheck size={16} />
            <span className="hidden sm:inline">How It Works</span>
          </Link>
          <Link to="/" className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-100">
            Create Poll
          </Link>
        </div>
      </div>
    </nav>
  );
};

const HomePage = () => {
  return (
    <div className="space-y-12">
      <section className="text-center space-y-4 pt-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Get <span className="text-indigo-600">Everyone's Opinion</span> Fast
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Make decisions together with real-time polls. Perfect for teams, friends, classrooms, or any group that needs to vote on something quickly.
        </p>
      </section>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
            <LayoutGrid size={24} />
          </div>
          <h3 className="font-bold text-lg mb-2">Quick Setup</h3>
          <p className="text-slate-500 text-sm">No signup needed. Create a poll in seconds and share the link with anyone.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4">
            <Vote size={24} />
          </div>
          <h3 className="font-bold text-lg mb-2">Live Results</h3>
          <p className="text-slate-500 text-sm">Watch votes come in instantly. Everyone sees the same results in real-time.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-bold text-lg mb-2">One Vote Each</h3>
          <p className="text-slate-500 text-sm">Simple protection to keep voting fair - one person, one vote.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8">
        <PollCreator />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <div className="min-h-screen pb-20">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 mt-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/poll/:pollId" element={<PollRoom />} />
            <Route path="/fairness" element={<FairnessNotes />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
