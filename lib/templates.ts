import type { Section, TemplateKey } from './types';

export const TEMPLATE_SECTIONS: Record<TemplateKey, Section[]> = {
  KPT: [
    { key: 'keep', label: 'Keep' },
    { key: 'problem', label: 'Problem' },
    { key: 'try', label: 'Try' },
  ],
  YWT: [
    { key: 'yatta', label: 'やったこと' },
    { key: 'wakatta', label: 'わかったこと' },
    { key: 'tsugi', label: '次やること' },
  ],
  自由記述: [{ key: 'free', label: '今日のふりかえり' }],
};
