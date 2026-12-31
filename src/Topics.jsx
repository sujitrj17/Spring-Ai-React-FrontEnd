import { useEffect, useState } from 'react';

export default function Topics({ version }) {
  const [topics, setTopics] = useState([]);
  const [error, setError] = useState('');

  async function load() {
    const res = await fetch('/topics');
    if (!res.ok) return setError('Could not load topics. Is TopicsController added?');
    setError('');
    setTopics(await res.json());
  }

  async function remove(name) {
    await fetch(`/topics?name=${encodeURIComponent(name)}`, { method: 'DELETE' });
    load();
  }

  useEffect(() => { load(); }, [version]);

  return (
    <>
      <h3>Saved topics</h3>
      {error && <p>{error}</p>}
      {topics.map(t => (
        <p key={t}>{t} <button onClick={() => remove(t)}>Delete</button></p>
      ))}
    </>
  );
}
