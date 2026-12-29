export type MockSlug = 'dashboard' | 'pos' | 'ecommerce' | 'booking' | 'hris' | 'profile';

export interface Showcase {
  slug: MockSlug;
  num: string;
  category: string;
  headline: string;
  desc: string;
  features: string[];
  tags: string[];
  url: string;
}

export const showcases: Showcase[] = [
  {
    slug: 'dashboard',
    num: '01',
    category: 'DASHBOARD & ANALYTICS',
    headline: 'All your key business numbers, on one screen.',
    desc: 'No more opening 5 separate Excel files. Track sales, stock, and team performance in real time from anywhere.',
    features: [
      'Automatic daily, weekly, and monthly reports',
      'Sales trend charts & best-selling products',
      'Alerts when stock runs low or targets are hit',
    ],
    tags: ['Data Visualization', 'Real-time', 'Multi-role'],
    url: 'app.bisnisanda.com/dashboard',
  },
  {
    slug: 'pos',
    num: '02',
    category: 'POINT OF SALE (POS)',
    headline: 'Faster transactions, shorter queues.',
    desc: 'A modern point-of-sale app that runs in the browser. No installation needed. It works on a till computer or tablet and connects directly to stock and financial reports.',
    features: [
      'Accepts QRIS, cash, and debit cards',
      'Stock updates automatically with every sale',
      'Shift summaries & cash deposits without manual counting',
    ],
    tags: ['Offline-first', 'QRIS Ready', 'Multi-outlet'],
    url: 'kasir.kedaimu.com/pos',
  },
  {
    slug: 'ecommerce',
    num: '03',
    category: 'ONLINE STORE / E-COMMERCE',
    headline: 'Your store is open 24/7, with no extra staff salaries.',
    desc: 'Sell products across Indonesia with a tidy catalog, automatic payments, and real-time shipping rates. Orders go straight to your dashboard.',
    features: [
      'Payments: QRIS, bank virtual accounts, e-wallets, COD',
      'Automatic shipping rates from multiple couriers',
      'Catalog, promotions, and vouchers that are easy to manage yourself',
    ],
    tags: ['Payment Gateway', 'Automatic Shipping', 'SEO-friendly'],
    url: 'toko-batiknusantara.com',
  },
  {
    slug: 'booking',
    num: '04',
    category: 'BOOKING & RESERVATION SYSTEM',
    headline: 'Fully booked, without a single phone call.',
    desc: 'Clinics, salons, photo studios, futsal courts. Customers book themselves via a link and you just receive notifications. Automatic WhatsApp reminders make sure customers never forget their appointment.',
    features: [
      'Real-time calendar, no double bookings',
      'Automatic WhatsApp reminder one day before the appointment',
      'Deposits or prepayment at the time of booking',
    ],
    tags: ['Online Calendar', 'WhatsApp Alerts', 'Deposits'],
    url: 'booking.kliniksehat.com',
  },
  {
    slug: 'hris',
    num: '05',
    category: 'INTERNAL SYSTEM / HRIS',
    headline: 'Attendance, leave, and payroll sorted, hassle-free.',
    desc: 'Employees check in from their phones with GPS and a selfie, leave requests take one tap, and payslips are calculated automatically. Your HR team can finally focus on people, not paperwork.',
    features: [
      'GPS + selfie attendance, no buddy punching',
      'Automatic payroll: allowances, overtime, deductions',
      'Leave, permits, and overtime approved from managers\' phones',
    ],
    tags: ['Multi-branch', 'Digital Payslips', 'Audit Trail'],
    url: 'hr.perusahaananda.com/absensi',
  },
  {
    slug: 'profile',
    num: '06',
    category: 'COMPANY PROFILE WEBSITE',
    headline: 'A first impression that earns client trust.',
    desc: 'When prospective clients search for your company on Google, what do they see? A professional website with a convincing portfolio is your best salesperson: it works 24/7 with no commission.',
    features: [
      'Search engine optimization so prospects can find you easily',
      'Lead forms go straight to your WhatsApp',
      'Loads in under 2 seconds, with a green PageSpeed score',
    ],
    tags: ['SEO', 'Fast Loading', 'Lead Generation'],
    url: 'www.kontraktor-bangunperkasa.co.id',
  },
];
