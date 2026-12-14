# Explain Like I'm Dumb

Explore eight lessons at five reading levels. Choose a topic, switch levels or expand **Compare all levels**. Ctrl or Cmd + Enter submits the question.

![Desktop preview](docs/preview.png)

[Mobile preview](docs/mobile.png)

## Custom questions

If the browser reports an already available LanguageModel via the Prompt API, enter a question or passage up to 2,000 characters. The app generates five answers locally. Cancel or edit the question to stop. The app never requests a model download or sends questions to a server. Generated answers can be inaccurate.

Without a ready model, keyword search selects built-in lessons. **Copy prompt** prepares the question with all five reading instructions for manual use in an AI chat. Pasting into an external service shares that text with the service.

## Development

Run `npm ci` and `npm run dev`. Check changes with `npm run lint`, `npx tsc -b` and `npm run build`. Edit lessons in `src/topics.ts` and local inference in `src/localModel.ts`.
