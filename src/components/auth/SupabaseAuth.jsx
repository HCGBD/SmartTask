import { supabase } from '../../lib/SupabaseClient'
import { Auth } from '@supabase/auth-ui-react'
import { fr } from '@/lib/localization'
// import { modernTheme } from '@/lib/theme'
import { ThemeSupa } from '@supabase/auth-ui-shared'

import gn2 from '../../assets/img/gn2.jpg'

export default function SupabaseAuth () {
  return (
    <div className='flex w-full h-screen'>
      <div className='hidden md:flex w-1/2 h-full'>
        <img src={gn2} className='w-full h-full object-cover' alt='' />
      </div>

      <div className='w-full md:w-1/2 flex items-center justify-center bg-gradient-to-br  bg-gray-400 p-2'>
        <div className='w-full max-w-md bg-white  dark:bg-gray-900 rounded-2xl shadow-2xl p-4'>
          <h1 className='text-4xl uppercase italic  font-extrabold text-gray-900 dark:text-white text-center mb-6'>
            Smart Tasks
          </h1>
          <p className=' text-gray-80000 dark:text-gray-300 text-center mb-6'>
            Connectez-vous pour gérer vos tâches facilement
          </p>

          <Auth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: '#4f46e5',
                    brandAccent: '#6366f1',
                    inputBorder: '#657ca3',
                    inputBorderHover: '#d1d5db',
                    buttonText: '#ffffff',
                    errorText: '#f43f5e',
                    inputBorderFocus: 'hsl(252, 75%, 60%)',
                    inputLabelText: '#141414',
                    messageText: '#141414',
                  },
                  fonts: {
                    body: 'Inter, sans-serif'
                  },
                  fontSizes: {
                    baseBodySize: '14px',
                    baseInputSize: '14px',
                    baseLabelSize: '16px',
                    baseButtonSize: '14px'
                  },
                  borderWidths: {
                    buttonBorderWidth: '1px',
                    inputBorderWidth: '3px'
                  },
                  radii: {
                    borderRadiusButton: '68px',
                    buttonBorderRadius: '8px',
                    inputBorderRadius: '30px'
                  }
                }
              }
            }}
            theme='light'
            providers={['google', 'facebook']}
            localization={{ variables: fr }}
          />
        </div>
      </div>
    </div>
  )
}
