import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteRecommendation, listRecommendations } from '../api/client';
import type { Recommendation } from '../types/recommendation';

export function LibraryPage() {
  const [items, setItems] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listRecommendations()
      .then(setItems)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!window.confirm('Delete this recommendation?')) {
      return;
    }

    try {
      await deleteRecommendation(id);
      setItems((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete recommendation');
    }
  }

  if (loading) {
    return <div className="card">Loading your library...</div>;
  }

  return (
    <div className="card">
      <h2>Your Library</h2>
      {error && <p className="error">{error}</p>}
      {items.length === 0 ? (
        <p className="empty-state">No recommendations yet. Add your first one.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Creator</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>
                  <span className="badge">{item.type}</span>
                </td>
                <td>{item.creator || '—'}</td>
                <td>{item.notes || '—'}</td>
                <td className="actions">
                  <Link to={`/recommendations/${item.id}/edit`}>Edit</Link>
                  <button className="btn danger" type="button" onClick={() => void handleDelete(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
