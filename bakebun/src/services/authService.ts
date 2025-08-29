// Mock Authentication Service
interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

// Mock user database
const users: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin'
  },
  {
    id: '2',
    name: 'Test User',
    email: 'user@example.com',
    role: 'user'
  }
];

// Generate a mock token
const generateToken = (userId: string): string => {
  return `mock-token-${userId}-${Date.now()}`;
};

// Login function
export const login = async (email: string, password: string): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Find user by email (in a real app, we would also check password)
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return {
      success: false,
      message: 'Invalid credentials'
    };
  }
  
  // Generate token
  const token = generateToken(user.id);
  
  return {
    success: true,
    message: 'Login successful',
    user,
    token
  };
};

// Register function
export const register = async (name: string, email: string, password: string, phone: string): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return {
      success: false,
      message: 'User already exists with this email'
    };
  }
  
  // Create new user
  const newUser: User = {
    id: `${users.length + 1}`,
    name,
    email,
    role: 'user'
  };
  
  // Add to mock database
  users.push(newUser);
  
  // Generate token
  const token = generateToken(newUser.id);
  
  return {
    success: true,
    message: 'Registration successful',
    user: newUser,
    token
  };
};

// Get current user
export const getCurrentUser = (): User | null => {
  const userJson = localStorage.getItem('user') || sessionStorage.getItem('user');
  if (!userJson) return null;
  
  try {
    return JSON.parse(userJson);
  } catch (error) {
    return null;
  }
};

// Logout
export const logout = (): void => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  sessionStorage.removeItem('user');
  sessionStorage.removeItem('token');
};