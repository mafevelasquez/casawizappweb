# Website brief

**Problem.** In most homes one person remembers what needs doing, buying and paying. Everyone else has to ask.

**Audience.** The person carrying that load in a home of two or more, in English or Spanish. Not for: people living alone who want a personal to-do app, or anyone who needs bank sync.

**Positioning.** For families whose household runs on one person's memory, Casawiz is a shared home organizer that shows everyone what needs doing and who is doing it. Unlike a group chat, a paper list or separate apps, tasks, money, projects, shopping and recipes are in one place.

**Core promise.** Running the house shouldn't live in one person's head.

| Pillar | Proof on the page |
|---|---|
| Everyone sees who does what | Tasks screenshot |
| Dinner turns into a shopping list | Recipe and shopping screenshots |
| A budget for people who never kept one | Budget screenshot |

**Goal and action.** One action: open Casawiz. Until sign-ups open, the demo (`/demo/`) is what visitors can use; it is always labelled as a demo.

## Requirements

- Visitors learn what it is, who it is for and how to get in without scrolling.
- The sign-up wording matches the app's real mode (`SIGNUPS` in `src/config.ts`).
- English and Spanish have the same content. WCAG 2.2 AA. No sideways scrolling from 320 px.

**Out of scope for now.** Blog, pricing, testimonials, waitlist form, analytics.

## Claims to avoid until they are true

- Testimonials, user counts or ratings: there are none yet.
- Price or "free": not decided.
- Recipe import from links, AI task suggestions, AI budget analysis: depend on server settings.
- Bank sync, reminders, offline use, app-store apps: do not exist.

## Measuring

Nothing is tracked today, so there is no baseline. Before spending on promotion, choose a cookie-free analytics tool and measure:

- **Primary:** share of visitors who click the main button.
- **Then, in the app:** new households, and households with two or more active members a week.
- **Guardrail:** visitors who click but cannot sign up. If this is high, invite-only is the bottleneck, not the page.

## First headline test

Current (pain): "Running the house shouldn't live in one person's head". Alternative (outcome): "Everyone at home knows what needs doing". Only worth an A/B test with enough traffic; until then, ask five people what they think the page offers.
