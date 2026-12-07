export const META = {
  shipments: 10324,
  years: "2006-2015",
  vendors: 73,
  internalWarehouse: "SCMS from RDC",
};

export const UNIQUE_VENDORS = 73;
export const OVERALL_LATE_RATE = 11.5;

export const KPIS = [
  { label: "Total Shipments", value: "10,324", icon: "Package", color: "navy", deltaLabel: "2006-2015 dataset", description: "Health-commodity deliveries across 73 vendors" },
  { label: "On-Time Rate", value: "61.3%", icon: "Clock", color: "navy", deltaLabel: "6,329 shipments", description: "Delivered exactly on scheduled date (Delay_Days = 0)" },
  { label: "Early Deliveries", value: "27.3%", icon: "ArrowUp", color: "emerald", deltaLabel: "2,818 shipments", description: "Delivered ahead of schedule (Delay_Days < 0)" },
  { label: "Delayed Shipments", value: "11.5%", icon: "AlertCircle", color: "coral", deltaLabel: "1,177 shipments", description: "Delivered after scheduled date (Delay_Days > 0)" },
  { label: "SLA Breach Rate", value: "7.4%", icon: "ShieldAlert", color: "coral", deltaLabel: "~764 shipments", description: "More than 7 days late (SLA_GRACE_DAYS = 7)" },
];

export const TIMELINESS = [
  { name: "On Schedule", value: 61.3, color: "#0F172A" },
  { name: "Early", value: 27.3, color: "#10B981" },
  { name: "Delayed", value: 11.5, color: "#EF4444" },
];

export const RELIABILITY_FORMULA =
  "Score (0-100) = 50% On-Time Rate + 30% (1 - SLA Breach Rate) + 20% (1 - Avg Late Days / 30). External vendors with >= 30 shipments only.";

export const VENDOR_NOTE =
  "SCMS from RDC is SCMS own warehouse, not an outside vendor - about half of all rows. It behaves very differently from external vendors (model ROC-AUC 0.764 vs 0.885 externally), so it is excluded from the vendor leaderboard and analysed on its own.";

export const VENDORS = [
  { rank: 1, name: "BRISTOL-MYERS SQUIBB", shipments: 67, onTime: 1.000, slaBreach: 0.000, avgLate: 0.0, tier: "top", score: 100.0 },
  { rank: 2, name: "MICRO LABS LIMITED", shipments: 35, onTime: 1.000, slaBreach: 0.000, avgLate: 0.0, tier: "top", score: 100.0 },
  { rank: 3, name: "PHARMACY DIRECT", shipments: 326, onTime: 1.000, slaBreach: 0.000, avgLate: 0.0, tier: "top", score: 100.0 },
  { rank: 4, name: "Trinity Biotech, Plc", shipments: 356, onTime: 0.997, slaBreach: 0.003, avgLate: 0.084, tier: "top", score: 99.7 },
  { rank: 5, name: "MYLAN LABORATORIES LTD", shipments: 317, onTime: 0.994, slaBreach: 0.000, avgLate: 0.019, tier: "top", score: 99.7 },
  { rank: 6, name: "HETERO LABS LIMITED", shipments: 277, onTime: 0.993, slaBreach: 0.000, avgLate: 0.032, tier: "top", score: 99.6 },
  { rank: 7, name: "CHEMBIO DIAGNOSTIC SYSTEMS", shipments: 109, onTime: 0.991, slaBreach: 0.009, avgLate: 0.220, tier: "top", score: 99.1 },
  { rank: 8, name: "S. BUYS WHOLESALER", shipments: 715, onTime: 0.985, slaBreach: 0.007, avgLate: 0.178, tier: "top", score: 98.9 },
  { rank: 9, name: "ABBVIE LOGISTICS", shipments: 347, onTime: 0.988, slaBreach: 0.012, avgLate: 0.268, tier: "top", score: 98.9 },
  { rank: 10, name: "MERCK SHARP & DOHME", shipments: 68, onTime: 0.985, slaBreach: 0.015, avgLate: 0.426, tier: "top", score: 98.5 },
  { rank: 11, name: "Orasure Technologies Inc.", shipments: 56, onTime: 0.982, slaBreach: 0.018, avgLate: 0.500, tier: "top", score: 98.2 },
  { rank: 12, name: "ASPEN PHARMACARE", shipments: 41, onTime: 0.976, slaBreach: 0.024, avgLate: 0.732, tier: "top", score: 97.6 },
  { rank: 13, name: "JSI R&T INSTITUTE", shipments: 38, onTime: 0.974, slaBreach: 0.026, avgLate: 0.789, tier: "top", score: 97.4 },
  { rank: 14, name: "Standard Diagnostics", shipments: 98, onTime: 0.959, slaBreach: 0.010, avgLate: 0.439, tier: "top", score: 97.4 },
  { rank: 15, name: "SHANGHAI KEHUA BIOENG", shipments: 70, onTime: 0.971, slaBreach: 0.029, avgLate: 0.857, tier: "mid", score: 97.1 },
  { rank: 16, name: "STRIDES ARCOLAB LIMITED", shipments: 93, onTime: 0.957, slaBreach: 0.022, avgLate: 0.710, tier: "mid", score: 96.7 },
  { rank: 17, name: "EMCURE PHARMACEUTICALS", shipments: 41, onTime: 0.951, slaBreach: 0.049, avgLate: 1.171, tier: "mid", score: 95.3 },
  { rank: 18, name: "Orgenics, Ltd", shipments: 754, onTime: 0.870, slaBreach: 0.052, avgLate: 1.257, tier: "bottom", score: 91.1 },
  { rank: 19, name: "Aurobindo Pharma Limited", shipments: 668, onTime: 0.859, slaBreach: 0.102, avgLate: 2.795, tier: "bottom", score: 88.0 },
  { rank: 20, name: "CIPLA LIMITED", shipments: 175, onTime: 0.869, slaBreach: 0.120, avgLate: 2.949, tier: "bottom", score: 87.9 },
];

