import { placeholderImages } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  mobileNumber: string;
  role: 'beneficiary' | 'officer';
  avatarUrl: string;
};

export type Submission = {
  id: string;
  beneficiaryId: string;
  loanId: string;
  assetDetails: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  timestamp: Date;
  gps: { lat: number; lng: number };
  status: 'Pending' | 'Approved' | 'Rejected';
  aiFlags: string[];
  aiComments: string;
  officerComments?: string;
  reviewedById?: string;
  reviewedAt?: Date;
};

const users: User[] = [
  { id: 'user-1', name: 'Anjali Sharma', mobileNumber: '9876543210', role: 'beneficiary', avatarUrl: placeholderImages.find(p => p.id === 'avatar-beneficiary-1')?.imageUrl || '' },
  { id: 'user-2', name: 'Rajesh Kumar', mobileNumber: '8765432109', role: 'beneficiary', avatarUrl: placeholderImages.find(p => p.id === 'avatar-beneficiary-2')?.imageUrl || '' },
  { id: 'officer-1', name: 'Vikram Singh', mobileNumber: '7654321098', role: 'officer', avatarUrl: placeholderImages.find(p => p.id === 'avatar-officer-1')?.imageUrl || '' },
];

const submissions: Submission[] = [
  {
    id: 'sub-1',
    beneficiaryId: 'user-1',
    loanId: 'LN-AGRI-001',
    assetDetails: 'Purchase of a new Sonalika DI 745 III tractor for farming purposes.',
    mediaUrl: placeholderImages.find(p => p.id === 'submission-image-1')?.imageUrl || '',
    mediaType: 'image',
    timestamp: new Date('2024-07-20T10:30:00Z'),
    gps: { lat: 28.6139, lng: 77.2090 }, // Delhi
    status: 'Approved',
    aiFlags: [],
    aiComments: 'Asset appears to be new and matches the description. Media quality is good.',
    officerComments: 'Verified. All documents in order.',
    reviewedById: 'officer-1',
    reviewedAt: new Date('2024-07-21T14:00:00Z'),
  },
  {
    id: 'sub-2',
    beneficiaryId: 'user-2',
    loanId: 'LN-SEW-002',
    assetDetails: 'Usha Janome Allure DLX sewing machine for a small tailoring business.',
    mediaUrl: placeholderImages.find(p => p.id === 'submission-image-2')?.imageUrl || '',
    mediaType: 'image',
    timestamp: new Date('2024-07-22T11:00:00Z'),
    gps: { lat: 19.0760, lng: 72.8777 }, // Mumbai
    status: 'Pending',
    aiFlags: ['Poor Quality'],
    aiComments: 'The image is slightly blurry, making it difficult to verify the model number of the asset. The asset is visible.',
  },
  {
    id: 'sub-3',
    beneficiaryId: 'user-1',
    loanId: 'LN-SHOP-003',
    assetDetails: 'Renovation and stock for a small grocery store.',
    mediaUrl: placeholderImages.find(p => p.id === 'submission-image-3')?.imageUrl || '',
    mediaType: 'image',
    timestamp: new Date('2024-07-18T15:45:00Z'),
    gps: { lat: 28.6139, lng: 77.2090 }, // Delhi
    status: 'Rejected',
    aiFlags: ['Inconsistent Details', 'Missing Asset'],
    aiComments: 'The provided image shows a storefront, but the specific assets purchased with the loan are not visible. Details are too generic.',
    officerComments: 'Please provide photos of the specific items and renovation work done.',
    reviewedById: 'officer-1',
    reviewedAt: new Date('2024-07-19T09:12:00Z'),
  },
  {
    id: 'sub-4',
    beneficiaryId: 'user-2',
    loanId: 'LN-IT-004',
    assetDetails: 'HP Pavilion Laptop for freelance work.',
    mediaUrl: placeholderImages.find(p => p.id === 'submission-image-4')?.imageUrl || '',
    mediaType: 'image',
    timestamp: new Date('2024-07-23T09:20:00Z'),
    gps: { lat: 19.0760, lng: 72.8777 }, // Mumbai
    status: 'Pending',
    aiFlags: [],
    aiComments: 'Asset is clearly visible and appears new. No immediate issues found.',
  },
];

export const getSubmissions = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return submissions.map(submission => {
    const user = users.find(u => u.id === submission.beneficiaryId);
    return { ...submission, beneficiaryName: user?.name, beneficiaryAvatar: user?.avatarUrl };
  });
};

export const getSubmissionById = async (id: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const submission = submissions.find(s => s.id === id);
    if (!submission) return null;

    const user = users.find(u => u.id === submission.beneficiaryId);
    const officer = users.find(u => u.id === submission.reviewedById);

    return { 
        ...submission, 
        beneficiary: user,
        reviewer: officer,
    };
}

export const getSubmissionsByBeneficiary = async (beneficiaryId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return submissions.filter(s => s.beneficiaryId === beneficiaryId);
}

export const getUserById = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return users.find(u => u.id === id);
}
