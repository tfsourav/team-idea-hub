import { useState, useEffect } from 'react';
import type { Idea } from './types';
import IdeaForm from './components/IdeaForm';
import IdeaList from './components/IdeaList';
import { Lightbulb, Sparkles, Shield, Inbox, Star, Trash2 } from 'lucide-react';
import './App.css'; // Add App specific styles here

function App() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [activeTab, setActiveTab] = useState<'submitted' | 'selected' | 'trash'>('submitted');
  const [isAdmin, setIsAdmin] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedIdeas = localStorage.getItem('team-ideas');
    if (savedIdeas) {
      setIdeas(JSON.parse(savedIdeas));
    }
  }, []);

  // Save to local storage when ideas change
  useEffect(() => {
    localStorage.setItem('team-ideas', JSON.stringify(ideas));
  }, [ideas]);

  const handleAddIdea = (newIdea: Idea) => {
    setIdeas([newIdea, ...ideas]);
  };

  const handleVote = (id: string, delta: number) => {
    setIdeas(ideas.map(idea => {
      if (idea.id === id) {
        return { ...idea, votes: idea.votes + delta };
      }
      return idea;
    }).sort((a, b) => b.votes - a.votes)); // Keep sorted by votes
  };

  const handleDelete = (id: string) => {
    setIdeas(ideas.filter(idea => idea.id !== id));
  }

  const handleStatusChange = (id: string, newStatus: 'submitted' | 'selected' | 'trash') => {
    setIdeas(ideas.map(idea => {
      if (idea.id === id) {
        return { ...idea, status: newStatus };
      }
      return idea;
    }));
  };

  const filteredIdeas = ideas.filter(idea => idea.status === activeTab);

  return (
    <div className="app-container">
      <header className="header animate-fade-in">
        <div className="admin-toggle-wrapper">
          <label className="admin-toggle">
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={() => setIsAdmin(!isAdmin)}
            />
            <span className="slider">
              <Shield size={14} className="shield-icon" />
            </span>
          </label>
          <span className={`admin-label ${isAdmin ? 'active' : ''}`}>Admin Mode</span>
        </div>

        <div className="logo-icon">
          <Lightbulb size={48} color="var(--accent-primary)" strokeWidth={1.5} />
          <Sparkles className="sparkle-icon" size={24} color="var(--accent-tertiary)" />
        </div>
        <h1 className="title">
          Team <span>Ideas Hub</span>
        </h1>
        <p className="subtitle">
          Capture, share, and elevate the best concepts from everyone on the team.
        </p>
      </header>

      <main className="main-content">
        <section className="form-section animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <IdeaForm onAddIdea={handleAddIdea} />
        </section>

        <section className="list-section animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="category-tabs">
            <button
              className={`tab-btn ${activeTab === 'submitted' ? 'active' : ''}`}
              onClick={() => setActiveTab('submitted')}
            >
              <Inbox size={18} />
              Submitted
              <span className="count-badge">{ideas.filter(i => i.status === 'submitted').length}</span>
            </button>
            <button
              className={`tab-btn ${activeTab === 'selected' ? 'active' : ''}`}
              onClick={() => setActiveTab('selected')}
            >
              <Star size={18} />
              Selected
              <span className="count-badge">{ideas.filter(i => i.status === 'selected').length}</span>
            </button>
            <button
              className={`tab-btn ${activeTab === 'trash' ? 'active' : ''}`}
              onClick={() => setActiveTab('trash')}
            >
              <Trash2 size={18} />
              Trash
              <span className="count-badge">{ideas.filter(i => i.status === 'trash').length}</span>
            </button>
          </div>

          <div className="list-header">
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Ideas</h2>
          </div>

          <IdeaList
            ideas={filteredIdeas}
            onVote={handleVote}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
            isAdmin={isAdmin}
            activeTab={activeTab}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
