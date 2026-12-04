import React, { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  getRedirectResult,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  updateProfile,
} from 'firebase/auth';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User, X } from 'lucide-react';
import { useBackHandler } from '../lib/backNavigation';
import { auth } from '../lib/firebase';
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
    const { password: _omittedPassword, ...safeAcc } = acc;
    const list = loadAccounts();
    const idx = list.findIndex(
      (a) => a.email.toLowerCase() === acc.email.toLowerCase()
    );
    if (idx >= 0) {
      const { password: _oldPwd, ...restExisting } = list[idx];
      list[idx] = { ...restExisting, ...safeAcc };
    } else {
      list.unshift(safeAcc);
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
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Legal modal state
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    let active = true;
    getRedirectResult(auth)
      .then((cred) => {
        if (!active || !cred?.user?.email) return;
        const userEmail = cred.user.email.trim();
        const userName = cred.user.displayName?.trim() || userEmail.split('@')[0] || 'Student';
        recordConsent();
        saveAccount({
          email: userEmail,
          name: userName,
          provider: 'google',
        });
        onAuthSuccess({
          email: userEmail,
          name: userName,
          provider: 'google',
        });
      })
      .catch((err: any) => {
        if (!active) return;
        const code = err?.code || '';
        if (code && code !== 'auth/no-current-user') {
          setError(err?.message || 'Google Sign-In could not be completed. Please try again.');
        }
      });
    return () => {
      active = false;
    };
  }, [onAuthSuccess]);

  useBackHandler(
    Boolean(legalModal) || mode !== 'login',
    () => {
      if (legalModal) {
        setLegalModal(null);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setInfoMsg(null);

    const trimmedEmail = email.trim();
    if (!isEmailValid(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setSubmitting(true);
      try {
        await sendPasswordResetEmail(auth, trimmedEmail);
        setInfoMsg(`Password reset link sent to ${trimmedEmail}. Please check your email inbox.`);
      } catch (err: any) {
        const code = err?.code || '';
        if (code === 'auth/user-not-found') {
          setError('No account found with this email address.');
        } else if (code === 'auth/network-request-failed') {
          setError('Please check your internet connection to send a reset email.');
        } else {
          setInfoMsg(
            `Password reset instructions requested for ${trimmedEmail}. Check your inbox or try logging in.`
          );
        }
      } finally {
        setSubmitting(false);
      }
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

      setSubmitting(true);
      try {
        try {
          const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
          await updateProfile(cred.user, { displayName: trimmedName }).catch(() => {});
        } catch (err: any) {
          const code = err?.code || '';
          if (code === 'auth/email-already-in-use') {
            setError('An account with this email already exists. Please log in instead.');
            return;
          }
          if (code === 'auth/weak-password') {
            setError('Please choose a stronger password (at least 6 characters).');
            return;
          }
          if (code !== 'auth/network-request-failed' && code !== 'auth/operation-not-allowed') {
            setError(err?.message || 'Unable to create account. Please try again.');
            return;
          }
          // Offline or Email/Password provider disabled in Firebase Console -> graceful local fallback
        }

        recordConsent();
        saveAccount({
          email: trimmedEmail,
          name: trimmedName,
          provider: 'email',
        });
        onAuthSuccess({
          email: trimmedEmail,
          name: trimmedName,
          provider: 'email',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Login mode
    setSubmitting(true);
    try {
      let resolvedName = existing?.name || trimmedEmail.split('@')[0] || 'Student';
      try {
        const cred = await signInWithEmailAndPassword(auth, trimmedEmail, password);
        resolvedName = cred.user.displayName || resolvedName;
      } catch (err: any) {
        const code = err?.code || '';
        const matchesLegacyPassword =
          existing && existing.provider === 'email' && existing.password && existing.password === password;

        if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
          if (matchesLegacyPassword) {
            // Silently migrate legacy local account into real Firebase Auth
            try {
              const migrated = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
              await updateProfile(migrated.user, { displayName: resolvedName }).catch(() => {});
            } catch {
              // Proceed locally even if account migration hits offline/duplicate condition
            }
          } else if (existing?.password && existing.password !== password) {
            setError('Incorrect password. Please try again or tap Forgot Password.');
            return;
          } else if (code === 'auth/user-not-found') {
            setError('No account found with this email. Tap Create an account to sign up.');
            return;
          } else {
            setError('Incorrect email or password. Please try again or tap Forgot Password.');
            return;
          }
        } else if (code === 'auth/network-request-failed' || code === 'auth/operation-not-allowed') {
          if (existing && existing.provider === 'email' && existing.password && existing.password !== password) {
            setError('Incorrect password. Please try again or tap Forgot Password.');
            return;
          }
        } else {
          setError(err?.message || 'Login failed. Please try again.');
          return;
        }
      }

      if (consentChecked) {
        recordConsent();
      }

      saveAccount({
        email: trimmedEmail,
        name: resolvedName,
        provider: 'email',
      });

      onAuthSuccess({
        email: trimmedEmail,
        name: resolvedName,
        provider: 'email',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (googleLoading || submitting) return;
    setError(null);
    setInfoMsg(null);
    if (!consentChecked) {
      setError('Please confirm the Parent/Guardian consent & Privacy/Terms checkbox to continue.');
      return;
    }

    setGoogleLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const cred = await signInWithPopup(auth, provider);
      const userEmail = cred.user.email?.trim();
      if (!userEmail) {
        setError('Google account did not return an email address.');
        return;
      }
      const resolvedName =
        cred.user.displayName?.trim() || userEmail.split('@')[0] || 'Student';
      recordConsent();
      saveAccount({
        email: userEmail,
        name: resolvedName,
        provider: 'google',
      });
      onAuthSuccess({
        email: userEmail,
        name: resolvedName,
        provider: 'google',
      });
    } catch (err: any) {
      const code = err?.code || '';
      if (code === 'auth/popup-blocked') {
        try {
          const provider = new GoogleAuthProvider();
          provider.setCustomParameters({ prompt: 'select_account' });
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirErr: any) {
          setError(redirErr?.message || 'Google Sign-In redirect failed. Please use Email/Password.');
        }
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        // User dismissed the Google chooser — no error needed
      } else if (code === 'auth/operation-not-allowed') {
        setError('Google Sign-In is not enabled in Firebase Console yet. Please use Email/Password login.');
      } else if (code === 'auth/unauthorized-domain' || code === 'auth/operation-not-supported-in-this-environment') {
        setError('Google popup login requires an authorized domain or native Google OAuth setup. Please use Email/Password login.');
      } else if (code === 'auth/network-request-failed') {
        setError('Please check your internet connection and try again.');
      } else {
        setError(err?.message || 'Google Sign-In failed. Please try Email/Password login.');
      }
    } finally {
      setGoogleLoading(false);
    }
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
                disabled={googleLoading || submitting}
                onClick={handleGoogleSignIn}
                className="w-full h-[52px] rounded-xl bg-[#151820] hover:bg-[#1B1F29] border border-[#2C313D] flex items-center justify-center gap-3 text-[15px] font-medium text-white transition-all active:scale-[0.99] disabled:opacity-60"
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
                <span>{googleLoading ? 'Connecting to Google...' : 'Continue with Google'}</span>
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
              disabled={submitting}
              className={`w-full h-[52px] rounded-xl font-semibold text-[15px] transition-all active:scale-[0.99] disabled:opacity-60 ${
                isFormFilled
                  ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-orange-500/20'
                  : 'bg-[#252932] text-[#7D8596] hover:bg-[#2C313C]'
              }`}
            >
              {submitting
                ? 'Please wait...'
                : mode === 'signup'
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
