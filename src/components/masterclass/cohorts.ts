// 2027 cohort schedule for the "Who Am I Becoming?" masterclass.
// Every cohort runs at 10:00 AM Houston (Central) time. Houston moves to
// daylight time on March 14, 2027, so the WAT equivalent shifts from
// 5:00 PM (CST, UTC-6) to 4:00 PM (CDT, UTC-5). Nigeria stays on WAT.

export type Cohort = {
  id: string;
  name: string;
  /** ISO date (YYYY-MM-DD) — also used to pre-select the day in Calendly */
  date: string;
  displayDate: string;
  centralTime: string;
  watTime: string;
  /** Start time with offset, used to hide cohorts that have already run */
  startsAt: string;
};

export const COHORTS: Cohort[] = [
  {
    id: "cohort-3",
    name: "Cohort 3",
    date: "2027-01-16",
    displayDate: "Saturday, January 16, 2027",
    centralTime: "10:00 AM CT",
    watTime: "5:00 PM WAT",
    startsAt: "2027-01-16T10:00:00-06:00",
  },
  {
    id: "cohort-4",
    name: "Cohort 4",
    date: "2027-03-13",
    displayDate: "Saturday, March 13, 2027",
    centralTime: "10:00 AM CT",
    watTime: "5:00 PM WAT",
    startsAt: "2027-03-13T10:00:00-06:00",
  },
  {
    id: "cohort-5",
    name: "Cohort 5",
    date: "2027-05-15",
    displayDate: "Saturday, May 15, 2027",
    centralTime: "10:00 AM CT",
    watTime: "4:00 PM WAT",
    startsAt: "2027-05-15T10:00:00-05:00",
  },
  {
    id: "cohort-6",
    name: "Cohort 6",
    date: "2027-07-17",
    displayDate: "Saturday, July 17, 2027",
    centralTime: "10:00 AM CT",
    watTime: "4:00 PM WAT",
    startsAt: "2027-07-17T10:00:00-05:00",
  },
];

export const UPCOMING_COHORTS_ID = "upcoming-cohorts";
