import { Project, AdhocRequest, AuditEntry, deriveStatus } from "./types";

const Q_START = new Date("2025-01-06");
const d = (offset: number) => {
  const x = new Date(Q_START);
  x.setDate(x.getDate() + offset);
  return x.toISOString();
};

type SeedProj = Omit<Project, "status" | "deliveryHistory"> & { delivered?: boolean };

const raw: SeedProj[] = [
  { id: "p1", name: "Continue Watching v2", businessPoc: "Sanjay Bhatt", productPoc: "Aanya Sharma", successMetric: "+8% session resume rate", kind: "planned", category: "SVOD", priority: 1,
    plannedResources: { E: 3, T: 2, D: 1 }, currentResources: { E: 2, T: 2, D: 1 },
    startDate: d(0), targetDate: d(35), newDate: d(49), progress: 62, delayReason: "adhoc", impactedBy: ["r1"], quarter: "Q1" },
  { id: "p2", name: "Personalized Hero Rail", businessPoc: "Neha Verma", productPoc: "Rohan Mehta", successMetric: "+12% homepage CTR", kind: "planned", category: "SVOD", priority: 1,
    plannedResources: { E: 4, T: 2, D: 2 }, currentResources: { E: 4, T: 2, D: 2 },
    startDate: d(7), targetDate: d(56), newDate: d(56), progress: 48, quarter: "Q1" },
  { id: "p3", name: "Ad Break Optimization", businessPoc: "Karan Joshi", productPoc: "Priya Iyer", successMetric: "+5% ad fill rate", kind: "planned", category: "AVOD", priority: 2,
    plannedResources: { E: 2, T: 1, D: 0 }, currentResources: { E: 2, T: 1, D: 0 },
    startDate: d(0), targetDate: d(28), newDate: d(28), progress: 100, quarter: "Q1", delivered: true },
  { id: "p4", name: "Frequency Capping Engine", businessPoc: "Karan Joshi", productPoc: "Vikram Singh", successMetric: "Reduce ad fatigue 20%", kind: "planned", category: "AVOD", priority: 1,
    plannedResources: { E: 3, T: 2, D: 1 }, currentResources: { E: 2, T: 2, D: 1 },
    startDate: d(14), targetDate: d(63), newDate: d(70), progress: 35, delayReason: "scope_change", quarter: "Q1" },
  { id: "p5", name: "Subscriber Onboarding Redesign", businessPoc: "Neha Verma", productPoc: "Meera Krishnan", successMetric: "+15% activation", kind: "planned", category: "B2B", priority: 2,
    plannedResources: { E: 2, T: 1, D: 2 }, currentResources: { E: 2, T: 1, D: 2 },
    startDate: d(0), targetDate: d(42), newDate: d(42), progress: 70, quarter: "Q1" },
  { id: "p6", name: "Family Profiles", businessPoc: "Sanjay Bhatt", productPoc: "Arjun Kapoor", successMetric: "+6% household retention", kind: "planned", category: "B2B", priority: 3,
    plannedResources: { E: 2, T: 1, D: 1 }, currentResources: { E: 2, T: 1, D: 1 },
    startDate: d(21), targetDate: d(70), newDate: d(70), progress: 22, quarter: "Q1" },
  { id: "p7", name: "Watch Party Beta", businessPoc: "Neha Verma", productPoc: "Sneha Reddy", successMetric: "Launch beta to 5k users", kind: "planned", category: "SVOD", priority: 3,
    plannedResources: { E: 3, T: 1, D: 1 }, currentResources: { E: 3, T: 1, D: 1 },
    startDate: d(28), targetDate: d(84), newDate: d(84), progress: 15, quarter: "Q1" },
  { id: "p8", name: "Bid Floor Experiments", businessPoc: "Karan Joshi", productPoc: "Karan Joshi", successMetric: "+3% eCPM", kind: "planned", category: "AVOD", priority: 2,
    plannedResources: { E: 2, T: 1, D: 0 }, currentResources: { E: 2, T: 1, D: 0 },
    startDate: d(7), targetDate: d(49), newDate: d(49), progress: 55, quarter: "Q1" },
  { id: "p9", name: "Referral Program v3", businessPoc: "Sanjay Bhatt", productPoc: "Divya Nair", successMetric: "+10% referred signups", kind: "planned", category: "B2B", priority: 2,
    plannedResources: { E: 2, T: 1, D: 1 }, currentResources: { E: 2, T: 1, D: 1 },
    startDate: d(14), targetDate: d(56), newDate: d(56), progress: 40, quarter: "Q1" },
  { id: "p10", name: "Offline Downloads HDR", businessPoc: "Neha Verma", productPoc: "Aanya Sharma", successMetric: "Enable HDR offline", kind: "planned", category: "SVOD", priority: 2,
    plannedResources: { E: 3, T: 2, D: 0 }, currentResources: { E: 3, T: 2, D: 0 },
    startDate: d(35), targetDate: d(84), newDate: d(84), progress: 8, quarter: "Q1" },
  { id: "p11", name: "Brand Safety Filters", businessPoc: "Karan Joshi", productPoc: "Priya Iyer", successMetric: "Block 99% unsafe inventory", kind: "planned", category: "AVOD", priority: 1,
    plannedResources: { E: 2, T: 2, D: 0 }, currentResources: { E: 2, T: 2, D: 0 },
    startDate: d(0), targetDate: d(35), newDate: d(35), progress: 100, quarter: "Q1", delivered: true },
  { id: "p12", name: "Payment Retry Engine", businessPoc: "Sanjay Bhatt", productPoc: "Meera Krishnan", successMetric: "Recover 4% failed payments", kind: "planned", category: "B2B", priority: 1,
    plannedResources: { E: 3, T: 2, D: 0 }, currentResources: { E: 3, T: 2, D: 0 },
    startDate: d(7), targetDate: d(63), newDate: d(63), progress: 50, quarter: "Q1" },
  { id: "ad1", name: "Cricket Live Stream Promo", businessPoc: "Sanjay Bhatt", productPoc: "Rohan Mehta", successMetric: "IPL final week takeover", kind: "adhoc", category: "SVOD", priority: 1,
    plannedResources: { E: 1, T: 1, D: 0 }, currentResources: { E: 1, T: 1, D: 0 },
    startDate: d(28), targetDate: d(42), newDate: d(42), progress: 60, quarter: "Q1" },
];

