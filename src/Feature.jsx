import { useState } from 'react';
import { ask } from './api.js';

export default function Feature({ path, param, hint, extra, onDone }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState({ text: '' });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setResult({ text: 'Thinking...' });
    try {
      await ask(`${path}?${new URLSearchParams({ [param]: input, ...extra })}`, setResult);
      onDone?.();
    } catch (err) {
      setResult({ text: err.message });
    }
    setBusy(false);
  }

  const { text, info } = result;
  return (
    <>
      <form onSubmit={submit}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder={hint} required />
        <button disabled={busy}>Ask</button>
      </form>
      <div className="out">{text}</div>
      {info && (
        <small>
          {info.model} · {(info.ms / 1000).toFixed(1)} s · {info.promptTokens} prompt tokens · {info.outputTokens} output tokens
        </small>
      )}
    </>
  );
}
