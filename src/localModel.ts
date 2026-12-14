import type { Topic } from './topics';

interface Session {
  prompt(input: string, options: { signal: AbortSignal }): Promise<string>;
  destroy(): void;
}
interface Model {
  availability(): Promise<string>;
  create(options: { signal: AbortSignal }): Promise<Session>;
}
const model = (window as Window & { LanguageModel?: Model }).LanguageModel;

export async function ready() {
  try {
    return (await model?.availability()) === 'available';
  } catch {
    return false;
  }
}

const styles = [
  'Potato: one short sentence using familiar words',
  'Teen: a concrete analogy in two sentences',
  'Everyday: plain language with a practical example',
  'Professional: mechanisms, terminology and tradeoffs',
  'Scholar: precise technical reasoning and assumptions',
];

export function promptFor(text: string, instructions = styles.join('\n')) {
  return (
    'Explain the question or passage below in English. Use plain text and at most 70 words per level. State any uncertainty.\n' +
    instructions +
    '\n\n' +
    text
  );
}

export async function generate(
  text: string,
  signal: AbortSignal,
  progress: (n: number) => void,
) {
  if (!model) throw new Error('Unavailable');
  async function one(style: string, index: number) {
    signal.throwIfAborted();
    progress(index + 1);
    const session = await model!.create({ signal });
    try {
      const answer = (
        await session.prompt(
          promptFor(text, 'Only give this level, without a heading: ' + style),
          { signal },
        )
      ).trim();
      if (!answer) throw new Error('Empty answer');
      return answer;
    } finally {
      session.destroy();
    }
  }
  const answers: Topic['answers'] = [
    await one(styles[0], 0),
    await one(styles[1], 1),
    await one(styles[2], 2),
    await one(styles[3], 3),
    await one(styles[4], 4),
  ];
  return { title: text, answers };
}
