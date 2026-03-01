import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Idea } from '../types';
import { PlusCircle } from 'lucide-react';

interface IdeaFormProps {
    onAddIdea: (idea: Idea) => void;
}

const IdeaForm: React.FC<IdeaFormProps> = ({ onAddIdea }) => {
    const [authorName, setAuthorName] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!authorName.trim() || !title.trim() || !description.trim()) return;

        setIsSubmitting(true);

        // Simulate a slight delay for animation
        setTimeout(() => {
            const newIdea: Idea = {
                id: uuidv4(),
                authorName: authorName.trim(),
                title: title.trim(),
                description: description.trim(),
                createdAt: Date.now(),
                votes: 1, // Start with 1 vote (self)
                status: 'submitted',
            };

            onAddIdea(newIdea);
            setAuthorName('');
            setTitle('');
            setDescription('');
            setIsSubmitting(false);
        }, 400);
    };

    return (
        <div className="glass-panel form-container">
            <h3>Got a Brilliant Idea?</h3>
            <p>Share it with the team and watch it grow.</p>

            <form onSubmit={handleSubmit} className="idea-form">
                <div className="input-group">
                    <label htmlFor="authorName">Your Name</label>
                    <input
                        type="text"
                        id="authorName"
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="Jane Doe"
                        required
                        className="input-field"
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="title">Idea Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="E.g., Dark Mode for the Admin Dashboard"
                        required
                        className="input-field"
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="description">Details & Benefits</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe your idea in detail..."
                        required
                        rows={4}
                        className="input-field textarea-field"
                    />
                </div>

                <button
                    type="submit"
                    className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                    disabled={!authorName.trim() || !title.trim() || !description.trim() || isSubmitting}
                >
                    {isSubmitting ? (
                        <span className="spinner"></span>
                    ) : (
                        <>
                            <PlusCircle size={20} />
                            Submit Idea
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default IdeaForm;
