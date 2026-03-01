import React, { useState } from 'react';
import type { Idea } from '../types';
import { ChevronUp, ChevronDown, Trash2, Calendar, User, CheckCircle, RefreshCcw } from 'lucide-react';

interface IdeaCardProps {
    idea: Idea;
    onVote: (id: string, delta: number) => void;
    onDelete: (id: string) => void;
    onStatusChange: (id: string, newStatus: 'submitted' | 'selected' | 'trash') => void;
    isAdmin: boolean;
    index: number;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onVote, onDelete, onStatusChange, isAdmin, index }) => {
    const [voteStatus, setVoteStatus] = useState<'up' | 'down' | null>(null);

    const handleUpvote = () => {
        if (voteStatus === 'up') {
            onVote(idea.id, -1);
            setVoteStatus(null);
        } else {
            onVote(idea.id, voteStatus === 'down' ? 2 : 1);
            setVoteStatus('up');
        }
    };

    const handleDownvote = () => {
        if (voteStatus === 'down') {
            onVote(idea.id, 1);
            setVoteStatus(null);
        } else {
            onVote(idea.id, voteStatus === 'up' ? -2 : -1);
            setVoteStatus('down');
        }
    };

    const formattedDate = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).format(new Date(idea.createdAt));

    // Determine an accent color based on the index or somewhat randomly
    const colors = [
        'var(--accent-primary)',
        'var(--accent-secondary)',
        'var(--accent-tertiary)',
        '#3b82f6', // blue
        '#f59e0b', // amber
        '#10b981', // emerald
    ];
    const cardColor = colors[index % colors.length];

    return (
        <div className="idea-card glass-panel animate-fade-in" style={{ animationDelay: `${0.1 * (index % 5)}s` }}>
            <div className="card-accent" style={{ backgroundColor: cardColor }}></div>

            <div className="card-content">
                <h3 className="card-title">
                    {idea.title}
                    {idea.status === 'selected' && <span className="status-badge selected">Selected</span>}
                </h3>
                <p className="card-description">{idea.description}</p>

                <div className="card-meta">
                    <span className="meta-item">
                        <User size={14} />
                        {idea.authorName}
                    </span>
                    <span className="meta-item">
                        <Calendar size={14} />
                        {formattedDate}
                    </span>
                </div>
            </div>

            <div className="card-actions">
                <div className="vote-section">
                    <button
                        className={`vote-btn upvote ${voteStatus === 'up' ? 'active' : ''}`}
                        onClick={handleUpvote}
                        aria-label="Upvote"
                    >
                        <ChevronUp size={20} />
                    </button>

                    <span className={`vote-count ${voteStatus === 'up' ? 'text-success' : voteStatus === 'down' ? 'text-error' : ''}`}>
                        {idea.votes}
                    </span>

                    <button
                        className={`vote-btn downvote ${voteStatus === 'down' ? 'active' : ''}`}
                        onClick={handleDownvote}
                        aria-label="Downvote"
                    >
                        <ChevronDown size={20} />
                    </button>
                </div>

                <div className="action-buttons">
                    {isAdmin && (
                        <div className="admin-actions">
                            {idea.status === 'submitted' && (
                                <>
                                    <button className="admin-btn approve" onClick={() => onStatusChange(idea.id, 'selected')} title="Select Idea">
                                        <CheckCircle size={16} />
                                    </button>
                                    <button className="admin-btn reject" onClick={() => onStatusChange(idea.id, 'trash')} title="Move to Trash">
                                        <Trash2 size={16} />
                                    </button>
                                </>
                            )}
                            {idea.status === 'selected' && (
                                <button className="admin-btn reject" onClick={() => onStatusChange(idea.id, 'trash')} title="Move to Trash">
                                    <Trash2 size={16} />
                                </button>
                            )}
                            {idea.status === 'trash' && (
                                <button className="admin-btn restore" onClick={() => onStatusChange(idea.id, 'submitted')} title="Restore Idea">
                                    <RefreshCcw size={16} />
                                </button>
                            )}
                        </div>
                    )}

                    <button
                        className="delete-btn"
                        onClick={() => {
                            if (idea.status === 'trash' || !isAdmin) {
                                // Anyone can delete their own in submitted (simplified), but in trash it's permanent
                                onDelete(idea.id);
                            } else {
                                onStatusChange(idea.id, 'trash');
                            }
                        }}
                        aria-label={idea.status === 'trash' ? "Permanently Delete" : "Move to Trash"}
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default IdeaCard;
