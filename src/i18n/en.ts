import { SIGNUPS } from '../config';

const open = SIGNUPS === 'open';
const soon = SIGNUPS === 'soon';

export const en = {
  meta: {
    title: 'Casawiz: your family’s tasks, budget and shopping in one place',
    description:
      'Casawiz is a shared household organizer. Keep your family’s tasks, budget, projects, shopping list and recipes together, in English or Spanish.',
    imageAlt: 'The Casawiz home screen on a phone, inside a drawing of a house.',
  },
  skip: 'Skip to content',
  nav: { label: 'Main', features: 'What’s inside', start: 'How it starts', faq: 'Questions' },
  demo: 'Try the demo',
  otherLanguage: { name: 'Español', label: 'Ver esta página en español' },
  cta: open ? 'Start your household' : 'Open Casawiz',
  hero: {
    title: 'Running the house shouldn’t live in one person’s head',
    text: 'Casawiz keeps your family’s tasks, budget, projects, shopping and recipes in one shared place. Everyone sees what needs doing, and who’s doing it.',
    note: soon
      ? 'Coming soon. Until then, look around the demo.'
      : open
        ? 'Sign in with Google. Works in your browser, nothing to install.'
        : 'Sign in with Google. New accounts need an invite link from a household.',
    houseLabel: 'Sections of Casawiz',
    phoneAlt:
      'Casawiz home screen: this month’s budget, and today’s tasks such as taking out the recycling and watering the plants.',
  },
  rooms: {
    tasks: 'Tasks',
    budget: 'Budget',
    projects: 'Projects',
    shopping: 'Shopping',
    recipes: 'Recipes',
    household: 'Household',
  },
  tasks: {
    title: 'Nobody has to ask “did anyone do it?”',
    text: 'Give each task a date and a person. Everyone sees the same list, so reminders stop being one person’s job.',
    points: [
      'See what’s due today, coming up or overdue',
      'Open “My tasks” for just your own',
      'Add notes, so the details aren’t lost in a chat',
    ],
    alt: 'The Tasks page on a phone, with each task showing its date and the person doing it.',
  },
  kitchen: {
    title: 'From “what’s for dinner?” to the shopping list',
    text: 'Save the recipes your family actually cooks. Pick one, send its ingredients to the shared list, and whoever is at the store has it.',
    points: [
      'Find recipes by name, ingredient or tag',
      'Group the list by shop: market, pharmacy, hardware store',
      'Items ticked off at the store show up for everyone within seconds',
    ],
    recipeAlt: 'A lasagna recipe on a phone, with an “Add to shopping list” button.',
    shoppingAlt: 'The shared shopping list on a phone, grouped into Market and Pharmacy.',
  },
  budget: {
    title: 'Know where the month is going before it’s gone',
    text: 'Made for people who have never kept a budget. Add what came in and what went out, and see what’s left. Start with whatever you remember.',
    points: [
      'Set a monthly limit for groceries, fun or anything else, and see when you’re close',
      'Rent and salary are offered again each month, so you don’t retype them',
      'Download the months you choose as an Excel file',
    ],
    alt: 'The Budget page with income, spending and what is left over, and a bar for each category’s limit.',
  },
  projects: {
    title: 'Big jobs, in steps you can tick off',
    text: 'A garden, a move, a big family lunch. Break it into tasks and subtasks, share them out, and watch the bar fill up.',
    alt: 'A project called Garden makeover, half done, with its list of tasks.',
  },
  assistant: {
    title: 'Already chat with Claude, ChatGPT or Gemini? Ask about home',
    text: 'Connect your assistant and it can read and update your household when you ask it to.',
    tryLabel: 'Things you can say',
    examples: [
      'What’s overdue in Casawiz?',
      'Suggest three dinners from our Casawiz recipes.',
      'Add a task in Casawiz to call the plumber tomorrow.',
    ],
    controlTitle: 'You decide what it can do',
    control: [
      'It’s off until a household owner allows it',
      'It never sees the budget unless you include it',
      'You can disconnect it at any time',
    ],
    small:
      'The company behind your assistant receives what it reads. Which plans and countries can connect depends on each company.',
  },
  start: {
    title: 'Three steps, then everyone’s in',
    steps: open
      ? [
          { title: 'Sign in with Google', text: 'No new password to remember.' },
          { title: 'Name your household', text: 'It’s the space your family shares.' },
          {
            title: 'Send an invite link',
            text: 'Each person opens their link and signs in with their own account.',
          },
        ]
      : [
          {
            title: 'Open your invite link',
            text: 'Someone who already has a household in Casawiz sends it to you.',
          },
          { title: 'Sign in with Google', text: 'No new password to remember.' },
          {
            title: 'Invite your people',
            text: 'Household owners create a link for each person who joins.',
          },
        ],
  },
  everyone: {
    title: 'Easy to use for the whole family',
    items: [
      { title: 'English and Spanish', text: 'Each person picks their own, and can switch at any time.' },
      { title: 'Large text', text: 'Big buttons, clear words, and a larger text size in Settings.' },
      { title: 'Light or dark', text: 'Follows your phone, or choose the one you like.' },
      { title: 'Nothing to install', text: 'Opens in the browser on phones, tablets and computers.' },
    ],
  },
  faq: {
    title: 'Questions people ask first',
    items: [
      open
        ? {
            q: 'Can anyone sign up?',
            a: 'Yes. Sign in with your Google account, create your household and invite the people you live with.',
          }
        : {
            q: 'Can anyone sign up?',
            a: soon
              ? 'Not yet. Casawiz is coming soon.'
              : 'Not yet. For now, new people need an invite link from someone who already has a household in Casawiz. If you have an account, you can sign in as usual.',
          },
      {
        q: 'Who can see our information?',
        a: 'Tasks, budget, recipes and lists belong to your household, and only its members can open them in the app. Other households can’t see yours.',
      },
      {
        q: 'Does it connect to my bank?',
        a: 'No. You type in your income and expenses yourself, so Casawiz never asks for bank details.',
      },
      {
        q: 'Does everyone need their own account?',
        a: 'Yes. Each person signs in with their own Google account, so tasks can be assigned to them.',
      },
      {
        q: 'Can I belong to more than one household?',
        a: 'Yes. You can switch between them, for example your own home and your parents’.',
      },
      {
        q: 'Do I have to use the AI features?',
        a: 'No. Everything on this page works without an assistant.',
      },
    ],
  },
  closing: {
    title: 'Put the house on everyone’s list',
    note: soon
      ? 'Coming soon. Until then, look around the demo.'
      : open
        ? 'Sign in with Google to create your household.'
        : 'Have an account or an invite link? You’re ready to go.',
  },
  footer: {
    text: 'A shared organizer for the people you live with.',
    sample: 'The Rivera family and everything in the screenshots are made up.',
  },
  notFound: { title: 'This room doesn’t exist', text: 'The page may have moved.', back: 'Go to the home page' },
};

export type Messages = typeof en;
