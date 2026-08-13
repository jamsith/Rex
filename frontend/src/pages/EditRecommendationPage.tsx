import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getRecommendation, updateRecommendation } from '../api/client';
import type { RecommendationType } from '../types/recommendation';

const TYPES: RecommendationType[] = ['MOVIE', 'MUSIC', 'BOOK', 'OTHER'];

export function EditRecommendationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [type, setType] = useState<RecommendationType>('MOVIE');
  const [creator, setCreator] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    getRecommendation(id)
      .then((item) => {
        setTitle(item.title);
        setType(item.type);
        setCreator(item.creator ?? '');
        setNotes(item.notes ?? '');
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!id) {
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await updateRecommendation(id, {
        title,
        type,
        creator: creator || undefined,
        notes: notes || undefined,
      });
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update recommendation');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="card">Loading recommendation...</div>;
  }

  return (
    <div className="card">
      <h2>Edit Recommendation</h2>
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
            {submitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
