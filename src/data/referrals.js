export const initialReferralNetwork = [
  {
    id: 'ref-tree-01',
    sponsorCode: 'AHM482', // Ahmed Raza's tree
    levels: [
      {
        level: 1,
        rate: 0.10, // 10%
        label: 'Level 1 (Direct Referrals)',
        members: [
          {
            id: 'm-l1-01',
            name: 'Sara Khan',
            code: 'SAR912',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-01-15',
            city: 'Lahore',
            salesCount: 8,
            totalPurchases: 42000,
            commissionGenerated: 4200,
            status: 'active',
            downlineCount: 14
          },
          {
            id: 'm-l1-02',
            name: 'Hamza Malik',
            code: 'HMZ112',
            avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-01',
            city: 'Rawalpindi',
            salesCount: 4,
            totalPurchases: 26000,
            commissionGenerated: 2600,
            status: 'active',
            downlineCount: 8
          },
          {
            id: 'm-l1-03',
            name: 'Ali Hassan',
            code: 'ALI776',
            avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-01-20',
            city: 'Faisalabad',
            salesCount: 12,
            totalPurchases: 68000,
            commissionGenerated: 6800,
            status: 'active',
            downlineCount: 34
          }
        ]
      },
      {
        level: 2,
        rate: 0.05, // 5%
        label: 'Level 2 (Indirect)',
        members: [
          {
            id: 'm-l2-01',
            name: 'Bilal Farooq',
            sponsorName: 'Sara Khan',
            code: 'BIL331',
            avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-01-28',
            city: 'Gujranwala',
            salesCount: 5,
            totalPurchases: 32000,
            commissionGenerated: 1600,
            status: 'active',
            downlineCount: 6
          },
          {
            id: 'm-l2-02',
            name: 'Usman Chaudhry',
            sponsorName: 'Sara Khan',
            code: 'USM884',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-05',
            city: 'Sialkot',
            salesCount: 3,
            totalPurchases: 18500,
            commissionGenerated: 925,
            status: 'active',
            downlineCount: 4
          },
          {
            id: 'm-l2-03',
            name: 'Ayesha Siddiqua',
            sponsorName: 'Ali Hassan',
            code: 'AYE409',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-01-25',
            city: 'Multan',
            salesCount: 7,
            totalPurchases: 45000,
            commissionGenerated: 2250,
            status: 'active',
            downlineCount: 11
          }
        ]
      },
      {
        level: 3,
        rate: 0.03, // 3%
        label: 'Level 3 (Indirect)',
        members: [
          {
            id: 'm-l3-01',
            name: 'Zain Ul Abideen',
            sponsorName: 'Bilal Farooq',
            code: 'ZAI602',
            avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-10',
            city: 'Peshawar',
            salesCount: 3,
            totalPurchases: 21000,
            commissionGenerated: 630,
            status: 'active',
            downlineCount: 2
          },
          {
            id: 'm-l3-02',
            name: 'Fatima Noor',
            sponsorName: 'Ayesha Siddiqua',
            code: 'FAT991',
            avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-12',
            city: 'Islamabad',
            salesCount: 4,
            totalPurchases: 28000,
            commissionGenerated: 840,
            status: 'active',
            downlineCount: 3
          }
        ]
      },
      {
        level: 4,
        rate: 0.02, // 2%
        label: 'Level 4 (Indirect)',
        members: [
          {
            id: 'm-l4-01',
            name: 'Kamran Akmal',
            sponsorName: 'Zain Ul Abideen',
            code: 'KAM104',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-15',
            city: 'Hyderabad',
            salesCount: 2,
            totalPurchases: 14000,
            commissionGenerated: 280,
            status: 'active',
            downlineCount: 1
          },
          {
            id: 'm-l4-02',
            name: 'Hina Tariq',
            sponsorName: 'Fatima Noor',
            code: 'HIN553',
            avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-16',
            city: 'Karachi',
            salesCount: 1,
            totalPurchases: 9500,
            commissionGenerated: 190,
            status: 'active',
            downlineCount: 1
          }
        ]
      },
      {
        level: 5,
        rate: 0.01, // 1%
        label: 'Level 5 (Indirect)',
        members: [
          {
            id: 'm-l5-01',
            name: 'Omer Butt',
            sponsorName: 'Kamran Akmal',
            code: 'OME881',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
            joinedDate: '2025-02-18',
            city: 'Lahore',
            salesCount: 2,
            totalPurchases: 18500,
            commissionGenerated: 185,
            status: 'active',
            downlineCount: 0
          }
        ]
      }
    ]
  }
];
