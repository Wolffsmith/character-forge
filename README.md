# Character Forge

A guided character builder for three tabletop RPGs, built as a Module Federation app and deployed with [Zephyr Cloud](https://zephyr-cloud.io).

I play and run these games, so the domain was the easy part. It also happens to split well: every game system has its own rules and nothing in common with the others except "at the end you have a character".

- **Mausritter**: mostly rolled. Attributes, background from the HP/pips table, starting gear, details.
- **Cosmere RPG** (Stormlight): point allocation. Ancestry, cultures, path, attributes, skills, a talent, a starting kit.
- **D&D 2024** (SRD 5.2): choice driven. Fighter, Rogue or Wizard, background, species, ability scores, skills.

All three are level 1 only and enforce the creation rules: you can't leave a step while it is invalid.

## How it is split

```
apps/host         shell: system picker, saved characters, sheet view      :3000
apps/dnd          remote, exposes ./Builder                               :3001
apps/cosmere      remote, exposes ./Builder                               :3002
apps/mausritter   remote, exposes ./Builder                               :3003
packages/contract shared types and dice helpers
packages/ui       stepper, form fields, sheet
```

The host knows nothing about any game. Each remote exposes one component with the same props:

```ts
type BuilderProps = {
  onComplete: (character: Character) => void
  onCancel: () => void
}
```

A remote runs its own wizard, owns its rules and data, and hands back a `Character` whose sections are already formatted for display. The host stores it in `localStorage` and renders it with a generic sheet. That is the whole contract, and it is why a system can be changed and redeployed without touching the host.

If a remote fails to load, the host says so and offers a retry; the other systems keep working.

## Running it

Node 22+ and pnpm.

```bash
pnpm install
pnpm dev          # all four apps
```

Or one remote on its own, which is how I worked on them most of the time. Each remote has a small harness page that mounts its builder and prints the finished sheet:

```bash
pnpm --filter mausritter dev
```

```bash
pnpm test
pnpm typecheck
```

The rules for each system are plain functions under `src/rules`, with the tests next to them.

## Deploying

Every app's `rsbuild.config.ts` ends with `withZephyr()`, so a build is a deploy: Zephyr uploads the output and prints a URL for that version.

```bash
pnpm --filter mausritter build
```

The host does not hard-code where its remotes live. In development the `remotes` map points at the localhost ports above. On build, Zephyr reads `zephyr:dependencies` from the host's `package.json` and rewrites each remote to its deployed app:

```json
"zephyr:dependencies": {
  "dnd": "workspace:*",
  "cosmere": "workspace:*",
  "mausritter": "workspace:*"
}
```

Because the host resolves remotes at build time, the remotes have to exist first. `pnpm build:all` builds the three remotes and then the host, in that order.

## What is not here

- Levelling up, multiclassing, spells, full talent trees, shopping for gear.
- Accounts or a backend. Characters live in the browser.
- Human's extra origin feat in D&D, and armour: the sheet shows unarmored AC.

## Credits and licences

The code is MIT licensed, see `LICENSE`. The game content is not mine:

- This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.
- Mausritter is by Isaac Williams, published by Losing Games. The names and tables used here come from the Mausritter SRD, licensed under CC BY 4.0. This is an independent project and is not affiliated with Losing Games.
- Cosmere RPG is by Brotherwise Games, based on the works of Brandon Sanderson and Dragonsteel Entertainment. This is an unofficial fan project, not affiliated with or endorsed by either. Only names and numbers needed to build a character are included, no rules text.
