import { azkar, Zikr } from '../data/azkar';

export type AzkarCategory = 'morning' | 'evening' | 'sleep';

export const getAzkarByCategory = (category: AzkarCategory): Zikr[] => {
  return azkar.filter(zikr => zikr.category === category);
};
