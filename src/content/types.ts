export type Formula = {
  name: string;
  expr: string;
  note?: string;
};

export type PipelineStep = {
  name: string;
  zhName: string;
  en: string;
  zh: string;
};

export type DataTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type ShownFormula = {
  name: string;
  expr: string;
  en: string;
  zh: string;
};

export type Section = {
  id: string;
  title: string;
  exam?: boolean;
  paragraphs?: string[];
  bullets?: string[];
  pipeline?: PipelineStep[];
  cards?: PipelineStep[];
  figure?: string;
  figures?: string[];
  table?: DataTable;
  tables?: DataTable[];
  shown?: ShownFormula[];
  code?: { title: string; text: string };
};

export type Lecture = {
  id: string;
  no: number;
  en: string;
  zh: string;
  blurb: string;
  threads: string[];
  revisionNote: string;
  sections: Section[];
  formulas: Formula[];
  pitfalls: string[];
};

export type Thread = {
  id: string;
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
  lectures: string[];
};

export type QuizItem = {
  id: string;
  lecture: string;
  prompt: string;
  options: string[];
  answers: number[];
  why: string;
  whyZh: string;
};

export type WorkedItem = {
  id: string;
  lecture: string;
  title: string;
  prompt: string;
  steps: string;
  stepsZh: string;
};

export type GlossSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Gloss = {
  blurb: string;
  revision: string;
  pitfalls: string[];
  sections: Record<string, GlossSection>;
};
