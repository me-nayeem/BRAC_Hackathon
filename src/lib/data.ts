// All data in this file is hand-written SAMPLE data for the Round 1 static prototype.
// No AI model, backend or API produces these values yet: they show what the product
// will display once the real pipeline is built (Dec 11–20).

export type RiskLevel = "low" | "medium" | "high";
export type Source = "messenger" | "memo" | "csv";
export type Status =
  | "review" // waiting for the seller's decision
  | "sms_sent" // confirmation SMS sent, waiting for buyer reply
  | "awaiting_fee" // waiting for delivery fee upfront
  | "booked" // approved and booked with courier
  | "delivered"
  | "cancelled";

export type ImportGroup = "chat" | "memo" | "csv";

export interface Reason {
  label: string;
  points: number; // + raises risk, - lowers risk
}

export interface Order {
  id: string;
  customer: string;
  phone: string;
  source: Source;
  receivedAt: string;
  raw: string; // what the seller received, as-is
  memoLines?: string[]; // for handwritten memo / screenshot orders
  items: { name: string; qty: number; note?: string; price: number }[];
  total: number;
  address: {
    raw: string;
    district: string;
    thana: string;
    area: string;
    detail?: string;
    missing: string[];
  };
  risk: { score: number; level: RiskLevel; reasons: Reason[] };
  status: Status;
  importGroup?: ImportGroup; // hidden until the seller imports it in the demo
  buyerReply?: string; // simulated SMS reply
  confirmedAddress?: string;
}

export const SELLER = { name: "Rahim Fashion House", owner: "Rahim", city: "Dhaka" };

