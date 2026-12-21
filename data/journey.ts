import type { StaticImageData } from "next/image";
import distributors2017 from "@/assets/images/journey/distributors-2017.webp";
import awardCeremony2024 from "@/assets/images/journey/award-ceremony-2024.webp";
import eyeCamp2025 from "@/assets/images/journey/eye-camp-2025.webp";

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
  /** The company's own picture of the event, cut to 16:9 (assets/images/journey). */
  image?: { src: StaticImageData; alt: string };
};

/**
 * Sources: the company's Facebook page (events and photo posts) and its
 * YouTube channel. Where only the posting date is known, only the year is given.
 * Pictures: 2017 from the Facebook photo post, 2024 and 2025 from the YouTube
 * videos' own covers.
 */
export const journey: Milestone[] = [
  {
    year: "2017",
    title: "Annual Distributors Get-Together",
    text: "AAM POWER's annual get-together for its distributors in Multan, where the whole AAM POWER team welcomed its guests.",
    image: { src: distributors2017, alt: "The AAM POWER welcome banner for guests at the 2017 distributors get-together in Multan" },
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
    image: { src: awardCeremony2024, alt: "Two members of the AAM POWER team in the factory, from the Award Ceremony 2024 video" },
  },
  {
    year: "2025",
    title: "Free Eye Care Camp",
    text: "A one-day free eye care camp, held in collaboration with Al Ehsan Welfare Eye Hospital.",
    image: { src: eyeCamp2025, alt: "AAM POWER's One Day Free Eye Care Camp with Al Ehsan Welfare Eye Hospital" },
  },
  {
    year: "2025",
    title: "Independence Day Celebration",
    text: "On 14 August 2025, AAM POWER celebrated Pakistan's Independence Day at Ghanta Ghar Chowk.",
  },
];
