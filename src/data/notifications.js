export const initialNotifications = [
  {
    id: 'notif-01',
    targetRole: 'affiliate',
    targetUserId: 'usr-affiliate-01',
    title: 'Commission Credited',
    message: 'Rs. 2,210 commission from Sara Khan (Order #ORD-10293) has been approved and credited to your wallet.',
    type: 'commission',
    read: false,
    timestamp: '2025-02-18T15:10:00Z',
    link: '/affiliate/wallet'
  },
  {
    id: 'notif-02',
    targetRole: 'affiliate',
    targetUserId: 'usr-affiliate-01',
    title: 'New Level-2 Referral Joined',
    message: 'Bilal Farooq joined your network under Sara Khan.',
    type: 'network',
    read: true,
    timestamp: '2025-01-28T09:30:00Z',
    link: '/affiliate/referrals'
  },
  {
    id: 'notif-03',
    targetRole: 'admin',
    targetUserId: 'usr-admin-01',
    title: 'Payment Verification Pending',
    message: 'Hamza Malik uploaded Easypaisa payment receipt for Rs. 10,000 (Order #ORD-10294).',
    type: 'payment',
    read: false,
    timestamp: '2025-02-19T09:20:00Z',
    link: '/admin/payments'
  },
  {
    id: 'notif-04',
    targetRole: 'admin',
    targetUserId: 'usr-admin-01',
    title: 'Withdrawal Request Submitted',
    message: 'Ahmed Raza submitted a withdrawal request for Rs. 10,000 (Net: Rs. 9,500).',
    type: 'withdrawal',
    read: false,
    timestamp: '2025-02-12T10:00:00Z',
    link: '/admin/withdrawals'
  },
  {
    id: 'notif-05',
    targetRole: 'customer',
    targetUserId: 'usr-customer-01',
    title: 'Order Status Update',
    message: 'Your order #ORD-10293 has been verified and is currently being processed.',
    type: 'order',
    read: false,
    timestamp: '2025-02-18T16:00:00Z',
    link: '/account/orders'
  },
  {
    id: 'notif-06',
    targetRole: 'partner',
    targetUserId: 'usr-partner-01',
    title: 'Weekly Profit Distributed',
    message: 'Weekly profit allocation of Rs. 9,400 has been credited for Week 07.',
    type: 'profit',
    read: false,
    timestamp: '2025-02-17T08:00:00Z',
    link: '/partner/profit'
  }
];
