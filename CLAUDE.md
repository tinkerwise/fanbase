# Fanbase: guidance for contributors and AI assistants

## Inclusive language (site-wide rule)

All copy on the site must be free of biased or assumptive language. This
covers page text, prompts and quizzes (for example "Your Take" on Hardball),
banners, explainers, tooltips, generated or templated strings in
`src/scripts/`, and data files such as `public/*.json` and
`src/data/front-office/*.json`.

- Don't assume gender. When the subject is a generic owner, player, GM,
  scout, fan or anyone else, use "they/them", repeat the noun, or rephrase.
  Write "If an owner can afford a star, they should be free to pay that
  player any amount", not "he should be free to pay him".
- Don't assume race, ethnicity, nationality, age, disability, religion or
  any other trait, and avoid stereotypes tied to them.
- Prefer neutral titles in our own wording ("spokesperson", "chair") unless
  quoting an official title.
- Real, named people keep their own pronouns, and direct quotes stay word
  for word.
- League terms of art (for example "40-man roster", "26-man roster") stay
  as MLB uses them.

Before opening a PR that changes copy, search the diff for he/him/his,
she/her and other gendered words, and rewrite any that refer to a generic
person.

## Build and deploy

- `npm run build` writes `dist/`; rebuild and commit `dist/` with source
  changes.
- Deploys run on Brian's Mac with `npm run deploy`.
