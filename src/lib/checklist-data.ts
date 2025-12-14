import type { Category } from './types';

export const CHECKLIST_DATA: Category[] = [
  {
    id: 'setup',
    title: 'Strategy & Setup',
    tasks: [
      {
        id: 'task-1',
        label: 'Create Event Landing Page',
        subcategory: 'Marketing & Design',
        status: 'incomplete',
        what: 'Design a central hub containing all event details, agenda, speaker bios, and FAQ. This is your primary conversion point.',
        why: 'A professional landing page increases attendee trust and can boost registration conversion rates by up to 30%.',
        help: {
          text: 'Use our drag-and-drop builder to launch a branded page in under 5 minutes. No coding required.',
          button: {
            text: 'Open Page Builder',
            url: '#',
          },
        },
      },
      {
        id: 'task-2',
        label: 'Define Target Audience',
        subcategory: 'Strategy',
        status: 'incomplete',
        what: 'Clearly identify who your event is for. This influences your marketing, content, and pricing decisions.',
        why: 'A well-defined audience leads to more effective marketing spend and higher attendee satisfaction.',
        help: {
          text: 'Use our analytics tools to understand demographic data from past events.',
          button: {
            text: 'View Analytics',
            url: '#',
          },
        },
      },
      {
        id: 'task-3',
        label: 'Draft Event Budget',
        subcategory: 'Finance',
        status: 'incomplete',
        what: 'Outline all potential expenses (venue, marketing, staff) and projected revenue streams (tickets, sponsors).',
        why: 'A detailed budget prevents overspending and ensures financial viability from the start.',
        help: {
          text: 'Download our pre-made budget template to get a head start on your financial planning.',
          button: {
            text: 'Download Template',
            url: '#',
          },
        },
      },
    ],
  },
  {
    id: 'logistics',
    title: 'Logistics & Operations',
    tasks: [
      {
        id: 'task-4',
        label: 'Finalize Venue Booking',
        subcategory: 'Venue',
        status: 'incomplete',
        what: 'Secure and sign the contract for your event location. Confirm capacity, amenities, and insurance requirements.',
        why: 'Booking your venue early is critical as it dictates event date, capacity, and logistical planning.',
        help: {
          text: 'Explore our network of partner venues to find exclusive deals and availability.',
          button: {
            text: 'Browse Venues',
            url: '#',
          },
        },
      },
      {
        id: 'task-5',
        label: 'Setup Check-in System',
        subcategory: 'On-site Tech',
        status: 'incomplete',
        what: 'Prepare the system for scanning tickets and checking in attendees. Test hardware and train staff.',
        why: 'A smooth check-in process is the first impression attendees have of your event. Avoid long queues.',
        help: {
          text: 'Use the MakeMyPass Organizer App for seamless QR code scanning and real-time attendance tracking.',
          button: {
            text: 'Download App',
            url: '#',
          },
        },
      },
      {
        id: 'task-6',
        label: 'Arrange On-site Security',
        subcategory: 'Safety',
        status: 'incomplete',
        what: 'Hire and brief a security team based on your event size and venue requirements.',
        why: 'Ensures attendee safety, manages crowd control, and provides a secure environment for everyone.',
        help: {
          text: 'Our platform can connect you with certified security providers in your area.',
          button: {
            text: 'Find Providers',
            url: '#',
          },
        },
      },
    ],
  },
  {
    id: 'marketing',
    title: 'Ticketing & Marketing',
    tasks: [
      {
        id: 'task-7',
        label: 'Set Up Ticket Tiers',
        subcategory: 'Ticketing',
        status: 'incomplete',
        what: 'Create different ticket types (e.g., Early Bird, VIP, General Admission) with varying prices and perks.',
        why: 'Tiered pricing creates urgency (Early Bird) and offers options for different budgets, maximizing potential revenue.',
        help: {
          text: 'Easily create and manage multiple ticket types, set sales dates, and apply limits with our ticketing tools.',
          button: {
            text: 'Configure Tickets',
            url: '#',
          },
        },
      },
      {
        id: 'task-8',
        label: 'Install Meta Pixel',
        subcategory: 'Analytics',
        status: 'incomplete',
        what: 'Add a tracking pixel to your event page to monitor ad performance and retarget website visitors.',
        why: 'Pixel tracking is essential for measuring ROI on your social media ads and understanding user behavior.',
        help: {
          text: 'Simply paste your Pixel ID into your dashboard settings. We handle the rest of the integration.',
          button: {
            text: 'Go to Settings',
            url: '#',
          },
        },
      },
      {
        id: 'task-9',
        label: 'Launch Email Campaign',
        subcategory: 'Promotion',
        status: 'incomplete',
        what: 'Announce your event and ticket sales to your email list. Schedule follow-up emails to drive conversions.',
        why: 'Email marketing remains one of the most effective channels for converting interested leads into ticket buyers.',
        help: {
          text: 'Integrate your favorite email marketing service or use our built-in email tool to reach your audience.',
          button: {
            text: 'Setup Integration',
            url: '#',
          },
        },
      },
    ],
  },
];
