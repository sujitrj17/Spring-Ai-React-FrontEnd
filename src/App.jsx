import { useState } from 'react';
import Feature from './Feature.jsx';
import Topics from './Topics.jsx';

const tabs = [
  { label: 'Interview', path: '/ai/interview', param: 'topic', hint: 'Topic, e.g. HashMap' },
  { label: 'Chat', path: '/chat', param: 'message', hint: 'Say something' },
  { label: 'Study topics', path: '/coach', param: 'message', hint: 'Add HashMap to my study list' },
  { label: 'Notes', path: '/rag', param: 'question', hint: 'Ask about notes.txt' },
  { label: 'PDFs', path: '/rag2', param: 'question', hint: 'Ask about your PDFs' }
];
const sessionId = 'web-' + Date.now();

export default function App() {
  const [active, setActive] = useState('/interview');
  const [version, setVersion] = useState(0);

  return (
    <>
      <h2>Java AI Coach</h2>
      <nav>
        {tabs.map(t => (
          <button key={t.path} className={active === t.path ? 'on' : ''} onClick={() => setActive(t.path)}>
            {t.label}
          </button>
        ))}
      </nav>
      {tabs.map(t => (
        <div key={t.path} hidden={active !== t.path}>
          <Feature {...t}
            extra={t.path === '/chat' ? { sessionId } : undefined}
            onDone={t.path === '/coach' ? () => setVersion(v => v + 1) : undefined} />
          {t.path === '/coach' && <Topics version={version} />}
        </div>
      ))}
    </>
  );
}
