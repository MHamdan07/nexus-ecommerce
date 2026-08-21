export const initialPartnerInvestments = [
  {
    id: 'INV-1001',
    partnerId: 'usr-partner-01',
    partnerName: 'Dr. Tariq Mahmood',
    tier: 'Platinum Growth Share',
    amount: 300000,
    contractDate: '2024-09-01',
    lockInPeriod: '12 Months',
    status: 'Active',
    totalProfitGenerated: 48500,
    referenceCode: 'INV-2024-0901',
    description: 'Tier-1 Logistics & High-Demand Inventory Pool Allocation'
  },
  {
    id: 'INV-1002',
    partnerId: 'usr-partner-01',
    partnerName: 'Dr. Tariq Mahmood',
    tier: 'Strategic Expansion Pool',
    amount: 200000,
    contractDate: '2024-12-01',
    lockInPeriod: '6 Months',
    status: 'Active',
    totalProfitGenerated: 20000,
    referenceCode: 'INV-2024-1201',
    description: 'Direct Import Batch & Skardu Organic Extraction Equipment'
  }
];

export const initialProfitLedger = [
  {
    id: 'PRF-801',
    partnerId: 'usr-partner-01',
    date: '2025-02-17',
    period: 'Week 07 - Feb 2025',
    investmentRef: 'INV-1001',
    investmentAmount: 300000,
    profitRate: '1.8%',
    profitAmount: 5400,
    status: 'Approved'
  },
  {
    id: 'PRF-802',
    partnerId: 'usr-partner-01',
    date: '2025-02-17',
    period: 'Week 07 - Feb 2025',
    investmentRef: 'INV-1002',
    investmentAmount: 200000,
    profitRate: '2.0%',
    profitAmount: 4000,
    status: 'Approved'
  },
  {
    id: 'PRF-803',
    partnerId: 'usr-partner-01',
    date: '2025-02-10',
    period: 'Week 06 - Feb 2025',
    investmentRef: 'INV-1001',
    investmentAmount: 300000,
    profitRate: '1.75%',
    profitAmount: 5250,
    status: 'Approved'
  },
  {
    id: 'PRF-804',
    partnerId: 'usr-partner-01',
    date: '2025-02-10',
    period: 'Week 06 - Feb 2025',
    investmentRef: 'INV-1002',
    investmentAmount: 200000,
    profitRate: '1.9%',
    profitAmount: 3800,
    status: 'Approved'
  },
  {
    id: 'PRF-805',
    partnerId: 'usr-partner-01',
    date: '2025-02-03',
    period: 'Week 05 - Feb 2025',
    investmentRef: 'INV-1001',
    investmentAmount: 300000,
    profitRate: '1.65%',
    profitAmount: 4950,
    status: 'Approved'
  }
];

export const partnerChartData = {
  '7D': [
    { date: 'Mon', profit: 1250, volume: 45000 },
    { date: 'Tue', profit: 1400, volume: 52000 },
    { date: 'Wed', profit: 1100, volume: 38000 },
    { date: 'Thu', profit: 1600, volume: 60000 },
    { date: 'Fri', profit: 1850, volume: 68000 },
    { date: 'Sat', profit: 2100, volume: 75000 },
    { date: 'Sun', profit: 1950, volume: 70000 },
  ],
  '30D': [
    { date: 'Week 1', profit: 8900, volume: 290000 },
    { date: 'Week 2', profit: 9400, volume: 310000 },
    { date: 'Week 3', profit: 10200, volume: 345000 },
    { date: 'Week 4', profit: 11500, volume: 380000 },
  ],
  '3M': [
    { date: 'Dec 2024', profit: 28500, volume: 950000 },
    { date: 'Jan 2025', profit: 34200, volume: 1120000 },
    { date: 'Feb 2025', profit: 38900, volume: 1280000 },
  ],
  '6M': [
    { date: 'Sep 2024', profit: 18000, volume: 600000 },
    { date: 'Oct 2024', profit: 22500, volume: 750000 },
    { date: 'Nov 2024', profit: 25000, volume: 820000 },
    { date: 'Dec 2024', profit: 28500, volume: 950000 },
    { date: 'Jan 2025', profit: 34200, volume: 1120000 },
    { date: 'Feb 2025', profit: 38900, volume: 1280000 },
  ],
  '1Y': [
    { date: 'Q1 2024', profit: 12000, volume: 400000 },
    { date: 'Q2 2024', profit: 28000, volume: 900000 },
    { date: 'Q3 2024', profit: 45000, volume: 1500000 },
    { date: 'Q4 2024', profit: 75000, volume: 2450000 },
    { date: 'Q1 2025', profit: 89000, volume: 2900000 },
  ]
};
