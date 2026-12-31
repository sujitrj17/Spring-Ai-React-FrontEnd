// Accepts plain text, plain JSON, {data, info} JSON and NDJSON streams.
export async function ask(url, onUpdate) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}, check the Spring Boot console`);
  const type = res.headers.get('content-type') || '';

  if (type.includes('application/json')) {
    const body = await res.json();
    const data = body.data ?? (body.question ? body : body.answer) ?? body;
    onUpdate({ text: format(data, body.sources), info: body.info });
    return;
  }

  const ndjson = type.includes('ndjson');
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let text = '', buffer = '', info;

  for (;;) {
    const { value = '', done } = await reader.read();
    if (ndjson) {
      buffer += done ? value + '\n' : value;
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines.filter(l => l.trim())) {
        const part = JSON.parse(line);
        text += part.text;
        info = part.info ?? info;
      }
    } else {
      text += value;
    }
    onUpdate({ text, info });
    if (done) return;
  }
}

function format(data, sources) {
  let text = typeof data === 'string' ? data
    : `Q: ${data.question}\n\nA: ${data.answer}\n\nFollow-ups:\n- ${[data.followup1, data.followup2].filter(Boolean).join('\n- ')}`;
  if (sources?.length) text += '\n\nSources:\n' + sources.join('\n');
  return text;
}
