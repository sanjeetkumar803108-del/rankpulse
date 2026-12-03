import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User, X } from 'lucide-react';
import { useBackHandler } from '../lib/backNavigation';
import { LegalDocsView } from './LegalDocsView';

interface LoginViewProps {
  onAuthSuccess: (payload: {
    email: string;
    name?: string;
    provider: 'email' | 'google';
  }) => void;
  onSkip?: () => void;
}

interface StoredAccount {
  email: string;
  password?: string;
  name: string;
  provider: 'email' | 'google';
}

const ACCOUNTS_KEY = 'rankpulse_accounts_v1';
const CONSENT_KEY = 'rankpulse_consent_v1';

function recordConsent() {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        accepted: true,
        parentalOrAdult: true,
        acceptedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage errors
  }
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccount(acc: StoredAccount) {
  try {
    const list = loadAccounts();
    const idx = list.findIndex(
      (a) => a.email.toLowerCase() === acc.email.toLowerCase()
    );
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...acc };
    } else {
      list.unshift(acc);
    }
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors
  }
}

export const LoginView: React.FC<LoginViewProps> = ({ onAuthSuccess, onSkip }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  // Google Sign-In modal state
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');
  const [googleError, setGoogleError] = useState<string | null>(null);

  // Legal modal state
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useBackHandler(
    Boolean(legalModal) || googleModalOpen || mode !== 'login',
    () => {
      if (legalModal) {
        setLegalModal(null);
        return true;
      }
      if (googleModalOpen) {
        setGoogleModalOpen(false);
        return true;
      }
      if (mode !== 'login') {
        setMode('login');
        setError(null);
        setInfoMsg(null);
        return true;
      }
      return false;
    },
    40
  );

  const savedAccounts = loadAccounts();
  const googleSavedAccounts = savedAccounts.filter((a) => a.provider === 'google');

  const isEmailValid = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const isFormFilled =
    mode === 'forgot'
      ? email.trim().length > 0
      : mode === 'signup'
        ? name.trim().length > 0 && email.trim().length > 0 && password.length > 0
        : email.trim().length > 0 && password.length > 0;

  const switchMode = (nextMode: 'login' | 'signup' | 'forgot') => {
    setMode(nextMode);
    setError(null);
    setInfoMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMsg(null);

    const trimmedEmail = email.trim();
    if (!isEmailValid(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setInfoMsg(
        `Password reset instructions have been sent to ${trimmedEmail}. Check your inbox or continue logging in.`
      );
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const accounts = loadAccounts();
    const existing = accounts.find(
      (a) => a.email.toLowerCase() === trimmedEmail.toLowerCase()
    );

    if (mode === 'signup') {
      const trimmedName = name.trim();
      if (!trimmedName) {
        setError('Please enter your full name.');
        return;
      }
      if (!consentChecked) {
        setError('Please confirm the Parent/Guardian consent & Privacy/Terms checkbox to continue.');
        return;
      }
      recordConsent();
      saveAccount({
        email: trimmedEmail,
        password,
        name: trimmedName,
        provider: 'email',
      });
      onAuthSuccess({
        email: trimmedEmail,
        name: trimmedName,
        provider: 'email',
      });
      return;
    }

    // Login mode
    if (existing && existing.provider === 'email' && existing.password && existing.password !== password) {
      setError('Incorrect password. Please try again or tap Forgot Password.');
      return;
    }

    if (consentChecked) {
      recordConsent();
    }

    const resolvedName = existing?.name || trimmedEmail.split('@')[0] || 'Student';
    saveAccount({
      email: trimmedEmail,
      password,
      name: resolvedName,
      provider: 'email',
    });

    onAuthSuccess({
      email: trimmedEmail,
      name: resolvedName,
      provider: 'email',
    });
  };

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGoogleError(null);
    const trimmedEmail = googleEmail.trim();
    if (!isEmailValid(trimmedEmail)) {
      setGoogleError('Please enter a valid Google email address.');
      return;
    }
    const resolvedName = googleName.trim() || trimmedEmail.split('@')[0] || 'Student';
    recordConsent();
    saveAccount({
      email: trimmedEmail,
      name: resolvedName,
      provider: 'google',
    });
    setGoogleModalOpen(false);
    onAuthSuccess({
      email: trimmedEmail,
      name: resolvedName,
      provider: 'google',
    });
  };

  const headingText =
    mode === 'signup'
      ? 'Create account 👋'
      : mode === 'forgot'
        ? 'Reset Password'
        : 'Welcome 👋';

  const subtitleText =
    mode === 'signup'
      ? 'Create your RankPulse account to get started'
      : mode === 'forgot'
        ? 'Enter your email to receive a reset link'
        : 'Log in or create an account to continue';

  return (
    <div className="min-h-[100dvh] w-full bg-[#0F1117] text-white flex flex-col justify-between select-none">
      {/* Top Curved Navy Banner with Warm Orange Corner Glow */}
      <div
        className="w-full rounded-b-[28px] px-6 pt-6 pb-7 relative overflow-hidden shrink-0"
        style={{
          backgroundColor: '#0B2259',
          backgroundImage:
            'radial-gradient(circle at 92% 96%, rgba(194, 112, 48, 0.58) 0%, rgba(194, 112, 48, 0.18) 28%, rgba(11, 34, 89, 0) 60%), linear-gradient(155deg, #0D2766 0%, #091B48 65%, #0E1D45 100%)',
        }}
      >
        <div className="max-w-md mx-auto">
          <div className="h-9 flex items-center justify-between mb-3">
            {(mode !== 'login' || onSkip) ? (
              <button
                type="button"
                onClick={() => {
                  if (mode !== 'login') {
                    switchMode('login');
                  } else {
                    onSkip?.();
                  }
                }}
                className="p-1.5 -ml-1.5 rounded-full text-white/90 hover:bg-white/10 transition-colors"
                aria-label={mode !== 'login' ? 'Back to login' : 'Skip login'}
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
            ) : (
              <span />
            )}
            {mode === 'login' && onSkip && (
              <button
                type="button"
                onClick={onSkip}
                className="text-xs font-semibold text-white/75 hover:text-white px-2.5 py-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                Skip
              </button>
            )}
          </div>
          <h1 className="font-display text-[26px] font-bold tracking-tight text-white leading-tight">
            {headingText}
          </h1>
          <p className="mt-1.5 text-[14px] text-[#DCE4F5] font-normal leading-snug">
            {subtitleText}
          </p>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex-1 w-full max-w-md mx-auto px-5 pt-7 pb-4 flex flex-col justify-between">
        <div>
          {/* Continue with Google (only Google, TrueCaller & QR removed) */}
          {mode !== 'forgot' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setInfoMsg(null);
                  if (!consentChecked) {
                    setError('Please confirm the Parent/Guardian consent & Privacy/Terms checkbox to continue.');
                    return;
                  }
                  setGoogleError(null);
                  setGoogleModalOpen(true);
                }}
                className="w-full h-[52px] rounded-xl bg-[#151820] hover:bg-[#1B1F29] border border-[#2C313D] flex items-center justify-center gap-3 text-[15px] font-medium text-white transition-all active:scale-[0.99]"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.29 6.61l3.67 2.85C5.83 6.89 8.67 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.94 3.71-8.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M4.96 14.54c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09L1.29 7.51C.47 9.14 0 10.97 0 12.45c0 1.48.47 3.31 1.29 4.94l3.67-2.85z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.33 0-6.17-1.89-7.04-4.46L1.29 17.76C3.26 21.68 7.31 24 12 24z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* OR Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-[#262B36]" />
                <span className="text-[12px] font-medium text-[#9CA3AF] tracking-wider">OR</span>
                <div className="flex-1 h-px bg-[#262B36]" />
              </div>
            </>
          )}

          {/* Email & Password Form (Phone toggle removed) */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="h-[54px] rounded-xl bg-[#12151C] border border-[#2F3542] focus-within:border-[#F97316] px-4 flex items-center gap-3 transition-colors">
                <User className="w-5 h-5 text-[#9CA3AF] shrink-0" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  autoComplete="name"
                  className="w-full bg-transparent text-[15px] text-white placeholder-[#9CA3AF] focus:outline-none"
                />
              </div>
            )}

            <div className="h-[54px] rounded-xl bg-[#12151C] border border-[#2F3542] focus-within:border-[#F97316] px-4 flex items-center gap-3 transition-colors">
              <Mail className="w-5 h-5 text-[#9CA3AF] shrink-0" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                autoComplete="email"
                className="w-full bg-transparent text-[15px] text-white placeholder-[#9CA3AF] focus:outline-none"
              />
            </div>

            {mode !== 'forgot' && (
              <div className="h-[54px] rounded-xl bg-[#12151C] border border-[#2F3542] focus-within:border-[#F97316] px-4 flex items-center gap-3 transition-colors">
                <Lock className="w-5 h-5 text-[#9CA3AF] shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  className="w-full bg-transparent text-[15px] text-white placeholder-[#9CA3AF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="p-1 text-[#CBD5E1] hover:text-white transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            )}

            {error && (
              <p className="text-xs text-rose-400 font-medium px-1">{error}</p>
            )}
            {infoMsg && (
              <p className="text-xs text-emerald-400 font-medium px-1 leading-relaxed">{infoMsg}</p>
            )}

            {mode === 'login' && (
              <div className="flex justify-end pt-0.5">
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-[13px] font-medium text-[#8AB4F8] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {mode !== 'forgot' && (
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#12151C] border border-[#262B36] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => {
                    setConsentChecked(e.target.checked);
                    if (e.target.checked && error?.includes('Parent/Guardian consent')) {
                      setError(null);
                    }
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-[#3A4152] bg-[#0F1117] accent-[#F97316] shrink-0 cursor-pointer"
                />
                <span className="text-[12px] leading-relaxed text-[#CBD5E1]">
                  I confirm that I am 18+ or have my Parent/Guardian&apos;s permission to use RankPulse, and I agree to the{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setLegalModal('privacy');
                    }}
                    className="underline text-[#8AB4F8] hover:text-white font-medium"
                  >
                    Privacy Policy
                  </button>{' '}
                  &amp;{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setLegalModal('terms');
                    }}
                    className="underline text-[#8AB4F8] hover:text-white font-medium"
                  >
                    Terms of Service
                  </button>
                  .
                </span>
              </label>
            )}

            <button
              type="submit"
              className={`w-full h-[52px] rounded-xl font-semibold text-[15px] transition-all active:scale-[0.99] ${
                isFormFilled
                  ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-orange-500/20'
                  : 'bg-[#252932] text-[#7D8596] hover:bg-[#2C313C]'
              }`}
            >
              {mode === 'signup'
                ? 'Create Account'
                : mode === 'forgot'
                  ? 'Send Reset Link'
                  : 'Login'}
            </button>
          </form>

          {/* Account Switcher */}
          <div className="mt-6 text-center text-[14px]">
            {mode === 'login' ? (
              <>
                <span className="text-[#CBD5E1]">New to RankPulse? </span>
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="text-[#8AB4F8] font-medium hover:underline"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                <span className="text-[#CBD5E1]">Already have an account? </span>
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-[#8AB4F8] font-medium hover:underline"
                >
                  Login
                </button>
              </>
            )}
          </div>
        </div>

        {/* Bottom Legal Footer */}
        <div className="pt-8 pb-2 text-center text-[12px] text-[#9CA3AF] leading-relaxed">
          By continuing you are agreeing to our{' '}
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="underline text-[#CBD5E1] hover:text-white font-medium"
          >
            Privacy Policy
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="underline text-[#CBD5E1] hover:text-white font-medium"
          >
            Terms of Service
          </button>
        </div>
      </div>

      {/* Google Sign-In Account Picker / Input Modal */}
      {googleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#151820] border border-[#2C313D] p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.29 6.61l3.67 2.85C5.83 6.89 8.67 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.94 3.71-8.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M4.96 14.54c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09L1.29 7.51C.47 9.14 0 10.97 0 12.45c0 1.48.47 3.31 1.29 4.94l3.67-2.85z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.33 0-6.17-1.89-7.04-4.46L1.29 17.76C3.26 21.68 7.31 24 12 24z"
                  />
                </svg>
                <h2 className="font-display font-bold text-base text-white">Sign in with Google</h2>
              </div>
              <button
                type="button"
                onClick={() => setGoogleModalOpen(false)}
                className="p-1.5 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-white/10"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#9CA3AF]">
              Choose an account or enter your Gmail to continue to RankPulse.
            </p>

            {googleSavedAccounts.length > 0 && (
              <div className="space-y-2">
                {googleSavedAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => {
                      recordConsent();
                      setGoogleModalOpen(false);
                      onAuthSuccess({
                        email: acc.email,
                        name: acc.name,
                        provider: 'google',
                      });
                    }}
                    className="w-full p-3 rounded-xl bg-[#12151C] border border-[#2C313D] hover:border-[#8AB4F8] flex items-center gap-3 text-left transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#0B2259] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {(acc.name[0] || acc.email[0] || 'G').toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{acc.name}</div>
                      <div className="text-[11px] text-[#9CA3AF] truncate">{acc.email}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleGoogleSubmit} className="space-y-3">
              <input
                type="text"
                value={googleName}
                onChange={(e) => setGoogleName(e.target.value)}
                placeholder="Your Name (e.g. Aarav Sharma)"
                className="w-full h-11 px-3.5 rounded-xl bg-[#12151C] border border-[#2F3542] focus:border-[#8AB4F8] text-sm text-white placeholder-[#9CA3AF] focus:outline-none"
              />
              <input
                type="email"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                placeholder="Google Email (e.g. aarav@gmail.com)"
                className="w-full h-11 px-3.5 rounded-xl bg-[#12151C] border border-[#2F3542] focus:border-[#8AB4F8] text-sm text-white placeholder-[#9CA3AF] focus:outline-none"
              />
              {googleError && (
                <p className="text-xs text-rose-400 font-medium">{googleError}</p>
              )}
              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#8AB4F8] hover:bg-[#74A5F6] text-[#0F1117] text-sm font-bold transition-colors"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Full Official Privacy Policy / Terms of Service View */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-[#FAFAFB] dark:bg-[#0B0D10] text-[#0F172A] dark:text-[#F8FAFC] overflow-y-auto">
          <div className="max-w-md mx-auto px-4 py-3">
            <LegalDocsView
              doc={legalModal}
              onSwitchDoc={(doc) => setLegalModal(doc)}
              onBack={() => setLegalModal(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
