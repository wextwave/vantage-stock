import { useQuery } from '@tanstack/react-query'

// Simple authentication check
// In production, this would integrate with your auth provider (Clerk, Supabase, etc.)

export const isAuthenticated = (): boolean => {
  // Check if user is logged in
  // This is a placeholder - replace with actual auth check
  return !!typeof window !== 'undefined' && localStorage.getItem('isLoggedIn') === 'true'
}

export const isAdmin = (): boolean => {
  // Check if user has admin privileges
  // In production, check user role/status
  return isAuthenticated() && localStorage.getItem('userRole') === 'admin'
}

export const useAuth = () => {
  const { data: isAuth } = useQuery({
    queryKey: ['isAuthenticated'],
    queryFn: () => ({ value: isAuthenticated() }),
    staleTime: 60000,
  })

  const { data: isAdmin } = useQuery({
    queryKey: ['isAdmin'],
    queryFn: () => ({ value: isAdmin() }),
    staleTime: 60000,
  })

  return { isAuth: isAuth?.value, isAdmin: isAdmin?.value }
}