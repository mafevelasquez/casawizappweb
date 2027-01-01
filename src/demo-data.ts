/**
 * The made-up household shown in the demo (src/components/demo), never real data.
 * Both languages share this file, so they always show the same household. It
 * matches the screenshots in src/assets/shots; totals are worked out from it.
 */
import { demoPath, type Locale } from './config';

type Text = Record<Locale, string>;
const x = (en: string, es: string): Text => ({ en, es });

export const HOUSEHOLD = x('The Rivera home', 'Casa Rivera');
/** The month shown; days below belong to it. "Today" is the 14th. */
const MONTH = { year: 2026, month: 12 };
const TODAY = 14;

/** The person looking at the demo; shown as "You". */
export const ME = 'Elena';
export const MEMBERS = [
  { name: 'Elena', owner: true, joined: 1 },
  { name: 'Marco', owner: true, joined: 1 },
  { name: 'Rosa', owner: false, joined: 5 },
];

export interface DemoTask { title: Text; who?: string; day?: number; doing?: true; done?: true; notes?: true; subtasks?: DemoTask[] }
export interface DemoProject { id: string; name: Text; text: Text; tasks: DemoTask[] }

export const PROJECTS: DemoProject[] = [
  {
    id: 'garden',
    name: x('Garden makeover', 'Renovar el jardín'),
    text: x('Raised beds and a small table, ready by spring.', 'Huerto y una mesa pequeña, listos para la primavera.'),
    tasks: [
      { title: x('Measure the beds', 'Medir los canteros'), who: 'Elena', done: true },
      { title: x('Buy soil and seeds', 'Comprar tierra y semillas'), who: 'Marco', done: true },
      {
        title: x('Build the raised beds', 'Armar los canteros'), who: 'Elena', day: 19, doing: true,
        subtasks: [
          { title: x('Cut the boards', 'Cortar las tablas'), who: 'Marco', done: true },
          { title: x('Screw the corners together', 'Atornillar las esquinas'), who: 'Elena' },
        ],
      },
      { title: x('Choose a small table', 'Elegir una mesa pequeña'), who: 'Marco', day: 21 },
    ],
  },
  {
    id: 'family-lunch',
    name: x('Big family lunch', 'Gran almuerzo familiar'),
    text: x('At home, for twelve people.', 'En casa, para doce personas.'),
    tasks: [
      { title: x('Invite the family', 'Invitar a la familia'), who: 'Elena', done: true },
      { title: x('Order the dessert', 'Encargar el postre'), who: 'Marco', day: 18, notes: true },
      { title: x('Borrow chairs', 'Pedir sillas prestadas'), day: 20 },
      { title: x('Make a playlist', 'Preparar la música'), who: 'Marco', day: 20 },
    ],
  },
];
export const FINISHED_PROJECT = { name: x('Paint the hallway', 'Pintar el pasillo'), tasks: 5 };

const LOOSE_TASKS: DemoTask[] = [
  { title: x('Pay the water bill', 'Pagar el recibo del agua'), who: 'Elena', day: 12 },
  { title: x('Take out the recycling', 'Sacar el reciclaje'), who: 'Marco', day: 14 },
  { title: x('Water the plants', 'Regar las plantas'), who: 'Elena', day: 14 },
  { title: x('Sign the school trip form', 'Firmar el permiso del colegio'), who: 'Elena', day: 14 },
  { title: x('Book the dentist', 'Pedir cita con el dentista'), who: 'Elena', day: 15, notes: true },
];

export type When = 'overdue' | 'today' | 'upcoming';
export const when = (day: number): When => (day < TODAY ? 'overdue' : day === TODAY ? 'today' : 'upcoming');
export const isTomorrow = (day: number): boolean => day === TODAY + 1;

/** What the Tasks page lists: everything open with a date, soonest first. */
export const OPEN_TASKS = [
  ...LOOSE_TASKS.map((task) => ({ ...task, project: undefined as DemoProject | undefined })),
  ...PROJECTS.flatMap((project) => project.tasks.filter((task) => !task.done).map((task) => ({ ...task, project }))),
].sort((a, b) => (a.day ?? 99) - (b.day ?? 99));

/** A project's tasks and subtasks in one list, as its progress counts them. */
export const allTasks = (project: DemoProject): DemoTask[] => project.tasks.flatMap((task) => [task, ...(task.subtasks ?? [])]);

