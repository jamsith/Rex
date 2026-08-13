import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRecommendation } from '../api/client';
import type { RecommendationType } from '../types/recommendation';

const TYPES: RecommendationType[] = ['MOVIE', 'MUSIC', 'BOOK', 'OTHER'];

export function RecommendationFormPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<RecommendationType>('MOVIE');
  const [creator, setCreator] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await createRecommendation({
        title,
        type,
        creator: creator || undefined,
        notes: notes || undefined,
      });
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create recommendation');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <h2>Add Recommendation</h2>
      <form className="form-grid" onSubmit={(event) => void handleSubmit(event)}>
        <label>
          Title
          <input value={title} onChange={(event) => setTitle(event.target.value)} required />
        </label>
        <label>
          Type
          <select value={type} onChange={(event) => setType(event.target.value as RecommendationType)}>
            {TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label>
          Creator
          <input value={creator} onChange={(event) => setCreator(event.target.value)} />
        </label>
        <label>
          Notes
          <textarea rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <div className="actions">
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}
