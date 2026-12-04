// Sample data for the Home Base layout: Kat's hub, the big screen tab and the phone views.
// Every customer, address, message and number here is made up to show how it works.

export const today = "Friday, Dec 4";

// ---------- Who gets which phone ----------
export type Person = "thomas" | "david" | "phil" | "mike" | "crew";
export const people: { id: Person; name: string; job: string; phone: string; line: string }[] = [
  { id: "thomas", name: "Thomas", job: "Owner", phone: "Talk it, it goes where it should", line: "Press one button and talk. Say a name and it goes to that person. Otherwise Kat gets it. He still sees every call and text." },
  { id: "david", name: "David", job: "Sells tree work, runs crews", phone: "Leads and estimates", line: "New leads land here fast. Photos, a voice note and a price go to Kat without driving in." },
  { id: "phil", name: "Phil", job: "Hands out the jobs", phone: "Today's jobs and crews", line: "Who goes where today, who is out, crew hours and the photos coming back." },
  { id: "mike", name: "Mike", job: "Mechanic and builder", phone: "Repair list", line: "Every repair Thomas or anyone names, sorted from urgent to someday. A weekly list of what got done." },
  { id: "crew", name: "Crew lead", job: "Drives and leads a crew", phone: "One job at a time", line: "Where to go, the estimate photo, a photo when you get there and a Done button." },
];

// ---------- Kat's shared inbox (calls, voicemails, texts, Facebook, Thomas's recorder) ----------
export type Via = "Voicemail" | "Call" | "Text" | "Facebook" | "Thomas" | "David" | "Crew";
export type InboxItem = { id: string; via: Via; from: string; time: string; said: string; next: string; to?: string; missing?: string; money?: string; unsure?: boolean };
export const inbox: InboxItem[] = [
  { id: "i0", via: "Thomas", from: "Thomas (talked)", time: "9:10 AM", said: "\"Tell him the trailer is ready Monday.\"", next: "Not sure who \"him\" is. Kat asks Thomas", unsure: true },
  { id: "i1", via: "Thomas", from: "Thomas (talked)", time: "8:52 AM", said: "\"David, the Garst Mill lady called me. Big oak over the garage. Her number is 540 555 0142. Get out there today if you can.\"", next: "He said David, so it went straight to David", to: "David" },
  { id: "i1b", via: "Call", from: "(540) 555-0127", time: "8:40 AM", said: "Pressed 1 for estimates. Two pines by the driveway. David took the call.", next: "Went straight to David. Kat sees it here too", to: "David" },
  { id: "i2", via: "Voicemail", from: "(540) 555-0188", time: "8:15 AM", said: "Leaning pine on the fence. Wants someone to look this week. Gave name and street, no house number.", next: "Call back for the house number", missing: "House number" },
  { id: "i3", via: "Thomas", from: "Thomas (talked)", time: "8:05 AM", said: "\"Remind me Tuesday to call the freight guy about container 5. And order two boxes of the large gloves.\"", next: "Reminder set for Tue. Gloves added to the order list" },
  { id: "i4", via: "Facebook", from: "Log splitter question", time: "7:58 AM", said: "Is the 37 ton gas or electric? Can I pick up Saturday?", next: "Answered from the splitter answer sheet. Pickup Saturday needs a yes", money: "Splitter sale" },
  { id: "i5", via: "David", from: "David (estimate)", time: "7:40 AM", said: "Estimate for the Peters Creek church: 6 photos, voice note, price.", next: "Print for Thomas, then send to the customer", to: "Kat", money: "$2,950" },
  { id: "i6", via: "Text", from: "Star City Tree", time: "7:31 AM", said: "2 trailers coming to dump around 11", next: "Added to the dump book" },
  { id: "i7", via: "Crew", from: "Crew 1 (Marcus)", time: "Yesterday 4:40 PM", said: "Linda Parks job done. Customer happy. Call for a review: yes.", next: "Call for a review today. Bill is drafted", money: "$3,800" },
];

