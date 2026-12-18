import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type UserRole = 'founder' | 'administrator' | 'employee';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  role: UserRole;
  avatarUrl?: string;
  isActive: boolean;
}

export interface DualAuthVerificationState {
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  canAccessDashboard: boolean;
}

export const authSupabaseService = {
  /**
   * Register with Email & Password + Store Mobile metadata for Phone OTP
   */
  async register(params: {
    fullName: string;
    email: string;
    phone: string; // 10-digit Indian number e.g. "9876543210"
    password: string;
  }) {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured. Please supply VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    }

    const formattedPhone = params.phone.startsWith('+91')
      ? params.phone
      : `+91${params.phone.replace(/\D/g, '')}`;

    // 1. Sign up user via Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: params.email,
      password: params.password,
      options: {
        data: {
          full_name: params.fullName,
          phone: formattedPhone,
          role: 'employee',
        },
      },
    });

    if (authError) throw authError;

    // 2. Dispatch Phone OTP to Indian mobile number
    const { error: otpError } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    return {
      user: authData.user,
      session: authData.session,
      phoneOtpSent: !otpError,
      phoneOtpError: otpError ? otpError.message : null,
    };
  },

  /**
   * Verify SMS OTP for mobile number (+91 Indian numbers)
   */
  async verifyMobileOtp(phone: string, token: string) {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured.');
    }

    const formattedPhone = phone.startsWith('+91')
      ? phone
      : `+91${phone.replace(/\D/g, '')}`;

    const { data, error } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token,
      type: 'sms',
    });

    if (error) throw error;

    // Update profile phone_verified flag in database
    if (data.user) {
      await supabase
        .from('profiles')
        .update({
          phone_verified: true,
          phone_verified_at: new Date().toISOString(),
        })
        .eq('id', data.user.id);
    }

    return data;
  },

  /**
   * Resend Mobile OTP with cooldown
   */
  async resendMobileOtp(phone: string) {
    const formattedPhone = phone.startsWith('+91')
      ? phone
      : `+91${phone.replace(/\D/g, '')}`;

    const { error } = await supabase.auth.resend({
      type: 'sms',
      phone: formattedPhone,
    });

    if (error) throw error;
    return { success: true };
  },

  /**
   * Enterprise Login with Role & Status Resolution
   */
  async login(email: string, password: string) {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase is not configured. Using local environment.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Fetch user profile and verify roles
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profile) {
      throw new Error('Failed to resolve enterprise user profile.');
    }

    if (!profile.is_active) {
      await supabase.auth.signOut();
      throw new Error('This account has been deactivated by the system administrator.');
    }

    return {
      session: data.session,
      user: data.user,
      profile: {
        id: profile.id,
        email: profile.email,
        fullName: profile.full_name,
        phone: profile.phone,
        phoneVerified: profile.phone_verified,
        emailVerified: data.user.email_confirmed_at !== null,
        role: profile.role as UserRole,
        avatarUrl: profile.avatar_url,
        isActive: profile.is_active,
      } as UserProfile,
    };
  },

  /**
   * Get Current Session Profile & Verification State
   */
  async getCurrentProfile(): Promise<UserProfile | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (!profile) return null;

    return {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      phone: profile.phone,
      phoneVerified: profile.phone_verified,
      emailVerified: user.email_confirmed_at !== null,
      role: profile.role as UserRole,
      avatarUrl: profile.avatar_url,
      isActive: profile.is_active,
    };
  },

  /**
   * Request Password Reset
   */
  async forgotPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
    return { success: true };
  },

  /**
   * Update Password
   */
  async updatePassword(newPassword: string) {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
    return data;
  },

  /**
   * Terminate Session across All Devices
   */
  async logout(scope: 'global' | 'local' = 'global') {
    const { error } = await supabase.auth.signOut({ scope });
    if (error) throw error;
  },
};

export default authSupabaseService;

