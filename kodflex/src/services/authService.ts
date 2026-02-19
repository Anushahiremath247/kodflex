export interface User {
  id: string;
  email: string;
  name: string;
  phoneNumber: string;
  password: string;
  isEmailVerified: boolean;
  createdAt: string;
}

class AuthService {
  private users: User[] = [];
  private currentUser: User | null = null;

  async register(userData: Omit<User, 'id' | 'createdAt' | 'isEmailVerified'>): Promise<{ success: boolean; message: string }> {
    try {
      // Check if user already exists
      const existingUser = this.users.find(user => user.email === userData.email);
      if (existingUser) {
        return { success: false, message: 'User with this email already exists' };
      }

      // Create new user
      const newUser: User = {
        ...userData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        isEmailVerified: false,
      };

      this.users.push(newUser);

      // Simulate email verification
      setTimeout(() => {
        const user = this.users.find(u => u.id === newUser.id);
        if (user) {
          user.isEmailVerified = true;
        }
      }, 2000);

      return { success: true, message: 'Registration successful! Please check your email for verification.' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Registration failed. Please try again.' };
    }
  }

  async login(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      const user = this.users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        return { success: false, message: 'Invalid email or password' };
      }

      if (!user.isEmailVerified) {
        return { success: false, message: 'Please verify your email before logging in' };
      }

      this.currentUser = user;
      
      // Store user in localStorage for persistence
      localStorage.setItem('currentUser', JSON.stringify(user));

      return { success: true, message: 'Login successful!', user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed. Please try again.' };
    }
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    if (this.currentUser) {
      return this.currentUser;
    }

    // Check localStorage for persisted user
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
      return this.currentUser;
    }

    return null;
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  async sendPasswordResetEmail(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const user = this.users.find(u => u.email === email);
      if (!user) {
        return { success: false, message: 'No account found with this email address' };
      }

      // Simulate sending password reset email
      return { success: true, message: 'Password reset email sent successfully!' };
    } catch (error) {
      console.error('Password reset error:', error);
      return { success: false, message: 'Failed to send password reset email' };
    }
  }

  async verifyEmail(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const user = this.users.find(u => u.email === email);
      if (!user) {
        return { success: false, message: 'Invalid verification link' };
      }

      user.isEmailVerified = true;
      return { success: true, message: 'Email verified successfully!' };
    } catch (error) {
      console.error('Email verification error:', error);
      return { success: false, message: 'Email verification failed' };
    }
  }
}

export const authService = new AuthService();
