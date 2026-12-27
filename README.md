# CDN Edge Rules

![Angular](https://img.shields.io/badge/Angular-23446c?style=flat-square) ![PrimeNG](https://img.shields.io/badge/PrimeNG-08776e?style=flat-square) ![Bun](https://img.shields.io/badge/Bun-75409a?style=flat-square)

Explore sample CDN rules and rename them in a local editor. Each rule has a route based on its name.

![CDN Edge Rules preview](preview.png)

## Quick start

```sh
bun install --frozen-lockfile
bun run start
```

Open [localhost:4200](http://localhost:4200). Select an active rule, edit its name and press **Save**. Names must produce unique routes. Reloading restores the [sample rules](src/app/utils/EdgeRule.data.ts). Add and delete are placeholders.

Run `bun run build` to create the static bundle.