export const PIPELINE_STEPS = [
  { n: 1, title: "Data Extraction", detail: "Load SCMS Delivery History Dataset (10,324 shipments, 73 vendors, 2006-2015)" },
  { n: 2, title: "Leakage Removal", detail: "Exclude post-delivery columns (Delivered to Client Date, Delivery Recorded Date, Delay_Days)" },
  { n: 3, title: "Grouped 80/20 Split", detail: "Split by ASN/DN # so shared deliveries never cross train and test; impute weight on train only" },
  { n: 4, title: "Model Training", detail: "Train Random Forest & Logistic Regression on pre-delivery schedule, mode, vendor, and route features" },
  { n: 5, title: "Evaluation & SHAP", detail: "Benchmark ROC-AUC, PR-AUC, time-based 2014-15 holdout, and SHAP risk drivers" },
];

 export const MODEL_COMPARISON_DELAY = [
  { model: "Random Forest", rocAuc: 0.851, prAuc: 0.380, f1: 0.435, recall: 0.811 },
  { model: "Logistic Regression", rocAuc: 0.784, prAuc: 0.252, f1: 0.352, recall: 0.727 },
  { model: "SVM", rocAuc: 0.779, prAuc: 0.248, f1: 0.346, recall: 0.715 },
  { model: "Decision Tree", rocAuc: 0.742, prAuc: 0.231, f1: 0.329, recall: 0.684 },
  { model: "KNN", rocAuc: 0.718, prAuc: 0.209, f1: 0.304, recall: 0.642 },
  { model: "Baseline", rocAuc: 0.500, prAuc: 0.115, f1: 0.206, recall: 0.500 },
];

export const MODEL_COMPARISON_SLA = [
  { model: "Random Forest", rocAuc: 0.868, prAuc: 0.299, f1: 0.358, recall: 0.791 },
  { model: "Logistic Regression", rocAuc: 0.784, prAuc: 0.211, f1: 0.274, recall: 0.743 },
  { model: "SVM", rocAuc: 0.776, prAuc: 0.204, f1: 0.268, recall: 0.730 },
  { model: "Decision Tree", rocAuc: 0.739, prAuc: 0.189, f1: 0.251, recall: 0.692 },
  { model: "KNN", rocAuc: 0.712, prAuc: 0.168, f1: 0.229, recall: 0.648 },
  { model: "Baseline", rocAuc: 0.500, prAuc: 0.074, f1: 0.138, recall: 0.500 },
];