export const ORDERS: Order[] = [
  {
    id: "NS-1041",
    customer: "Farhana Akter",
    phone: "01711-•••-208",
    source: "csv",
    receivedAt: "Yesterday, 4:10 PM",
    raw: "Courier export row: Farhana Akter, 01711xxx208, House 9, Road 3, Ambarkhana, Sylhet, Three-piece ×1, 1,350",
    items: [{ name: "Three-piece (blue)", qty: 1, price: 1350 }],
    total: 1350,
    address: { raw: "House 9, Road 3, Ambarkhana, Sylhet", district: "Sylhet", thana: "Sylhet Sadar", area: "Ambarkhana", detail: "House 9, Road 3", missing: [] },
    risk: {
      score: 9,
      level: "low",
      reasons: [
        { label: "6 of 6 past parcels delivered", points: -20 },
        { label: "Complete address with house and road", points: -12 },
        { label: "Order value is normal for this page", points: -4 },
      ],
    },
    status: "delivered",
  },
  {
    id: "NS-1042",
    customer: "Mehedi Hasan",
    phone: "01913-•••-557",
    source: "messenger",
    receivedAt: "Yesterday, 11:48 PM",
    raw: "vai 2 ta panjabi XL pathan, tongi station er kache, phone dile bolbo. 01913xxx557",
    items: [{ name: "Panjabi", qty: 2, note: "XL", price: 1600 }],
    total: 3200,
    address: { raw: "tongi station er kache", district: "Gazipur", thana: "Tongi", area: "Tongi Station area", missing: ["House / road number", "Exact area"] },
    risk: {
      score: 76,
      level: "high",
      reasons: [
        { label: "Address is only a landmark (“near the station”)", points: 26 },
        { label: "This number cancelled 2 orders at our sellers", points: 22 },
        { label: "First order from this buyer", points: 12 },
        { label: "Ordered close to midnight", points: 6 },
      ],
    },
    status: "review",
  },
  {
    id: "NS-1043",
    customer: "Sabbir Rahman",
    phone: "01552-•••-130",
    source: "csv",
    receivedAt: "Today, 9:05 AM",
    raw: "Courier export row: Sabbir Rahman, 01552xxx130, Flat 4B, House 21, Road 7, Sonadanga R/A, Khulna, Polo shirt ×3, 2,100",
    items: [{ name: "Polo shirt", qty: 3, note: "L", price: 700 }],
    total: 2100,
    address: { raw: "Flat 4B, House 21, Road 7, Sonadanga R/A, Khulna", district: "Khulna", thana: "Sonadanga", area: "Sonadanga R/A", detail: "Flat 4B, House 21, Road 7", missing: [] },
    risk: {
      score: 22,
      level: "low",
      reasons: [
        { label: "3 of 3 past parcels delivered", points: -14 },
        { label: "Complete address with flat number", points: -12 },
        { label: "Order value a bit above average", points: 6 },
      ],
    },
    status: "booked",
  },
  {
    id: "NS-1044",
    customer: "Jannatul Ferdous",
    phone: "01821-•••-904",
    source: "messenger",
    receivedAt: "Today, 10:32 AM",
    raw: "apu ei borkha ta 1ta lagbe, black, size 54. fatullah, pagla bazar, narayanganj. 01821xxx904",
    items: [{ name: "Borkha (black)", qty: 1, note: "Size 54", price: 1650 }],
    total: 1650,
    address: { raw: "fatullah, pagla bazar, narayanganj", district: "Narayanganj", thana: "Fatullah", area: "Pagla Bazar", missing: ["House / road number"] },
    risk: {
      score: 48,
      level: "medium",
      reasons: [
        { label: "No house or road number", points: 16 },
        { label: "First order from this buyer", points: 12 },
        { label: "Area has a high return rate for this page", points: 10 },
        { label: "Order value is normal", points: -4 },
      ],
    },
    status: "review",
  },
  {
    id: "NS-1045",
    customer: "Rafiqul Islam",
    phone: "01675-•••-311",
    source: "messenger",
    receivedAt: "Today, 11:15 AM",
    raw: "bhaiya ager moto 1ta lungi r 1ta gamcha. house 5, road 12, sector 7, uttara. 01675xxx311",
    items: [
      { name: "Lungi", qty: 1, price: 650 },
      { name: "Gamcha", qty: 1, price: 250 },
    ],
    total: 900,
    address: { raw: "house 5, road 12, sector 7, uttara", district: "Dhaka", thana: "Uttara West", area: "Sector 7", detail: "House 5, Road 12", missing: [] },
    risk: {
      score: 12,
      level: "low",
      reasons: [
        { label: "Repeat buyer: 5 of 5 parcels delivered", points: -22 },
        { label: "Complete address", points: -10 },
        { label: "Small order value", points: -3 },
      ],
    },
    status: "booked",
  },
  {
    id: "NS-1046",
    customer: "Sharmin Sultana",
    phone: "01309-•••-772",
    source: "messenger",
    receivedAt: "Today, 1:02 PM",
    raw: "apu 3ta jamdani saree pathan, dam pore dibo. address chittagong. 01309xxx772",
    items: [{ name: "Jamdani saree", qty: 3, price: 2300 }],
    total: 6900,
    address: { raw: "address chittagong", district: "Chattogram", thana: "Unknown", area: "Unknown", missing: ["Thana / area", "House / road number"] },
    risk: {
      score: 84,
      level: "high",
      reasons: [
        { label: "Address has only the district", points: 30 },
        { label: "Number linked to 3 returns at our sellers", points: 25 },
        { label: "Order value 4× this page’s average", points: 14 },
        { label: "Chat says “pay later”", points: 8 },
      ],
    },
    status: "review",
  },
  // ---- Orders that appear only after the seller uses "Import orders" in the demo ----
  {
    id: "NS-1047",
    customer: "Tanvir Ahmed",
    phone: "01712-•••-482",
    source: "messenger",
    receivedAt: "Just now (2:14 AM order)",
    raw: "bhai 2ta kurti M size, mirpur 10 golir vitore masjid er pase, 01712xxx482, cash on delivery",
    items: [{ name: "Kurti", qty: 2, note: "Size M", price: 925 }],
    total: 1850,
    address: { raw: "mirpur 10 golir vitore masjid er pase", district: "Dhaka", thana: "Mirpur", area: "Section 10", detail: "Lane beside the mosque", missing: ["House / road number"] },
    risk: {
      score: 62,
      level: "medium",
      reasons: [
        { label: "No house or road number", points: 18 },
        { label: "1 of 3 past parcels returned", points: 15 },
        { label: "First order from this page", points: 12 },
        { label: "Ordered at 2:14 AM", points: 8 },
        { label: "Order value is normal", points: -5 },
      ],
    },
    status: "review",
    importGroup: "chat",
    buyerReply: "1. basa 12, road 5",
    confirmedAddress: "House 12, Road 5, Section 10, Mirpur, Dhaka",
  },
  {
    id: "NS-1048",
    customer: "Nusrat Jahan",
    phone: "01819-•••-640",
    source: "memo",
    receivedAt: "Just now (photo of memo)",
    raw: "Photo of a handwritten order memo",
    memoLines: ["Nusrat Jahan", "01819-xxx640", "Basa 23, Lamabazar road", "Zindabazar, Sylhet", "Three-piece (lal) — 1 ta", "1450 tk — COD"],
    items: [{ name: "Three-piece (red)", qty: 1, price: 1450 }],
    total: 1450,
    address: { raw: "Basa 23, Lamabazar road, Zindabazar, Sylhet", district: "Sylhet", thana: "Kotwali", area: "Zindabazar", detail: "House 23, Lamabazar Road", missing: [] },
    risk: {
      score: 18,
      level: "low",
      reasons: [
        { label: "4 of 4 past parcels delivered", points: -16 },
        { label: "Complete address", points: -10 },
        { label: "Order value is normal", points: -4 },
      ],
    },
    status: "review",
    importGroup: "memo",
  },
  {
    id: "NS-1049",
    customer: "Arif Chowdhury",
    phone: "01611-•••-095",
    source: "csv",
    receivedAt: "Just now (CSV import)",
    raw: "Courier export row: Arif Chowdhury, 01611xxx095, Dhanmondi, Dhaka, Sneakers ×1, 3,800",
    items: [{ name: "Sneakers", qty: 1, note: "Size 42", price: 3800 }],
    total: 3800,
    address: { raw: "Dhanmondi, Dhaka", district: "Dhaka", thana: "Dhanmondi", area: "Unknown", missing: ["Road number", "House number"] },
    risk: {
      score: 57,
      level: "medium",
      reasons: [
        { label: "Area only, no road or house", points: 18 },
        { label: "Order value above average", points: 10 },
        { label: "First order from this buyer", points: 12 },
        { label: "Ordered in daytime", points: -3 },
      ],
    },
    status: "review",
    importGroup: "csv",
    buyerReply: "1. road 8A, house 41",
    confirmedAddress: "House 41, Road 8A, Dhanmondi, Dhaka",
  },
  {
    id: "NS-1050",
    customer: "Liton Mia",
    phone: "01401-•••-367",
    source: "csv",
    receivedAt: "Just now (CSV import)",
    raw: "Courier export row: Liton Mia, 01401xxx367, Bogura, Smart watch ×2, 5,400",
    items: [{ name: "Smart watch", qty: 2, price: 2700 }],
    total: 5400,
    address: { raw: "Bogura", district: "Bogura", thana: "Unknown", area: "Unknown", missing: ["Thana / area", "House / road number"] },
    risk: {
      score: 81,
      level: "high",
      reasons: [
        { label: "Address has only the district", points: 30 },
        { label: "Number linked to 2 returns at our sellers", points: 20 },
        { label: "Order value 3× this page’s average", points: 12 },
      ],
    },
    status: "review",
    importGroup: "csv",
  },
];

