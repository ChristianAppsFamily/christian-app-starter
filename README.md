# Christian App Empire: Expo Starter

Reusable starter for every Christian App Empire app. Create a new app with
GitHub's **Use this template** button.

> The full "Start a new app" checklist is added in a later build stage.

## Quick start

```bash
nvm use            # Node 22.18+
npm install
cp .env.example .env
npx expo start
```

## Where things live

- `app.brand.ts`: everything that changes per app (name, ids, colors, icons, links, feature flags)
- `.env`: API keys (see `.env.example`)
- `src/app/`: screens (Expo Router)
- `src/core/`: shared plumbing. Don't edit it per app
- `src/theme/`: colors, fonts, spacing built from `app.brand.ts`

See [CLAUDE.md](./CLAUDE.md) for the full folder rules.
