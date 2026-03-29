import { useState, useEffect } from 'react'
import { User as SupabaseUser } from '@supabase/supabase-js'
import { User } from '../types'
import { supabase } from '../lib/supabase'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Always auto-login as sample user for testing
    console.log('Auto-logging in as sample user (thatgirlfromnewyorkcity)')
    setUser(getMockUser())
    setIsAuthenticated(true)
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string, username: string) => {
    console.log('Mock signup for:', { email, username })
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API delay
    
    // Auto-login after signup
    setUser(getMockUser())
    setIsAuthenticated(true)
    
    return { data: { user: { id: '1', email, user_metadata: { username } } }, error: null }
  }

  const signIn = async (email: string, password: string) => {
    console.log('Mock signin for:', { email })
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API delay
    
    // Auto-login
    setUser(getMockUser())
    setIsAuthenticated(true)
    
    return { data: { user: { id: '1', email, user_metadata: { username: email.split('@')[0] } } }, error: null }
  }

  const signOut = async () => {
    console.log('Mock signout')
    setUser(null)
    setIsAuthenticated(false)
    return { error: null }
  }

  return {
    user,
    loading,
    isAuthenticated,
    signUp,
    signIn,
    signOut
  }
}

// Helper function to get mock user for testing - UPDATED WITH YOUR DATA
const getMockUser = (): User => {
  return {
    id: '1',
    username: 'thatgirlfromnewyorkcity',
    email: 'anne@example.com',
    bio: '(she/they) | pick your poison, babe, im poison either way 🍓🧺 | sjhs alum',
    profileImage: '/profilepicture.jpg',
    link: 'thatgirlfromnyc.shop',
    interests: ['cybersecurity', 'criminal law', 'coding', 'productivity', 'taylor swift'],
    followers: ['2', '3', '4', '5'],
    following: ['2', '6'],
    createdAt: new Date('2024-01-01')
  }
}

// Helper function to map Supabase user to your User type
const mapSupabaseUserToUser = async (supabaseUser: SupabaseUser): Promise<User> => {
  return {
    id: supabaseUser.id,
    username: supabaseUser.user_metadata?.username || supabaseUser.email?.split('@')[0] || 'user',
    email: supabaseUser.email || '',
    bio: supabaseUser.user_metadata?.bio || '',
    profileImage: supabaseUser.user_metadata?.avatar_url || '/profilepicture.jpg',
    link: supabaseUser.user_metadata?.website || '',
    interests: supabaseUser.user_metadata?.interests || [],
    followers: [],
    following: [],
    createdAt: new Date(supabaseUser.created_at || Date.now())
  }
}