export const LEVEL_LABEL: Record<RiskLevel, string> = { low: "Low risk", medium: "Medium risk", high: "High risk" };

export const STATUS_LABEL: Record<Status, string> = {
  review: "Needs your decision",
  sms_sent: "SMS sent · waiting for reply",
  awaiting_fee: "Waiting for delivery fee",
  booked: "Courier booked",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const SOURCE_LABEL: Record<Source, string> = {
  messenger: "Messenger chat",
  memo: "Photo of memo (OCR)",
  csv: "Courier CSV",
};

export function taka(n: number) {
  return "৳" + n.toLocaleString("en-IN");
}

export const DELIVERY_FEE = 120;

// Dashboard sample numbers (illustrative, not real results)
export const DASHBOARD = {
  period: "Last 4 weeks · sample data",
  ordersChecked: 1240,
  flagged: 186,
  returnsAvoided: 41,
  avgCourierCost: 110,
  hoursSaved: 15,
  falsePositiveRate: 8,
  weeks: [
    { label: "W1", before: 24, after: 19 },
    { label: "W2", before: 26, after: 17 },
    { label: "W3", before: 23, after: 16 },
    { label: "W4", before: 25, after: 15 },
  ],
  predictionCheck: [
    { label: "Flagged high risk, then returned", value: 38, tone: "good" as const },
    { label: "Flagged high risk, delivered fine", value: 24, tone: "warn" as const },
    { label: "Marked low risk, then returned", value: 17, tone: "warn" as const },
  ],
};