export const seedProjects: Project[] = raw.map((p) => ({
  ...p,
  status: deriveStatus(p.targetDate, p.newDate, !!p.delivered),
  deliveryHistory: p.targetDate !== p.newDate ? [{
    id: `h-${p.id}`, timestamp: d(20), fromDate: p.targetDate, toDate: p.newDate,
    reason: p.delayReason ?? "estimation", actor: "system", requestId: p.impactedBy?.[0],
  }] : [],
}));

export const seedRequests: AdhocRequest[] = [
  { id: "r1", title: "Cricket Live Stream Promo", description: "Leadership wants a homepage takeover for the IPL final week with a live countdown and one-tap subscribe.",
    requestedBy: "Sanjay Bhatt", successMetric: "IPL final week takeover", urgency: "high", category: "SVOD",
    resources: { E: 1, T: 1, D: 0 }, targetDate: d(42),
    impacts: [{ projectId: "p1", delayDays: 14, newDate: d(49) }],
    status: "approved", createdAt: d(20), decisionDeadline: d(22), decidedAt: d(21), decidedBy: "Neha Verma",
    decisionComment: "Strategic moment — proceed.", quarter: "Q1" },
  { id: "r2", title: "Compliance: New EU Ads Disclosure", description: "Regulatory requirement to add transparent ad disclosure UI before April rollout.",
    requestedBy: "Priya Iyer", successMetric: "EU regulatory compliance", urgency: "high", category: "AVOD",
    resources: { E: 2, T: 1, D: 1 }, targetDate: d(60),
    impacts: [{ projectId: "p4", delayDays: 7, newDate: d(77) }, { projectId: "p8", delayDays: 5, newDate: d(54) }],
    status: "awaiting_reply", createdAt: d(40), decisionDeadline: d(44), quarter: "Q1" },
  { id: "r3", title: "Partner Launch: Reliance Bundle", description: "Bundle integration with telco partner — needs custom signup flow.",
    requestedBy: "Karan Joshi", successMetric: "Bundle 500k new subs", urgency: "medium", category: "B2B",
    resources: { E: 2, T: 1, D: 1 }, targetDate: d(70),
    impacts: [{ projectId: "p5", delayDays: 10, newDate: d(52) }, { projectId: "p9", delayDays: 14, newDate: d(70) }],
    status: "awaiting_reply", createdAt: d(42), decisionDeadline: d(48), quarter: "Q1" },
];

export const seedAudit: AuditEntry[] = [
  { id: "a1", timestamp: d(20), actor: "Sanjay Bhatt", type: "request_created", summary: "Raised ad-hoc request: Cricket Live Stream Promo", requestId: "r1" },
  { id: "a2", timestamp: d(21), actor: "Neha Verma", type: "approved", summary: "Approved Cricket Live Stream Promo — delays Continue Watching v2 by 14 days", requestId: "r1" },
  { id: "a3", timestamp: d(21), actor: "system", type: "timeline_shift", summary: "Continue Watching v2 shifted by +14 days", requestId: "r1", projectId: "p1" },
  { id: "a4", timestamp: d(40), actor: "Priya Iyer", type: "request_created", summary: "Raised ad-hoc request: EU Ads Disclosure", requestId: "r2" },
  { id: "a5", timestamp: d(42), actor: "Karan Joshi", type: "request_created", summary: "Raised ad-hoc request: Reliance Bundle", requestId: "r3" },
];
