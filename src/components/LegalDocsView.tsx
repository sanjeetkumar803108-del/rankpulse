import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  Database,
  FileText,
  Lock,
  Mail,
  Scale,
  ShieldCheck,
  Smartphone,
  Trash2,
  UserCheck,
} from 'lucide-react';

export type LegalDocType = 'privacy' | 'terms';

interface LegalDocsViewProps {
  doc: LegalDocType;
  onSwitchDoc: (doc: LegalDocType) => void;
  onBack: () => void;
}

interface ClauseItem {
  title: string;
  icon: React.ReactNode;
  points: string[];
}

const PRIVACY_CLAUSES: ClauseItem[] = [
  {
    title: '1. Scope & Indian Legal Compliance',
    icon: <Scale className="w-4 h-4 text-sky-500" />,
    points: [
      'This Privacy Policy applies to the RankPulse web and mobile application and is drafted in accordance with the Information Technology Act, 2000, the IT (Reasonable Security Practices and Procedures) Rules, 2011, and India’s Digital Personal Data Protection (DPDP) Act, 2023.',
      'RankPulse is built for NEET UG and JEE Main preparation with a zero-ads, student-first design.',
    ],
  },
  {
    title: '2. Information You Provide & Study Data',
    icon: <Database className="w-4 h-4 text-indigo-500" />,
    points: [
      'Account & Profile Details: Your display name, email address (via Firebase Email/Password or Google Sign-In), target exam stream (NEET UG / JEE Main), target exam year (2027 / 2028), and target score. Passwords are handled securely by Firebase Authentication and are never stored in plaintext on your device.',
      'Preparation Activity: Solved PYQs, practice session responses, mistake tags, bookmarked questions & custom tags, starred formulas, revised chapter markers, AI Topic Studio notes/flashcards, preparation tracker status, mock test attempts, daily study progress/goals, and app settings.',
    ],
  },
  {
    title: '3. Local + Cloud Storage (Firebase) & Zero Data Selling',
    icon: <Lock className="w-4 h-4 text-emerald-500" />,
    points: [
      'Local-First + Cloud Backup: RankPulse stores your study workspace locally on your device (localStorage) for instant offline access, and when you sign in, securely syncs your profile, test history, bookmarks, mistakes, starred formulas, and revision progress over HTTPS to Google Firebase (Authentication & Cloud Firestore) so your data stays safe across app updates and device changes.',
      'AI Study Requests: When you use AI Mentor, AI Topic Studio, or Recovery Notes, only your topic or question query is sent to our backend AI service to generate study material; your personal identity is not sold or shared.',
      'No Ad Trackers or Data Brokerage: RankPulse does not display third-party advertisements and does not sell, rent, or trade your personal or academic data to coaching marketers or data brokers.',
    ],
  },
  {
    title: '4. Device Permissions & Hardware Access',
    icon: <Smartphone className="w-4 h-4 text-amber-500" />,
    points: [
      'Haptic Vibration: Triggered only on wrong answers when "Vibration on Wrong Answer" is enabled in Settings.',
      'Notifications (Optional): Browser/device notification permission is requested only when you explicitly toggle on "Study Reminders" in Settings, and can be revoked anytime from your browser or phone settings.',
      'No Unnecessary Sensors: RankPulse does not access or collect your GPS location, contacts, camera, microphone, or SMS.',
    ],
  },
  {
    title: '5. Student & Minor Privacy (DPDP Act, 2023)',
    icon: <UserCheck className="w-4 h-4 text-violet-500" />,
    points: [
      'Many NEET & JEE aspirants using RankPulse are under 18 years of age. Under Section 9 of India’s DPDP Act, 2023, students below 18 should use the platform with parent or legal guardian consent and supervision.',
      'RankPulse does not engage in behavioral tracking, profiling for advertising, or targeted marketing toward minors.',
    ],
  },
  {
    title: '6. Your Rights: Access, Correction & Instant Erasure',
    icon: <Trash2 className="w-4 h-4 text-rose-500" />,
    points: [
      'Right to Correction: Update your name, exam stream, target year, or target score anytime via Profile → Edit.',
      'Right to Erasure: Tap Profile → Settings → Delete All Data (with confirmation) at any time to permanently erase all locally saved data, clear your synced Cloud Firestore study record, and sign out of Firebase Authentication.',
    ],
  },
  {
    title: '7. Grievance Redressal & Contact (India)',
    icon: <Mail className="w-4 h-4 text-cyan-500" />,
    points: [
      'In compliance with the IT Rules, 2021, for privacy queries, data complaints, or grievance redressal, contact the RankPulse Grievance Desk at support@rankpulse.in.',
      'We aim to acknowledge all genuine student/guardian grievances within 24–72 hours and resolve them within the statutory timeframe under Indian law.',
    ],
  },
];

