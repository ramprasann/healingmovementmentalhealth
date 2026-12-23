import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandMark, TopBar } from '../components/ui/CommonUI';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const forgotSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/auth/welcome', { replace: true });
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-[#355C50] text-[#FAF9F6] px-6 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-[#FAF9F6]/15 flex items-center justify-center mb-5">
        <BrandMark size="lg" />
      </div>
      <h1 className="text-2xl font-semibold tracking-tight">Healing Movement</h1>
      <p className="text-sm text-[#E5EFE8] mt-1.5">Mental Health &amp; Wellness</p>
      <div className="mt-10 w-8 h-1 rounded-full bg-[#E5EFE8]/40 overflow-hidden">
        <div className="w-1/2 h-full bg-[#FAF9F6] rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export const WelcomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsGuest } = useApp();

  const handleGuest = () => {
    loginAsGuest();
    navigate('/', { replace: true });
  };

  return (
    <div className="h-full flex flex-col justify-between bg-[#FAF9F6] px-6 py-10 animate-fade-in">
      <div className="mt-8">
        <div className="flex items-center gap-3 mb-8">
          <BrandMark size="md" />
          <div>
            <p className="text-sm font-semibold text-[#20332B]">Healing Movement</p>
            <p className="text-xs text-[#527D69]">Mental Health &amp; Wellness</p>
          </div>
        </div>

        <h1 className="text-[28px] leading-[1.2] font-semibold text-[#20332B] tracking-tight">
          Mindful care, movement, and healing in one place.
        </h1>
        <p className="text-sm text-[#527D69] mt-3 leading-relaxed">
          Manage therapy requests, workshops, care plans, and daily wellness with Dr. Casandra Clark Mazariegos, Psy.D., LP.
        </p>

        <div className="mt-6 rounded-2xl bg-[#E5EFE8]/60 border border-[#E5EFE8] p-4">
          <p className="text-xs font-medium text-[#355C50]">Interactive Patient Prototype</p>
          <p className="text-xs text-[#20332B]/80 mt-1">
            Uses fictional demo records stored locally. Do not enter real clinical or payment details.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => navigate('/auth/login')}
          className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#2c4d43] transition-colors cursor-pointer"
        >
          <span>Sign In</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => navigate('/auth/register')}
          className="w-full h-12 rounded-xl bg-white border border-[#E5EFE8] text-[#20332B] text-sm font-semibold hover:bg-[#E5EFE8]/40 transition-colors cursor-pointer"
        >
          Create Account
        </button>

        <button
          type="button"
          onClick={handleGuest}
          className="w-full h-11 rounded-xl text-sm font-medium text-[#527D69] hover:text-[#355C50] transition-colors cursor-pointer"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
};

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [isNewPatient, setIsNewPatient] = useState(false);

  const {
    register: regField,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'sarah.jenkins@example.com', password: 'password123' },
  });

  const onSubmit = (data: z.infer<typeof loginSchema>) => {
    login(data.email, isNewPatient);
    navigate('/', { replace: true });
  };

  return (
    <div className="h-full flex flex-col bg-[#FAF9F6]">
      <TopBar title="Sign In" onBack={() => navigate('/auth/welcome')} />
      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 px-6 py-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-[#20332B]">Welcome back</h2>
            <p className="text-xs text-[#527D69] mt-1">Sign in to access your patient portal demo.</p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#20332B] mb-1.5">Email</label>
            <input
              type="email"
              {...regField('email')}
              className="w-full h-12 px-3.5 rounded-xl bg-white border border-[#E5EFE8] text-sm focus:outline-none focus:border-[#355C50]"
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#20332B] mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                {...regField('password')}
                className="w-full h-12 px-3.5 pr-11 rounded-xl bg-white border border-[#E5EFE8] text-sm focus:outline-none focus:border-[#355C50]"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
                className="absolute right-1 top-1 w-10 h-10 flex items-center justify-center text-[#527D69]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-[#527D69] cursor-pointer">
              <input
                type="checkbox"
                checked={isNewPatient}
                onChange={(e) => setIsNewPatient(e.target.checked)}
                className="rounded border-[#E5EFE8] accent-[#355C50]"
              />
              Preview as New Patient
            </label>
            <button
              type="button"
              onClick={() => navigate('/auth/forgot')}
              className="text-xs font-medium text-[#355C50] hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <div className="space-y-3 pt-6">
          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold hover:bg-[#2c4d43] transition-colors cursor-pointer"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setValue('email', 'sarah.jenkins@example.com');
              setValue('password', 'password123');
            }}
            className="w-full h-11 rounded-xl bg-[#E5EFE8]/60 text-[#355C50] text-xs font-medium cursor-pointer"
          >
            Fill Demo Credentials
          </button>
        </div>
      </form>
    </div>
  );
};

