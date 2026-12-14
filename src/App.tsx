import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Lightbulb,
  PencilLine,
  Shuffle,
  X,
} from 'lucide-react';
import { ready, generate, promptFor } from './localModel';
import { topics } from './topics';

const levels = ['Potato', 'Teen', 'Everyday', 'Professional', 'Scholar'];

export default function App() {
  const result = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState<
    Pick<(typeof topics)[number], 'title' | 'answers'>
  >(topics[0]);
  const [available, setAvailable] = useState(false);
  const [progress, setProgress] = useState(0);
  const request = useRef<AbortController>();
  const [compare, setCompare] = useState(false);
  const [promptStatus, setPromptStatus] = useState('');
  useEffect(() => {
    ready().then(setAvailable);
    return () => request.current?.abort();
  }, []);
  const custom = !topics.some((item) => item === topic);
  function cancel() {
    request.current?.abort();
    request.current = undefined;
    setProgress(0);
  }
  async function run() {
    cancel();
    const controller = new AbortController();
    request.current = controller;
    setError('');
    setPromptStatus('');
    const timeout = window.setTimeout(() => controller.abort(), 120000);
    try {
      const next = await generate(query.trim(), controller.signal, setProgress);
      if (request.current === controller && !controller.signal.aborted)
        choose(next);
    } catch {
      if (request.current === controller)
        setError(
          'Couldn’t finish locally. Try a shorter question or copy the prompt.',
        );
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) cancel();
    }
  }
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(promptFor(query.trim()));
      setPromptStatus('Prompt copied. Paste it into your preferred AI chat.');
    } catch {
      setPromptStatus('manual');
    }
  }
  const [query, setQuery] = useState(topics[0].title);
  const [level, setLevel] = useState(2);
  const [error, setError] = useState('');
  const [copy, setCopy] = useState({ text: '', message: '' });
  const answer = topic.answers[level];
  const copied = copy.text === answer && copy.message === 'Copied';

  function choose(next: typeof topic) {
    cancel();
    setPromptStatus('');
    setQuery(next.title);
    setTopic(next);
    if (window.matchMedia('(max-width: 900px)').matches)
      result.current?.focus();
    setError('');
    setCopy({ text: '', message: '' });
  }

  function explain() {
    if (!query.trim() || progress) return;
    if (
      available &&
      !topics.some(
        (item) => item.title.toLowerCase() === query.trim().toLowerCase(),
      )
    ) {
      void run();
      return;
    }
    const matches = topics.filter((item) => item.match.test(query));
    if (matches.length === 1) choose(matches[0]);
    else
      setError(
        matches.length
          ? 'Choose just one topic below.'
          : 'No matching lesson. Copy a five-level prompt to use in an AI chat.',
      );
  }

  async function copyAnswer() {
    try {
      await navigator.clipboard.writeText(answer);
      setCopy({ text: answer, message: 'Copied' });
    } catch {
      setCopy({
        text: answer,
        message: 'Select the explanation and copy it manually.',
      });
    }
  }

  return (
    <>
      <header>
        <a className="brand" href="./">
          <img src="./idea.svg" alt="" />
          ELiD
        </a>
        <a href="https://github.com/whotfishatman/explain-like-i-m-dumb">
          <Github size={19} /> GitHub <ArrowUpRight size={16} />
        </a>
      </header>
      <main>
        <div className="intro">
          <h1>
            Explain like I’m{' '}
            <em>
              dumb<span>.</span>
            </em>
          </h1>
          <p>One idea, five ways to understand it. Pick where to start.</p>
        </div>
        <div className="desk">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              explain();
            }}
          >
            <label htmlFor="question">
              <PencilLine /> What’s on your mind?
            </label>
            <div className="field">
              <textarea
                id="question"
                maxLength={2000}
                placeholder={
                  available
                    ? 'Ask a question or paste a passage…'
                    : 'Search the lessons below…'
                }
                value={query}
                aria-describedby="hint"
                aria-invalid={!!error}
                onChange={(event) => {
                  cancel();
                  setPromptStatus('');
                  setQuery(event.target.value);
                  setError('');
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey))
                    explain();
                }}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear question"
                  onClick={(event) => {
                    cancel();
                    setPromptStatus('');
                    setQuery('');
                    setError('');
                    event.currentTarget.form
                      ?.querySelector('textarea')
                      ?.focus();
                  }}
                >
                  <X size={18} />
                </button>
              )}
            </div>
            {error && <p role="alert">{error}</p>}
            <button className="submit" disabled={!query.trim() || !!progress}>
              {progress
                ? 'Writing level ' + progress + ' of 5…'
                : 'Explain this'}{' '}
              <ArrowRight size={20} />
            </button>
            <div className="tools">
              <span id="hint">
                {available
                  ? 'Custom text uses on-device AI'
                  : 'Built-in lessons only'}{' '}
                · {query.length}/2000
              </span>
              {progress ? (
                <button type="button" onClick={cancel}>
                  Cancel
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!query.trim()}
                  onClick={copyPrompt}
                >
                  Copy prompt
                </button>
              )}
            </div>
            <div role="status">
              {promptStatus === 'manual' ? (
                <textarea
                  readOnly
                  aria-label="Five-level prompt"
                  value={promptFor(query.trim())}
                  onFocus={(e) => e.target.select()}
                />
              ) : (
                promptStatus
              )}
            </div>
            <div className="examples">
              <span>Explore {topics.length} lessons</span>
              <button
                type="button"
                onClick={() => {
                  const others = topics.filter((item) => item !== topic);
                  choose(others[Math.floor(Math.random() * others.length)]);
                }}
              >
                <Shuffle size={15} /> Surprise me
              </button>
            </div>
            <div className="chips">
              {topics.map((item) => (
                <button
                  type="button"
                  key={item.title}
                  aria-pressed={query === item.title}
                  onClick={() => choose(item)}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </form>
          <section ref={result} tabIndex={-1} aria-label="Explanation">
            <div className="row">
              <h2>
                <Lightbulb /> Your explanation
              </h2>
              <button className="copy" onClick={copyAnswer}>
                {copied ? <Check size={16} /> : <Copy size={16} />}{' '}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="levels" role="group" aria-label="Reading level">
              {levels.map((name, index) => (
                <button
                  key={name}
                  aria-pressed={level === index}
                  onClick={() => {
                    setLevel(index);
                    setCopy({ text: '', message: '' });
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="answer">
              <small>
                <BookOpen size={16} /> Level {level + 1} of 5 · {levels[level]}
              </small>
              <h3>{custom ? 'Your question' : topic.title}</h3>
              {custom && (
                <details>
                  <summary>View original text</summary>
                  {topic.title}
                </details>
              )}
              <p>{answer}</p>
            </div>
            <button
              className="compare"
              aria-expanded={compare}
              onClick={() => setCompare(!compare)}
            >
              {compare ? 'Hide other levels' : 'Compare all levels'}{' '}
              <span aria-hidden="true">{compare ? '−' : '+'}</span>
            </button>
            {compare &&
              levels.map((name, index) =>
                index === level ? null : (
                  <div className="extra" key={name}>
                    <small>
                      Level {index + 1} · {name}
                    </small>
                    <p>{topic.answers[index]}</p>
                  </div>
                ),
              )}
            {custom && (
              <p className="notice">
                Generated on this device. Check important details.
              </p>
            )}
            <div role="status">{copy.text === answer && copy.message}</div>
          </section>
        </div>
      </main>
      <footer>
        <span>
          Made by <a href="https://x.com/WhoTFIsHatman">Hatman</a>
        </span>
        <a href="https://medium.com/@whotfishatman">Medium</a>
        <a href="https://buymeacoffee.com/whotfishatman">Buy me a coffee</a>
      </footer>
    </>
  );
}