const TERMS_CLAUSES: ClauseItem[] = [
  {
    title: '1. Acceptance & Student Eligibility',
    icon: <UserCheck className="w-4 h-4 text-sky-500" />,
    points: [
      'By accessing or using RankPulse, you agree to these Terms of Service governed by the Indian Contract Act, 1872 and applicable Indian laws.',
      'If you are under 18 years of age, you confirm that you are using RankPulse with the knowledge and consent of a parent or legal guardian.',
    ],
  },
  {
    title: '2. No Official Affiliation Claim (NTA / NMC / IITs / NCERT)',
    icon: <AlertTriangle className="w-4 h-4 text-amber-500" />,
    points: [
      'RankPulse is a private, independent educational practice platform. It is NOT affiliated with, sponsored by, endorsed by, or officially connected to NTA (National Testing Agency), NMC (National Medical Commission), IITs / Joint Admission Board (JAB), NCERT, or any Government authority.',
      'All exam names (NEET UG, JEE Main), syllabus references, NCERT Exemplar mentions, and Past Year Questions (PYQs) are used strictly for educational identification and student practice.',
      'For official exam notices, registration, admit cards, syllabi, and final answer keys, always rely exclusively on official NTA, NMC, IIT, and NCERT portals.',
    ],
  },
  {
    title: '3. Academic Accuracy, AI Roadmap & Rank Predictor',
    icon: <BookOpenCheck className="w-4 h-4 text-emerald-500" />,
    points: [
      'Rank Predictor & Percentiles: Estimated All-India Ranks (24 Lakh NEET / 14 Lakh JEE scale), cutoffs, and Score Jump simulations are mathematical estimates derived from historical trends — they do not guarantee actual NTA/IIT exam scores, ranks, or admissions.',
      'Solutions & AI 3-Day Plan: Chapterwise explanations, mentor notes, and recovery roadmaps are educational study aids. Always verify critical exam rules and official answer keys directly with official NTA / NCERT notifications.',
    ],
  },
  {
    title: '4. Personal Study License & Fair Use',
    icon: <ShieldCheck className="w-4 h-4 text-indigo-500" />,
    points: [
      'RankPulse grants you a personal, non-transferable, non-commercial license to practice PYQs, mock tests, PDFs, and study tools for your own exam preparation.',
      'Automated scraping, bulk extraction, commercial redistribution, re-uploading of our curated solution banks, or tampering with application binaries is strictly prohibited under the Copyright Act, 1957 and IT Act, 2000.',
    ],
  },
  {
    title: '5. Plans, Pricing & Preview Mode Transparency',
    icon: <FileText className="w-4 h-4 text-violet-500" />,
    points: [
      'Paid plans shown in RankPulse (e.g., PYQ Mastery Pass ₹49, Real Exam Pro ₹499, Ultra Mentor ₹999) are displayed in Indian Rupees (INR). When live payment gateways (UPI / Google Play Billing) are enabled in production, purchases are subject to India’s Consumer Protection Act, 2019 and Consumer Protection (E-Commerce) Rules, 2020.',
      'In preview/demo builds where "Frontend Demo Checkout" is indicated, activating a pass unlocks features locally on your device without processing real financial charges.',
    ],
  },
  {
    title: '6. Limitation of Liability & Service Availability',
    icon: <Scale className="w-4 h-4 text-rose-500" />,
    points: [
      'RankPulse is provided on an "as-is" and "as-available" basis. While we strive for 100% syllabus accuracy and uninterrupted mock sessions, clearing browser/app storage or device resets may erase local progress.',
      'To the maximum extent permitted by Indian law, RankPulse shall not be liable for indirect damages, lost local device data, or exam outcomes.',
    ],
  },
  {
    title: '7. Governing Law & Dispute Resolution',
    icon: <Mail className="w-4 h-4 text-cyan-500" />,
    points: [
      'These Terms are governed by and construed strictly in accordance with the laws of the Republic of India, with disputes subject to the competent courts in India.',
      'Support & Legal Notices: Write to support@rankpulse.in for copyright notices, corrections, or terms inquiries.',
    ],
  },
];

