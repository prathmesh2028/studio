# **App Name**: LoanProof

## Core Features:

- Mobile Number Authentication: Secure login for beneficiaries and officers via mobile number OTP.
- Media Upload with Metadata: Allow beneficiaries to upload geo-tagged, time-stamped photos/videos of assets with loan and asset details.
- Offline Media Upload: Enable users to upload media offline, with auto-sync to Firebase Storage when online.
- Remote Review Dashboard: Officer dashboard to view submissions with filters (Pending / Approved / Flagged), media, and GPS location.
- Submission Approval/Rejection: Officers can approve or reject submissions with comments and AI validation notes.
- AI Validation Tool: Leverage a generative AI tool to provide initial validation flags based on image analysis, flagging inconsistencies for officer review.
- Reporting & Export: Generate and export reports (PDF/Excel) with submission details and approval status.

## Style Guidelines:

- Primary color: A calm, trustworthy blue (#4A8FE7) to inspire confidence.
- Background color: A soft, desaturated light-blue gray (#F0F4F7) to provide a clean, neutral backdrop.
- Accent color: An energizing green (#7ACC5D) for approvals, success messages, and key CTAs, contrasting effectively with the primary blue.
- Font pairing: 'Poppins' (sans-serif) for headlines and 'PT Sans' (sans-serif) for body text, providing a modern yet readable experience.
- Use clear, consistent icons to represent actions, status, and categories. Follow Material Design guidelines for familiarity.
- Prioritize a clean, intuitive layout with a focus on mobile-first design. Use card-based UI for media submissions and reports.
- Incorporate subtle animations for feedback and loading states to improve user experience (e.g., progress bars during uploads, confirmation animations).