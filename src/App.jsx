import { useState, useEffect } from 'react'
import { supabase } from './lib/SupabaseClient'
import SupabaseAuth from './components/auth/SupabaseAuth'
import './App.css'
import TaskLayout from './layouts/TaskLayout'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      {!session ? (
        <SupabaseAuth />
      ) : (
        <Routes>
          <Route path="/*" element={<TaskLayout />} />
        </Routes>
      )}
    </div>
  )
}

export default App