import { useRef, useState } from 'react';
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
import { topics } from './topics';

const levels = ['Potato', 'Teen', 'Everyday', 'Professional', 'Scholar'];

export default function App() {
  const result = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState(topics[0]);
  const [query, setQuery] = useState(topics[0].title);
  const [level, setLevel] = useState(2);
  const [error, setError] = useState('');
  const [copy, setCopy] = useState({ text: '', message: '' });
  const answer = topic.answers[level];
  const copied = copy.text === answer && copy.message === 'Copied';

  function choose(next: typeof topic) {
    setQuery(next.title);
    setTopic(next);
    if (window.matchMedia('(max-width: 900px)').matches)
      result.current?.focus();
    setError('');
    setCopy({ text: '', message: '' });
  }

  function explain() {
    const matches = topics.filter((item) => item.match.test(query));
    if (matches.length === 1) choose(matches[0]);
    else
      setError(
        matches.length
          ? 'Choose just one topic below.'
          : 'This demo covers the four topics below. Pick one to try it.',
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
                placeholder="Ask about a topic below…"
                value={query}
                aria-describedby="hint"
                aria-invalid={!!error}
                onChange={(event) => {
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
            <button className="submit" disabled={!query.trim()}>
              Explain this <ArrowRight size={20} />
            </button>
            <div className="examples">
              <span id="hint">Demo topics</span>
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
              <h3>{topic.title}</h3>
              <p>{answer}</p>
            </div>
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
