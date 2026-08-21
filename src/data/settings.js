export const initialSettings = {
  general: {
    siteName: 'NEXUS Global Commerce & Affiliate Network',
    supportEmail: 'support@nexuscommerce.com',
    supportPhone: '+92 42 35889921',
    currency: 'PKR',
    currencySymbol: 'Rs.',
    taxRate: 0,
    flatShippingFee: 250,
    freeShippingThreshold: 5000,
    taxPercentage: 0
  },
  commissions: {
    1: 0.10, // 10% Level 1
    2: 0.05, // 5% Level 2
    3: 0.03, // 3% Level 3
    4: 0.02, // 2% Level 4
    5: 0.01  // 1% Level 5
  },
  withdrawals: {
    minimumAmount: 1000,
    maximumAmount: 250000,
    feePercent: 5.0, // 5%
    processingDays: '1-2 Business Days',
    payoutSchedule: 'Instant / Within 24h',
    supportedMethods: ['JazzCash', 'Easypaisa', 'Bank Transfer', 'USDT (TRC20)']
  },
  paymentGateways: {
    jazzcash: {
      enabled: true,
      accountTitle: 'NEXUS COMMERCE SMC-PVT LTD',
      tillNumber: '882910',
      mobileNumber: '0300-8899221',
      qrImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop',
      instructions: 'Send money to Till ID 882910 or JazzCash Mobile 0300-8899221. Take screenshot with visible TID.'
    },
    easypaisa: {
      enabled: true,
      accountTitle: 'NEXUS COMMERCE SMC-PVT LTD',
      tillNumber: '772183',
      mobileNumber: '0345-9988112',
      qrImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop',
      instructions: 'Send payment to Easypaisa Till 772183. Upload screenshot with 11-digit Transaction ID.'
    },
    bankTransfer: {
      enabled: true,
      bankName: 'Meezan Bank Ltd',
      accountTitle: 'NEXUS COMMERCE PRIVATE LIMITED',
      accountNumber: '0102010992810091',
      iban: 'PK44MEZN000102010992810091',
      branch: 'DHA Phase 5 Commercial, Lahore',
      instructions: 'Transfer funds via IBFT / Raast to the IBAN above. Upload official bank transfer receipt slip.'
    },
    crypto: {
      enabled: true,
      network: 'USDT (TRC-20 & BEP-20)',
      walletAddress: 'TYrN299xLpQ88ZkMa18xV91bKj9v8e7u4w',
      instructions: 'Send equivalent USDT amount and submit the TXID hash.'
    },
    cashOnDelivery: {
      enabled: true,
      maxOrderLimit: 30000,
      instructions: 'Pay cash upon delivery at your doorstep across all cities in Pakistan.'
    }
  }
};
