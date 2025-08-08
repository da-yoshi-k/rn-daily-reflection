export type TemplateKey = 'KPT' | 'YWT' | '自由記述';

export type Section = {
  key: string;
  label: string;
  value?: string;
};

export type Entry = {
  id: string;
  date: string;        // yyyy-MM-dd
  template: TemplateKey;
  sections: Section[];
  createdAt: number;
  updatedAt: number;
};