export const CATEGORIES = {
  home: { name: x('Home', 'Casa'), limit: 1300 },
  groceries: { name: x('Groceries', 'Mercado'), limit: 600 },
  transport: { name: x('Transport', 'Transporte'), limit: 150 },
  fun: { name: x('Fun', 'Diversión'), limit: 120 },
};
export type CategoryId = keyof typeof CATEGORIES;
export type Payment = 'card' | 'transfer' | 'cash';

/** Without a category it is income. Newest first. */
export const TRANSACTIONS: { note: Text; amount: number; day: number; category?: CategoryId; paid?: Payment; monthly?: true }[] = [
  { note: x('Weekly shop', 'Compra de la semana'), amount: 114.45, day: 13, category: 'groceries', paid: 'card' },
  { note: x('Dinner out', 'Cena fuera'), amount: 85, day: 11, category: 'fun', paid: 'card' },
  { note: x('Electricity', 'Electricidad'), amount: 105, day: 10, category: 'home', paid: 'transfer' },
  { note: x('Furniture sale', 'Venta de un mueble'), amount: 440, day: 9 },
  { note: x('Fuel', 'Gasolina'), amount: 68, day: 8, category: 'transport', paid: 'card' },
  { note: x('Weekly shop', 'Compra de la semana'), amount: 97.35, day: 6, category: 'groceries', paid: 'card' },
  { note: x('Internet', 'Internet'), amount: 45, day: 5, category: 'home', paid: 'transfer', monthly: true },
  { note: x('Market', 'Mercado'), amount: 128.6, day: 2, category: 'groceries', paid: 'cash' },
  { note: x('Rent', 'Alquiler'), amount: 1050, day: 1, category: 'home', paid: 'transfer', monthly: true },
  { note: x('Salary', 'Salario'), amount: 2900, day: 1, monthly: true },
];

const total = (list: typeof TRANSACTIONS): number => list.reduce((sum, { amount }) => sum + Math.round(amount * 100), 0) / 100;
export const INCOME = total(TRANSACTIONS.filter((t) => !t.category));
export const SPENT = total(TRANSACTIONS.filter((t) => t.category));
/** Biggest first. "near" from 90% of the limit, as in the app. */
export const SPENDING = (Object.keys(CATEGORIES) as CategoryId[])
  .map((id) => {
    const { name, limit } = CATEGORIES[id];
    const spent = total(TRANSACTIONS.filter((t) => t.category === id));
    return { id, name, limit, spent, left: limit - spent, near: spent / limit >= 0.9 };
  })
  .sort((a, b) => b.spent - a.spent);

export interface DemoRecipe { id: string; title: Text; tags: Text[]; serves: number; prep: number; cook: number; ingredients: Text[]; steps: Text[] }
const dinner = x('Dinner', 'Cena');
const favorite = x('Family favorites', 'Favoritas');
const quick = x('Quick', 'Rápida');

export const RECIPES: DemoRecipe[] = [
  {
    id: 'lasagna', title: x('Sunday lasagna', 'Lasaña del domingo'), tags: [dinner, favorite], serves: 6, prep: 30, cook: 60,
    ingredients: [
      x('500 g ground beef', '500 g de carne molida'),
      x('12 lasagna sheets', '12 láminas de lasaña'),
      x('700 ml tomato sauce', '700 ml de salsa de tomate'),
      x('250 g mozzarella', '250 g de mozzarella'),
      x('1 onion', '1 cebolla'),
    ],
    steps: [
      x('Brown the beef with the onion.', 'Dora la carne con la cebolla.'),
      x('Add the tomato sauce and simmer for 20 minutes.', 'Añade la salsa y cocina a fuego lento 20 minutos.'),
      x('Layer the sheets, sauce and mozzarella in a dish.', 'Alterna capas de láminas, salsa y mozzarella en una fuente.'),
      x('Bake at 180 °C for 40 minutes. Rest 10 minutes before cutting.', 'Hornea a 180 °C durante 40 minutos. Deja reposar 10 minutos antes de cortar.'),
    ],
  },
  {
    id: 'chicken-rice', title: x('Chicken and rice', 'Arroz con pollo'), tags: [dinner, favorite], serves: 4, prep: 15, cook: 45,
    ingredients: [
      x('8 chicken thighs', '8 muslos de pollo'),
      x('300 g rice', '300 g de arroz'),
      x('1 red pepper', '1 pimiento rojo'),
      x('150 g peas', '150 g de guisantes'),
      x('700 ml chicken stock', '700 ml de caldo de pollo'),
    ],
    steps: [
      x('Brown the chicken on both sides and set it aside.', 'Dora el pollo por ambos lados y resérvalo.'),
      x('Fry the pepper, then stir in the rice.', 'Sofríe el pimiento y agrega el arroz.'),
      x('Add the stock and the chicken. Cover and cook for 25 minutes.', 'Añade el caldo y el pollo. Tapa y cocina 25 minutos.'),
      x('Stir in the peas for the last 5 minutes.', 'Incorpora los guisantes en los últimos 5 minutos.'),
    ],
  },
  {
    id: 'lentil-soup', title: x('Lentil soup', 'Sopa de lentejas'), tags: [dinner], serves: 4, prep: 10, cook: 35,
    ingredients: [
      x('300 g lentils', '300 g de lentejas'),
      x('2 carrots', '2 zanahorias'),
      x('1 onion', '1 cebolla'),
      x('2 garlic cloves', '2 dientes de ajo'),
    ],
    steps: [
      x('Chop the vegetables and fry them for 5 minutes.', 'Pica las verduras y sofríelas 5 minutos.'),
      x('Add the lentils and cover with water.', 'Agrega las lentejas y cubre con agua.'),
      x('Simmer for 30 minutes, then season.', 'Cocina a fuego lento 30 minutos y sazona.'),
    ],
  },
  {
    id: 'pancakes', title: x('Banana pancakes', 'Panqueques de banana'), tags: [quick], serves: 2, prep: 5, cook: 10,
    ingredients: [x('2 bananas', '2 bananas'), x('2 eggs', '2 huevos'), x('80 g flour', '80 g de harina')],
    steps: [
      x('Mash the bananas and mix in the eggs and flour.', 'Aplasta las bananas y mézclalas con los huevos y la harina.'),
      x('Cook spoonfuls in a hot pan, 2 minutes on each side.', 'Cocina cucharadas en una sartén caliente, 2 minutos por lado.'),
    ],
  },
];

