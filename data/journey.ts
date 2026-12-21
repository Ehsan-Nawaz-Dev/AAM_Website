/**
 * AAM POWER's history for the About page timeline ("Our journey").
 * Only milestones the company itself gives: never invented or estimated.
 * While this list is empty, the timeline is not shown.
 */
export type Milestone = {
  /** "2015", or a span such as "2015–2018". */
  year: string;
  title: string;
  text: string;
};

export const journey: Milestone[] = [];
