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

/**
 * Sources: the company's Facebook page (events and photo posts) and its
 * YouTube channel. Where only the posting date is known, only the year is given.
 */
export const journey: Milestone[] = [
  {
    year: "2017",
    title: "Annual Distributors Get-Together",
    text: "AAM POWER's annual get-together for its distributors in Multan, where the whole AAM POWER team welcomed its guests.",
  },
  {
    year: "2019",
    title: "New Unit Inaugurated",
    text: "On 23 February 2019, AAM POWER inaugurated a new unit for its motorcycle parts at NLC, Bahawalpur Bypass, Budhla Sant Road.",
  },
  {
    year: "2019",
    title: "YCDO Annual Dinner",
    text: "The annual dinner of the Youth Community Development Organization (YCDO), held at Zanzibar Restaurant on 8 March 2019.",
  },
  {
    year: "2019",
    title: "Annual Dealers & Distributors Meeting",
    text: "On 18 March 2019, AAM POWER held its annual meeting for dealers and distributors at Monal Downtown.",
  },
  {
    year: "2024",
    title: "Award Ceremony 2024",
    text: "Behind every great brand are great people: AAM POWER honored the heroes of its team at the Award Ceremony 2024.",
  },
  {
    year: "2025",
    title: "Free Eye Care Camp",
    text: "A one-day free eye care camp, held in collaboration with Al Ehsan Welfare Eye Hospital.",
  },
  {
    year: "2025",
    title: "Independence Day Celebration",
    text: "On 14 August 2025, AAM POWER celebrated Pakistan's Independence Day at Ghanta Ghar Chowk.",
  },
];
