export const initialOrders = [
  {
    id: 'ORD-10293',
    userId: 'usr-customer-01',
    customerName: 'Sara Khan',
    customerEmail: 'customer@example.com',
    customerPhone: '+92 301 5550192',
    date: '2025-02-18T14:30:00Z',
    items: [
      {
        productId: 'prod-watch-01',
        name: 'Aethelgard Chronograph Royal Sapphire',
        price: 18500,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop'
      },
      {
        productId: 'prod-herb-01',
        name: 'Gilgit Himalayan Gold Shilajit Resin (50g)',
        price: 4500,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=800&auto=format&fit=crop'
      }
    ],
    subtotal: 23000,
    shippingFee: 250,
    discountAmount: 1150,
    total: 22100,
    paymentMethod: 'JazzCash',
    paymentStatus: 'Approved',
    orderStatus: 'Processing',
    shippingAddress: {
      fullName: 'Sara Khan',
      phone: '+92 301 5550192',
      address: 'House 42, Block G, Model Town',
      city: 'Lahore',
      postalCode: '54000'
    },
    affiliateAttribution: {
      referralCode: 'AHM482',
      affiliateName: 'Ahmed Raza',
      level: 1,
      commissionRate: 0.10,
      commissionAmount: 2210,
      commissionStatus: 'Approved'
    },
    timeline: [
      { status: 'Order Placed', time: '2025-02-18 14:30', description: 'Order placed by Sara Khan via Web' },
      { status: 'Payment Submitted', time: '2025-02-18 14:35', description: 'JazzCash receipt proof submitted (TxID: JC9928120)' },
      { status: 'Payment Verified', time: '2025-02-18 15:10', description: 'Payment verified and approved by Admin' },
      { status: 'Processing', time: '2025-02-18 16:00', description: 'Items gathered from Lahore warehouse and packed' }
    ]
  },
  {
    id: 'ORD-10294',
    userId: 'usr-customer-02',
    customerName: 'Hamza Malik',
    customerEmail: 'hamza.malik@example.com',
    customerPhone: '+92 345 8899221',
    date: '2025-02-19T09:15:00Z',
    items: [
      {
        productId: 'prod-cloth-01',
        name: 'Imperial Raw Silk Embroidered Kurta Set',
        price: 9800,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop'
      }
    ],
    subtotal: 9800,
    shippingFee: 200,
    discountAmount: 0,
    total: 10000,
    paymentMethod: 'Easypaisa',
    paymentStatus: 'Pending Verification',
    orderStatus: 'Payment Verification',
    shippingAddress: {
      fullName: 'Hamza Malik',
      phone: '+92 345 8899221',
      address: 'House 18, Street 4, Bahria Town Phase 4',
      city: 'Rawalpindi',
      postalCode: '46000'
    },
    affiliateAttribution: {
      referralCode: 'AHM482',
      affiliateName: 'Ahmed Raza',
      level: 1,
      commissionRate: 0.10,
      commissionAmount: 1000,
      commissionStatus: 'Pending'
    },
    timeline: [
      { status: 'Order Placed', time: '2025-02-19 09:15', description: 'Order created with Easypaisa option' },
      { status: 'Payment Submitted', time: '2025-02-19 09:20', description: 'Proof uploaded (TxID: EP-7721839). Pending admin review.' }
    ]
  },
  {
    id: 'ORD-10288',
    userId: 'usr-customer-01',
    customerName: 'Sara Khan',
    customerEmail: 'customer@example.com',
    customerPhone: '+92 301 5550192',
    date: '2025-02-10T11:00:00Z',
    items: [
      {
        productId: 'prod-acc-01',
        name: 'AuraSound Pro ANC Wireless Earbuds',
        price: 6800,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop'
      }
    ],
    subtotal: 13600,
    shippingFee: 0,
    discountAmount: 500,
    total: 13100,
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Approved',
    orderStatus: 'Delivered',
    shippingAddress: {
      fullName: 'Sara Khan',
      phone: '+92 301 5550192',
      address: 'House 42, Block G, Model Town',
      city: 'Lahore',
      postalCode: '54000'
    },
    affiliateAttribution: {
      referralCode: 'AHM482',
      affiliateName: 'Ahmed Raza',
      level: 1,
      commissionRate: 0.10,
      commissionAmount: 1310,
      commissionStatus: 'Approved'
    },
    timeline: [
      { status: 'Order Placed', time: '2025-02-10 11:00', description: 'Order placed' },
      { status: 'Payment Verified', time: '2025-02-10 11:45', description: 'Bank transfer confirmed' },
      { status: 'Processing', time: '2025-02-10 14:00', description: 'Packed & dispatched' },
      { status: 'Shipped', time: '2025-02-11 10:00', description: 'TCS Tracking # 992810012' },
      { status: 'Delivered', time: '2025-02-12 16:20', description: 'Package signed and received' }
    ]
  },
  {
    id: 'ORD-10295',
    userId: 'usr-customer-03',
    customerName: 'Danish Qureshi',
    customerEmail: 'danish.q@example.com',
    customerPhone: '+92 334 1122334',
    date: '2025-02-20T18:00:00Z',
    items: [
      {
        productId: 'prod-watch-02',
        name: 'Vanguard Obsidian Skeleton Automatic',
        price: 26500,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=800&auto=format&fit=crop'
      }
    ],
    subtotal: 26500,
    shippingFee: 0,
    discountAmount: 0,
    total: 26500,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    orderStatus: 'Shipped',
    shippingAddress: {
      fullName: 'Danish Qureshi',
      phone: '+92 334 1122334',
      address: 'House 88, Street 9, DHA Phase 6',
      city: 'Karachi',
      postalCode: '75500'
    },
    affiliateAttribution: {
      referralCode: 'AHM482',
      affiliateName: 'Ahmed Raza',
      level: 2,
      commissionRate: 0.05,
      commissionAmount: 1325,
      commissionStatus: 'Pending'
    },
    timeline: [
      { status: 'Order Placed', time: '2025-02-20 18:00', description: 'COD order confirmed via SMS' },
      { status: 'Processing', time: '2025-02-21 09:00', description: 'Dispatched with Leopards Courier' },
      { status: 'Shipped', time: '2025-02-21 11:30', description: 'Consignment # LPC-882910' }
    ]
  }
];
