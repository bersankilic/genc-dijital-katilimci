import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User } from '@/lib/types'
import { useKV } from '@github/spark/hooks'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<boolean>
  isAuthenticated: boolean
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useKV<User[]>('users', [])
  const [currentUserId, setCurrentUserId] = useKV<string | null>('current-user-id', null)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    if (currentUserId && users) {
      const foundUser = users.find(u => u.id === currentUserId)
      setUser(foundUser || null)
    } else {
      setUser(null)
    }
  }, [currentUserId, users])

  const login = async (email: string, password: string): Promise<boolean> => {
    if (!users) return false
    
    const foundUser = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (foundUser) {
      setCurrentUserId(foundUser.id)
      return true
    }

    return false
  }

  const logout = () => {
    setCurrentUserId(null)
  }

  const register = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<boolean> => {
    if (!users) return false
    
    const existingUser = users.find(
      u => u.email.toLowerCase() === userData.email.toLowerCase()
    )

    if (existingUser) {
      return false
    }

    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    }

    setUsers(currentUsers => [...(currentUsers || []), newUser])
    setCurrentUserId(newUser.id)
    return true
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
