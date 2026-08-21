export const initialAuditLogs = [
  {
    id: 'LOG-301',
    adminName: 'Zubair Khan (Super Admin)',
    action: 'Approved Payment Proof',
    module: 'Payments',
    target: 'PAY-8802 (Order #ORD-10293)',
    timestamp: '2025-02-18T15:10:00Z',
    ipAddress: '111.119.187.42',
    status: 'Success',
    details: 'Verified JazzCash Transaction ID JC9928120 for Rs. 22,100.'
  },
  {
    id: 'LOG-302',
    adminName: 'Zubair Khan (Super Admin)',
    action: 'Approved Commission Payout',
    module: 'Commissions',
    target: 'COMM-501 (Ahmed Raza - Rs. 2,210)',
    timestamp: '2025-02-18T15:10:05Z',
    ipAddress: '111.119.187.42',
    status: 'Success',
    details: 'Commission automatically confirmed following payment verification.'
  },
  {
    id: 'LOG-303',
    adminName: 'Zubair Khan (Super Admin)',
    action: 'Approved Affiliate Withdrawal',
    module: 'Withdrawals',
    target: 'WDR-901 (Ahmed Raza - Net Rs. 9,500)',
    timestamp: '2025-02-12T14:30:00Z',
    ipAddress: '111.119.187.42',
    status: 'Success',
    details: 'Processed via JazzCash (Ref: JC-WDR-778810). 5% fee retained.'
  },
  {
    id: 'LOG-304',
    adminName: 'Zubair Khan (Super Admin)',
    action: 'Updated Product Stock',
    module: 'Catalog',
    target: 'Gilgit Himalayan Gold Shilajit Resin',
    timestamp: '2025-02-10T16:20:00Z',
    ipAddress: '111.119.187.42',
    status: 'Success',
    details: 'Added 50 units batch to active warehouse inventory.'
  },
  {
    id: 'LOG-305',
    adminName: 'Zubair Khan (Super Admin)',
    action: 'Configured Commission Tier Rates',
    module: 'Settings',
    target: 'Global Multi-Tier Commission Matrix',
    timestamp: '2025-01-01T09:00:00Z',
    ipAddress: '111.119.187.42',
    status: 'Success',
    details: 'Set Level 1: 10%, Level 2: 5%, Level 3: 3%, Level 4: 2%, Level 5: 1%.'
  }
];