export const LegalDocsView: React.FC<LegalDocsViewProps> = ({ doc, onSwitchDoc, onBack }) => {
  const isPrivacy = doc === 'privacy';
  const clauses = isPrivacy ? PRIVACY_CLAUSES : TERMS_CLAUSES;

  return (
    <div className="space-y-4 pb-8">
      {/* Sticky-style Clean Header */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors shrink-0"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold text-[#0F172A] dark:text-white truncate">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h1>
            <p className="text-[11px] text-[#64748B]">
              Effective 2026 · Governed by Laws of India
            </p>
          </div>
        </div>
      </div>

      {/* Document Switcher Pill */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200/70 dark:border-white/[0.08]">
        <button
          type="button"
          onClick={() => onSwitchDoc('privacy')}
          className={`py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            isPrivacy
              ? 'bg-white dark:bg-white text-[#0F172A] shadow-sm'
              : 'text-[#64748B] dark:text-slate-400'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Privacy Policy</span>
        </button>
        <button
          type="button"
          onClick={() => onSwitchDoc('terms')}
          className={`py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
            !isPrivacy
              ? 'bg-white dark:bg-white text-[#0F172A] shadow-sm'
              : 'text-[#64748B] dark:text-slate-400'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Terms of Service</span>
        </button>
      </div>

      {/* Key Highlights Banner */}
      <div className="rounded-[20px] p-4 bg-gradient-to-br from-sky-50 via-white to-emerald-50/60 dark:from-[#101827] dark:via-[#0D1017] dark:to-[#0B1614] border border-sky-200/80 dark:border-sky-400/20 shadow-sm space-y-1.5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
          {isPrivacy ? 'DPDP Act 2023 & IT Act Aligned' : 'Indian Law & Educational Disclaimer'}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {isPrivacy
            ? 'RankPulse runs local-first on your device with zero third-party ads and zero personal data selling. You stay in complete control of your preparation history.'
            : 'RankPulse is an independent NEET & JEE study companion — NOT affiliated with NTA, NMC, IITs, NCERT, or any Government body. Estimates & AI plans are practice aids only.'}
        </p>
      </div>

      {/* Structured Clause Cards */}
      <div className="space-y-3">
        {clauses.map((clause) => (
          <section
            key={clause.title}
            className="rounded-[20px] bg-white dark:bg-[#0D1017] border border-slate-200/85 dark:border-white/[0.09] shadow-[0_2px_10px_-2px_rgba(15,23,42,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_6px_20px_-6px_rgba(0,0,0,0.75)] p-4 space-y-2.5"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                {clause.icon}
              </div>
              <h2 className="font-display font-bold text-sm text-[#0F172A] dark:text-white">
                {clause.title}
              </h2>
            </div>

            <ul className="space-y-2 pl-1">
              {clause.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 mt-1.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};
