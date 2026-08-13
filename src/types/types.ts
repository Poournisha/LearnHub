export interface Profile {
  id: string;
  email: string | null;
  phone: string | null;
  full_name: string | null;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface SignUpFormData {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
  agreed_to_terms: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface AuthError {
  message: string;
  field?: string;
}