const lasagna = RECIPES[0]!;
export type GroupId = 'market' | 'pharmacy' | 'none';
/** No name: the items without a group. */
export const SHOPPING: { id: GroupId; name?: Text; items: { name: Text; recipe?: Text }[] }[] = [
  { id: 'market', name: x('Market', 'Mercado'), items: [{ name: x('Tomatoes', 'Tomates') }, { name: x('Onions', 'Cebollas') }, { name: x('Bananas', 'Bananas') }] },
  { id: 'pharmacy', name: x('Pharmacy', 'Farmacia'), items: [{ name: x('Plasters', 'Curitas') }] },
  { id: 'none', items: [0, 1, 3].map((i) => ({ name: lasagna.ingredients[i]!, recipe: lasagna.title })) },
];

/** Each demo page, with its path after /demo/. */
export type Section = 'home' | 'budget' | 'projects' | 'tasks' | 'shopping' | 'recipes' | 'household';
export interface DemoPage { path: string; section: Section; project?: DemoProject; recipe?: DemoRecipe }

export const DEMO_PAGES: DemoPage[] = [
  { path: '', section: 'home' },
  ...(['budget', 'projects', 'tasks', 'shopping', 'recipes', 'household'] as const).map((section) => ({ path: `${section}/`, section })),
  ...PROJECTS.map((project) => ({ path: `projects/${project.id}/`, section: 'projects' as const, project })),
  ...RECIPES.map((recipe) => ({ path: `recipes/${recipe.id}/`, section: 'recipes' as const, recipe })),
];
/** For getStaticPaths in both languages. */
export const demoStaticPaths = () =>
  DEMO_PAGES.map((page) => ({ params: { page: page.path.replace(/\/$/, '') || undefined }, props: { page } }));

/** Links, money and dates, written as the app writes them in each language. */
export function demoFormat(locale: Locale) {
  const currency = (signDisplay: 'auto' | 'exceptZero') => new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', signDisplay });
  const plain = currency('auto');
  const signed = currency('exceptZero');
  const date = (options: Intl.DateTimeFormatOptions, day = 1) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(Date.UTC(MONTH.year, MONTH.month - 1, day));
  return {
    link: (path = '') => demoPath(locale, path),
    money: (amount: number) => plain.format(amount),
    signedMoney: (amount: number) => signed.format(amount),
    month: date({ month: 'long', year: 'numeric' }),
    day: (day: number) => date({ month: 'short', day: 'numeric' }, day),
    fullDay: (day: number) => date({ dateStyle: 'medium' }, day),
    minutes: (m: number) => [m >= 60 ? `${Math.floor(m / 60)} h` : '', m % 60 ? `${m % 60} min` : ''].filter(Boolean).join(' '),
  };
}
