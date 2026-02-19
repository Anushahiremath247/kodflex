import { authService, User } from './authService';

describe('Auth Service', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    // Reset the service state
    authService.logout();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      };

      const result = await authService.register(userData);

      expect(result.success).toBe(true);
      expect(result.message).toContain('Registration successful');
    });

    it('should not register user with existing email', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      };

      // Register first user
      await authService.register(userData);

      // Try to register with same email
      const result = await authService.register(userData);

      expect(result.success).toBe(false);
      expect(result.message).toContain('already exists');
    });

    it('should validate email format', async () => {
      const userData = {
        name: 'Test User',
        email: 'invalid-email',
        phoneNumber: '1234567890',
        password: 'password123',
      };

      const result = await authService.register(userData);

      expect(result.success).toBe(false);
      expect(result.message).toContain('valid email');
    });

    it('should validate phone number format', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '123',
        password: 'password123',
      };

      const result = await authService.register(userData);

      expect(result.success).toBe(false);
      expect(result.message).toContain('valid 10-digit');
    });

    it('should validate password length', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: '123',
      };

      const result = await authService.register(userData);

      expect(result.success).toBe(false);
      expect(result.message).toContain('at least 6 characters');
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      // Register a test user for login tests
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });
    });

    it('should login with valid credentials', async () => {
      const result = await authService.login('test@example.com', 'password123');

      expect(result.success).toBe(true);
      expect(result.message).toContain('Login successful');
      expect(result.user).toBeDefined();
      expect(result.user?.email).toBe('test@example.com');
    });

    it('should not login with invalid email', async () => {
      const result = await authService.login('wrong@example.com', 'password123');

      expect(result.success).toBe(false);
      expect(result.message).toContain('Invalid email or password');
    });

    it('should not login with invalid password', async () => {
      const result = await authService.login('test@example.com', 'wrongpassword');

      expect(result.success).toBe(false);
      expect(result.message).toContain('Invalid email or password');
    });

    it('should not login if email is not verified', async () => {
      // Register a new user (email starts as unverified)
      await authService.register({
        name: 'New User',
        email: 'new@example.com',
        phoneNumber: '0987654321',
        password: 'password123',
      });

      // Try to login immediately (before email verification)
      const result = await authService.login('new@example.com', 'password123');

      expect(result.success).toBe(false);
      expect(result.message).toContain('verify your email');
    });
  });

  describe('getCurrentUser', () => {
    it('should return null when no user is logged in', () => {
      const user = authService.getCurrentUser();
      expect(user).toBeNull();
    });

    it('should return current user when logged in', async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });

      // Wait for email verification
      await new Promise(resolve => setTimeout(resolve, 2100));

      const loginResult = await authService.login('test@example.com', 'password123');
      
      const currentUser = authService.getCurrentUser();
      expect(currentUser).toBeDefined();
      expect(currentUser?.email).toBe('test@example.com');
    });

    it('should restore user from localStorage', async () => {
      const mockUser: User = {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        phoneNumber: '1234567890',
        password: 'password123',
        isEmailVerified: true,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem('currentUser', JSON.stringify(mockUser));

      const currentUser = authService.getCurrentUser();
      expect(currentUser).toEqual(mockUser);
    });
  });

  describe('isAuthenticated', () => {
    it('should return false when no user is logged in', () => {
      expect(authService.isAuthenticated()).toBe(false);
    });

    it('should return true when user is logged in', async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });

      // Wait for email verification
      await new Promise(resolve => setTimeout(resolve, 2100));

      await authService.login('test@example.com', 'password123');

      expect(authService.isAuthenticated()).toBe(true);
    });
  });

  describe('logout', () => {
    it('should logout user and clear localStorage', async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });

      // Wait for email verification
      await new Promise(resolve => setTimeout(resolve, 2100));

      await authService.login('test@example.com', 'password123');

      expect(authService.isAuthenticated()).toBe(true);

      await authService.logout();

      expect(authService.isAuthenticated()).toBe(false);
      expect(localStorage.getItem('currentUser')).toBeNull();
    });
  });

  describe('sendPasswordResetEmail', () => {
    beforeEach(async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });
    });

    it('should send password reset email for existing user', async () => {
      const result = await authService.sendPasswordResetEmail('test@example.com');

      expect(result.success).toBe(true);
      expect(result.message).toContain('Password reset email sent');
    });

    it('should not send reset email for non-existing user', async () => {
      const result = await authService.sendPasswordResetEmail('nonexistent@example.com');

      expect(result.success).toBe(false);
      expect(result.message).toContain('No account found');
    });
  });

  describe('verifyEmail', () => {
    beforeEach(async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });
    });

    it('should verify email successfully', async () => {
      const result = await authService.verifyEmail('test@example.com');

      expect(result.success).toBe(true);
      expect(result.message).toContain('Email verified successfully');
    });

    it('should not verify email for non-existing user', async () => {
      const result = await authService.verifyEmail('nonexistent@example.com');

      expect(result.success).toBe(false);
      expect(result.message).toContain('Invalid verification link');
    });
  });

  describe('Email Verification Simulation', () => {
    it('should automatically verify email after delay', async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });

      // Login immediately (should fail due to unverified email)
      const loginResult1 = await authService.login('test@example.com', 'password123');
      expect(loginResult1.success).toBe(false);
      expect(loginResult1.message).toContain('verify your email');

      // Wait for email verification simulation
      await new Promise(resolve => setTimeout(resolve, 2100));

      // Try login again (should succeed)
      const loginResult2 = await authService.login('test@example.com', 'password123');
      expect(loginResult2.success).toBe(true);
    });
  });

  describe('Data Persistence', () => {
    it('should persist user data across service instances', async () => {
      await authService.register({
        name: 'Test User',
        email: 'test@example.com',
        phoneNumber: '1234567890',
        password: 'password123',
      });

      // Wait for email verification
      await new Promise(resolve => setTimeout(resolve, 2100));

      await authService.login('test@example.com', 'password123');

      // Create a new service instance (simulating page refresh)
      const newService = Object.create(authService);
      const currentUser = newService.getCurrentUser();

      expect(currentUser).toBeDefined();
      expect(currentUser?.email).toBe('test@example.com');
    });
  });
});