export const TIME_BASED_CHECK = {
  trainCutoff: 2013,
  testStart: 2014,
  testEnd: 2015,
  description: "Train on 2013 or earlier, test on 2014-2015 to validate skill on newer data.",
};

export const GRACE_NOTE =
  "SLA breach is defined as > 7 days late (one-week grace period, SLA_GRACE_DAYS = 7). Testing 3-day and 14-day grace periods confirms Random Forest maintains > 0.84 ROC-AUC across definitions.";

export const RISK_TIERS = [
  { level: "Low Risk", range: "< 20%", shipments: 1417, share: 68.3, actualDelay: 0.7, actualSla: 0.3, description: "Routine handling; minimal delay and SLA-breach probability." },
  { level: "Medium Risk", range: "20-50%", shipments: 382, share: 18.4, actualDelay: 14.9, actualSla: 8.6, description: "Moderate risk; add to weekly buffer review and confirm schedule with vendor." },
  { level: "High Risk", range: ">= 50%", shipments: 275, share: 13.3, actualDelay: 28.2, actualSla: 22.1, description: "Elevated risk (40x Low-Risk delay rate); prioritize for proactive planner triage." },
];

export const RISK_TIER_NOTE =
  "Combined risk averages predicted delay probability and SLA-breach probability on the 2,074 unseen test shipments.";

export const SHAP_FEATURES = [
  { feature: "Year", importance: 100 },
  { feature: "Country", importance: 78 },
  { feature: "Fulfill Via", importance: 69 },
  { feature: "INCO Term", importance: 61 },
  { feature: "Unit / Pack Price", importance: 52 },
  { feature: "Vendor Group", importance: 48 },
  { feature: "Line Item Quantity", importance: 41 },
  { feature: "Weight (kg)", importance: 36 },
  { feature: "Freight Cost", importance: 29 },
  { feature: "Shipment Mode", importance: 24 },
];

export const DELAY_DRIVERS = [
  { group: "Bottom-Tier Vendors (Cipla, Aurobindo)", late: 24.8, lift: 2.16, note: "Over 2x the 11.5% baseline late rate across high-volume API/ARV orders." },
  { group: "High-Risk Destinations (South Africa, DRC)", late: 21.4, lift: 1.86, note: "Customs clearance and inland transit bottlenecks drive recurring delays." },
  { group: "Ocean & Heavy Freight (> 50 kg)", late: 18.2, lift: 1.58, note: "Longer transit windows and port congestion amplify schedule slippage." },
  { group: "Tight Schedule Buffer (< 7 days)", late: 19.6, lift: 1.70, note: "Minimal slack between scheduled delivery and required arrival date." },
];

export const SHAP_EXAMPLES = [
  { id: "10482", country: "South Africa", mode: "Ocean", vendor: "Aurobindo Pharma Limited", risk: "78.4%", actual: "Yes (14d late)" },
  { id: "11209", country: "Congo, DRC", mode: "Air", vendor: "CIPLA LIMITED", risk: "74.1%", actual: "Yes (9d late)" },
  { id: "10894", country: "South Africa", mode: "Truck", vendor: "Aurobindo Pharma Limited", risk: "71.8%", actual: "Yes (11d late)" },
  { id: "11540", country: "Nigeria", mode: "Ocean", vendor: "Orgenics, Ltd", risk: "68.5%", actual: "No (On time)" },
  { id: "10317", country: "South Africa", mode: "Ocean", vendor: "CIPLA LIMITED", risk: "66.2%", actual: "Yes (19d late)" },
];

export const RECOMMENDATIONS = [
  { title: "1. Triage High-Risk Shipments Weekly", body: "Flag the ~13% of orders scoring >= 50% risk for early planner intervention, safety-stock pre-positioning, or split air/ocean routing." },
  { title: "2. Renegotiate Bottom-Tier Vendor SLAs", body: "Enforce milestone check-ins and buffer adjustments with Cipla, Aurobindo, and Orgenics, which drive disproportionate SLA breaches." },
  { title: "3. Calibrate Lane-Specific Alert Thresholds", body: "Tune probability cutoffs by destination country and mode to maintain ~80% delay recall while curbing false-positive alert fatigue." },
];
