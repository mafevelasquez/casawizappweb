import { CookingPot, Hammer, House, ListChecks, PiggyBank, ShoppingBasket, Users } from '@lucide/astro';
import type { Section } from '../../demo-data';

export const SECTION_STYLE: Record<Section, { icon: typeof House; badge: string }> = {
  home: { icon: House, badge: 'bg-household text-household-ink' },
  budget: { icon: PiggyBank, badge: 'bg-budget text-budget-ink' },
  projects: { icon: Hammer, badge: 'bg-projects text-projects-ink' },
  tasks: { icon: ListChecks, badge: 'bg-tasks text-tasks-ink' },
  shopping: { icon: ShoppingBasket, badge: 'bg-shopping text-shopping-ink' },
  recipes: { icon: CookingPot, badge: 'bg-recipes text-recipes-ink' },
  household: { icon: Users, badge: 'bg-teal/10 text-teal-deep' },
};
/** On phones the first four are in the bottom bar and the rest under "More". */
export const BAR: Section[] = ['home', 'budget', 'projects', 'tasks'];
export const MORE: Section[] = ['shopping', 'recipes', 'household'];
export const NAV: Section[] = [...BAR, 'shopping', 'recipes'];
export const sectionPath = (section: Section): string => (section === 'home' ? '' : `${section}/`);
