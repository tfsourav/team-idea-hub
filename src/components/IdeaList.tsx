import React from 'react';
import type { Idea } from '../types';
import IdeaCard from './IdeaCard';

interface IdeaListProps {
    ideas: Idea[];
    onVote: (id: string, delta: number) => void;
    onDelete: (id: string) => void;
    onStatusChange: (id: string, newStatus: 'submitted' | 'selected' | 'trash') => void;
    isAdmin: boolean;
    activeTab: string;
}

const IdeaList: React.FC<IdeaListProps> = ({ ideas, onVote, onDelete, onStatusChange, isAdmin, activeTab }) => {
    if (ideas.length === 0) {
        return (
            <div className="empty-state glass-panel">
                <div className="empty-icon-wrapper">
                    <span className="empty-icon">{activeTab === 'trash' ? '🗑️' : activeTab === 'selected' ? '⭐' : '🌱'}</span>
                </div>
                <h3>No ideas in {activeTab}</h3>
                <p>{activeTab === 'trash' ? 'Your trash is completely empty.' : activeTab === 'selected' ? 'No ideas have been selected yet.' : 'Be the first to plant a seed of innovation for the team!'}</p>
            </div>
        );
    }

    return (
        <div className="idea-grid">
            {ideas.map((idea, index) => (
                <IdeaCard
                    key={idea.id}
                    idea={idea}
                    onVote={onVote}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    isAdmin={isAdmin}
                    index={index}
                />
            ))}
        </div>
    );
};

export default IdeaList;
