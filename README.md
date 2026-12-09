# Character Forge

A guided character builder for three tabletop RPGs, built as a Module Federation app and deployed with [Zephyr Cloud](https://zephyr-cloud.io).

I play and run these games, so the domain was the easy part. It also happens to split well: every game system has its own rules and nothing in common with the others except "at the end you have a character".

- **Mausritter**: mostly rolled. Attributes, background from the HP/pips table, starting gear, details.
- **Cosmere RPG** (Stormlight): point allocation. Ancestry, cultures, path, attributes, skills, a talent, a starting kit.
- **Fifth Edition** (SRD 5.2, the 2024 rules): choice driven. Fighter, Rogue or Wizard, background, species, ability scores, skills.

All three are level 1 only and enforce the creation rules: you can't leave a step while it is invalid.

## How it is split

```
apps/host         shell: system picker, saved characters, sheet view      :3000
apps/dnd          remote, exposes ./Builder                               :3001
apps/cosmere      remote, exposes ./Builder                               :3002
apps/mausritter   remote, exposes ./Builder                               :3003
apps/ui           remote, exposes ./kit (stepper, fields, sheet, styles)  :3004
packages/contract shared types and dice helpers
```

The host knows which systems exist and where to load them from, and nothing about their rules. Each builder exposes one component with the same props:

```ts
type BuilderProps = {
  onComplete: (character: Character) => void
  onCancel: () => void
}
```

A remote runs its own wizard, owns its rules and data, and hands back a `Character` whose sections are already formatted for display. The host stores it in `localStorage` and renders it with a generic sheet. That is the whole contract, and it is why a system can be changed and redeployed without touching the host.

The UI kit is a remote too. The host and the three builders all import `ui/kit`, so the components and the stylesheet are downloaded once, from one deployment, and a change to the kit reaches every app without rebuilding any of them. For types and for the host's tests the same `ui/kit` specifier resolves to the workspace package; only the bundler treats it as a remote.

If a builder fails to load, the host says so and offers to reload the page; the other systems keep working. A reload rather than a retry because the federation runtime remembers a remote that failed, and importing it again in the same page returns an empty module. The kit is different: everything depends on it, so if it cannot be loaded the host only shows a plain message asking to reload.

## Running it

Node 22+ and pnpm.

```bash
pnpm install
pnpm dev          # all five apps
```

Or one builder on its own, which is how I worked on them most of the time. Each one has a small harness page that mounts its builder and prints the finished sheet. It needs the kit running next to it:

```bash
pnpm --filter ui dev
```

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
  "mausritter": "workspace:*",
  "ui": "workspace:*"
}
```

Each builder declares `ui` the same way. Zephyr looks the remotes up when an app is built, so they have to exist first. `pnpm build:all` builds the kit, the three builders and then the host, in that order.

What gets written into the build is not a fixed version but the remote's address for the current git branch, which always serves that branch's newest deploy, so a feature branch gets its own set of apps wired to each other, and `main` keeps its own. After the first deploy the order stops mattering: redeploying one remote is enough, and the host picks it up on the next page load.

## What is not here

- Levelling up, multiclassing, spells, full talent trees, shopping for gear.
- Accounts or a backend. Characters live in the browser.
- Level 1 class features in Fifth Edition that need more choices: the Rogue's Expertise, Weapon Mastery, Fighting Style, spells. Also Human's extra origin feat, and armor: the sheet shows unarmored AC.

## Credits and licences

The code is MIT licensed, see `LICENSE`. The game content is not mine:

- This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.
- Mausritter is by Isaac Williams, published by Losing Games. The names and tables used here come from the Mausritter SRD (https://mausritter.com/srd/), licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). This is an independent project and is not affiliated with Losing Games.
- Cosmere RPG is by Brotherwise Games, based on the works of Brandon Sanderson and Dragonsteel Entertainment. This is an unofficial fan project, not affiliated with or endorsed by either. Only names and numbers needed to build a character are included, no rules text.
