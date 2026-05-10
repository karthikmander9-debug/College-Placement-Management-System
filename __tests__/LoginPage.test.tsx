import { render, screen, fireEvent } from '@testing-library/react'
import LoginPage from '@/app/page'

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
    };
  },
}));

describe('LoginPage Component', () => {
  it('renders the login form correctly', () => {
    render(<LoginPage />)
    
    // Check if main heading exists
    expect(screen.getByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByText('Sign in to the Smart Placement Portal')).toBeInTheDocument()
    
    // Check if input fields exist
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument()
    
    // Check if login button exists
    expect(screen.getByRole('button', { name: /Sign In to Dashboard/i })).toBeInTheDocument()
  })
})