// ---------- The big screen: jobs and who is out. No money. ----------
export const monthLabel = "December 2026";
export const monthStart = 2; // Dec 1 2026 is a Tuesday (0 = Sunday)
export const monthLength = 31;
export type CalItem = { kind: "job" | "out" | "remind"; t: string };
export const cal: Record<number, CalItem[]> = {
  1: [{ kind: "job", t: "Grandin Rd oaks" }],
  2: [{ kind: "job", t: "Valley Feed fence" }],
  3: [{ kind: "job", t: "Valley Feed fence" }, { kind: "job", t: "Stump grind, Brambleton" }],
  4: [{ kind: "job", t: "Peters Creek church" }, { kind: "remind", t: "Splitters ship" }],
  5: [{ kind: "out", t: "Phil out (tournament)" }],
  7: [{ kind: "job", t: "Oak Grove HOA" }],
  8: [{ kind: "job", t: "Garst Mill oak" }, { kind: "remind", t: "Call freight, container 5" }],
  9: [{ kind: "job", t: "Greenvale School" }],
  10: [{ kind: "job", t: "Greenvale School" }],
  11: [{ kind: "out", t: "Kat out at 2:30" }],
  14: [{ kind: "job", t: "Star City Apts cleanup" }],
  15: [{ kind: "out", t: "David in at noon" }, { kind: "job", t: "Memorial Ave cherry" }],
  16: [{ kind: "job", t: "Hillcrest Church maples" }],
  17: [{ kind: "remind", t: "Grinder service" }],
  18: [{ kind: "job", t: "Cave Spring stumps" }],
  21: [{ kind: "job", t: "Raleigh Ct removal" }],
  22: [{ kind: "job", t: "Ogden Rd trim" }],
  24: [{ kind: "out", t: "Shop closes at noon" }],
  25: [{ kind: "out", t: "Closed, Christmas" }],
  28: [{ kind: "job", t: "Windsor Hills pines" }],
  31: [{ kind: "remind", t: "Year-end count" }],
};

export const where = {
  today: [
    { crew: "Crew 1", lead: "Marcus", job: "Peters Creek church", work: "Trim 6 maples off the roof", note: "Bring the lift" },
    { crew: "Crew 2", lead: "Dale", job: "Brambleton Ave", work: "Grind 4 stumps", note: "" },
  ],
  tomorrow: [
    { crew: "Crew 1", lead: "Marcus", job: "Garst Mill Rd", work: "Big oak over the garage", note: "David meets them at 8" },
  ],
  stage: ["Leave the grinder at Brambleton for Monday", "Load the lift tonight for Peters Creek"],
  yesterday: ["Grandin Rd oaks: done, photos in", "Valley Feed fence: day 2 done"],
  out: ["Phil off Saturday", "David in at noon on the 15th"],
};

// ---------- Phone samples ----------
export const thomasHeard = [
  { time: "9:10 AM", said: "Tell him the trailer is ready Monday", went: "Not sure who. Kat will ask you" },
  { time: "8:52 AM", said: "Garst Mill oak, get David out today", went: "David" },
  { time: "8:05 AM", said: "Call freight Tuesday, order large gloves", went: "Kat" },
  { time: "7:20 AM", said: "Mike, the spider lift needs a new battery", went: "Mike's repair list" },
];
export const thomasNeeds = [
  { text: "Splitter buyer wants pickup Saturday. OK?", from: "Kat" },
  { text: "Peters Creek church estimate is ready to look at.", from: "David" },
];

export const davidLeads = [
  { who: "Garst Mill Rd", what: "Big oak over the garage", came: "Thomas, 8:52 AM", when: "Today if you can" },
  { who: "Driveway pines", what: "Two pines by the driveway", came: "Call, pressed 1, 8:40 AM", when: "This week" },
  { who: "Fence line, Ogden Rd", what: "Leaning pine on the fence", came: "Voicemail, 8:15 AM", when: "This week" },
];
export const davidVisits = [
  { time: "10:00", who: "Garst Mill Rd" },
  { time: "1:30", who: "Windsor Hills" },
  { time: "3:00", who: "Oak Grove HOA" },
];

export const philCrews = [
  { crew: "Crew 1", lead: "Marcus", people: ["Marcus", "Tony", "Jay"], job: "Peters Creek church", status: "On site 7:52", photos: 3 },
  { crew: "Crew 2", lead: "Dale", people: ["Dale", "Eli"], job: "Brambleton Ave stumps", status: "On the way", photos: 0 },
];

export type Level = "Urgent" | "High" | "Medium" | "Low" | "Someday";
export const levels: Level[] = ["Urgent", "High", "Medium", "Low", "Someday"];
export const mikeQueue: { what: string; status: string; level: Level; from: string }[] = [
  { what: "Chipper #2", status: "Down. Needs a pump", level: "Urgent", from: "Mike" },
  { what: "Spider lift", status: "Battery shows yellow. New battery", level: "High", from: "Thomas, talked 7:20 AM" },
  { what: "Grinder", status: "Belt on, test today", level: "High", from: "Mike" },
  { what: "Shop Ethernet", status: "Run lines for Kat and Kyle, Monday", level: "Medium", from: "Thomas" },
  { what: "Stump grinder", status: "Fix to sell", level: "Low", from: "Thomas" },
  { what: "Old trailer lights", status: "Look at when slow", level: "Someday", from: "Thomas" },
];
export const mikeWeek = { done: ["Grinder side plates", "Dump truck tire", "Splitter #3 hose"], notDone: ["Chipper #2 pump", "Spider lift battery"] };
export const mikeParts = [
  { part: "Hydraulic pump", for: "Chipper #2", state: "Ordered" },
  { part: "Grinder teeth (set)", for: "Grinder", state: "Need to order" },
];