export const RegisterScreen: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [emailReminders, setEmailReminders] = useState(true);
  const [smsReminders, setSmsReminders] = useState(true);
  const [interests, setInterests] = useState<string[]>(['Mindfulness']);

  const interestOptions = ['Mindfulness', 'Yoga Nidra', 'Healing Movement', 'Stress Management', 'Journaling'];

  const toggleInterest = (item: string) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));
  };

  const {
    register: regField,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: z.infer<typeof registerSchema>) => {
    registerUser({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      dateOfBirth: '',
      communicationPreferences: {
        emailReminders,
        smsReminders,
        wellnessTips: true,
      },
      wellnessInterests: interests,
    });
    navigate('/', { replace: true });
  };

  return (
    <div className="h-full flex flex-col bg-[#FAF9F6]">
      <TopBar title="Create Account" onBack={() => navigate('/auth/welcome')} />
      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        <p className="text-xs text-[#527D69]">
          Quick setup—no lengthy medical forms required during registration.
        </p>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#20332B] mb-1">First Name</label>
            <input
              {...regField('firstName')}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
              placeholder="Sarah"
            />
            {errors.firstName && <p className="text-[11px] text-red-600 mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-[#20332B] mb-1">Last Name</label>
            <input
              {...regField('lastName')}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
              placeholder="Jenkins"
            />
            {errors.lastName && <p className="text-[11px] text-red-600 mt-1">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#20332B] mb-1">Email</label>
          <input
            type="email"
            {...regField('email')}
            className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#20332B] mb-1">Phone</label>
          <input
            type="tel"
            {...regField('phone')}
            className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
            placeholder="(651) 555-0192"
          />
          {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#20332B] mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              {...regField('password')}
              className="w-full h-11 px-3 pr-10 rounded-xl bg-white border border-[#E5EFE8] text-sm"
              placeholder="At least 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-1 top-0.5 w-10 h-10 flex items-center justify-center text-[#527D69]"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <p className="text-[11px] text-red-600 mt-1">{errors.password.message}</p>}
        </div>

        <div className="pt-1">
          <p className="text-xs font-medium text-[#20332B] mb-2">Communication Preferences</p>
          <div className="space-y-2 bg-white rounded-xl border border-[#E5EFE8] p-3">
            <label className="flex items-center justify-between text-xs text-[#20332B] cursor-pointer">
              <span>Email appointment reminders</span>
              <input
                type="checkbox"
                checked={emailReminders}
                onChange={(e) => setEmailReminders(e.target.checked)}
                className="accent-[#355C50]"
              />
            </label>
            <label className="flex items-center justify-between text-xs text-[#20332B] cursor-pointer">
              <span>SMS session reminders</span>
              <input
                type="checkbox"
                checked={smsReminders}
                onChange={(e) => setSmsReminders(e.target.checked)}
                className="accent-[#355C50]"
              />
            </label>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-[#20332B] mb-2">Optional Wellness Interests</p>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((item) => {
              const selected = interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleInterest(item)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#355C50] text-[#FAF9F6]'
                      : 'bg-white border border-[#E5EFE8] text-[#527D69]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 pb-6">
          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold hover:bg-[#2c4d43] transition-colors cursor-pointer"
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export const ForgotPasswordScreen: React.FC = () => {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);

  const {
    register: regField,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof forgotSchema>>({
    resolver: zodResolver(forgotSchema),
  });

  return (
    <div className="h-full flex flex-col bg-[#FAF9F6]">
      <TopBar title="Reset Password" onBack={() => navigate('/auth/login')} />
      <div className="p-6">
        {sent ? (
          <div className="bg-white rounded-2xl border border-[#E5EFE8] p-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#355C50] mx-auto" />
            <h2 className="text-base font-semibold text-[#20332B]">Check your email</h2>
            <p className="text-xs text-[#527D69]">
              If an account exists for that email, we’ve sent demo password reset instructions.
            </p>
            <button
              type="button"
              onClick={() => navigate('/auth/login')}
              className="w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold mt-2 cursor-pointer"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(() => setSent(true))} className="space-y-4">
            <p className="text-xs text-[#527D69]">
              Enter your email address and we’ll send you a link to reset your password.
            </p>
            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1.5">Email</label>
              <input
                type="email"
                {...regField('email')}
                className="w-full h-12 px-3.5 rounded-xl bg-white border border-[#E5EFE8] text-sm"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
            </div>
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
