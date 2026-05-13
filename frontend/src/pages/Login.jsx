import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../services/api'
import { toast } from 'react-toastify'

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e) => {

    e.preventDefault()

    try {

      const response = await API.post('/auth/login', {
        email,
        password
      })

      toast.success(response.data.message)
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('role', response.data.role)
      localStorage.setItem('userEmail', email)

        if (response.data.message === 'Login successful') {

            localStorage.setItem('isLoggedIn', 'true')

            localStorage.setItem('userEmail', email)

            localStorage.setItem('role', response.data.role)

            if (response.data.role === 'admin') {

                navigate('/admin')

            } else if (response.data.role === 'doctor') {

                navigate('/doctor')

            } else {

                navigate('/home')
            }
        }

    } catch(error) {
        console.log(error)
      toast.error(error.response.data.error)
    }
  }

  return (
    <div className='flex justify-center items-center h-screen main-bg'>

      <form
        onSubmit={handleLogin}
        className= 'glass-card p-10 w-96'
      >

        <h2 className='
        text-4xl
        font-extrabold
        mb-8
        text-center
        text-white
        '>
          Login
        </h2>

        <input
          type='email'
          placeholder='Email'
          className='
          w-full
          bg-white/10
          border
          border-white/10
          p-4
          mb-4
          rounded-2xl
          text-white
          placeholder-gray-400
          outline-none
          focus:ring-2
          focus:ring-blue-500
          '
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type='password'
          placeholder='Password'
          className='
          w-full
          bg-white/10
          border
          border-white/10
          p-4
          mb-4
          rounded-2xl
          text-white
          placeholder-gray-400
          outline-none
          focus:ring-2
          focus:ring-blue-500
          '
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className='
          glow-button
          text-white
          w-full
          p-4
          rounded-2xl
          font-semibold
          '>
          Login
        </button>
       <h2>Changes by twinkle</h2>
       <h3> updated </h3>
        <p className='mt-4 text-center'>
          Don&apos;t have an account?
          <Link to='/signup' className='text-cyan-400 ml-2'>
            Signup
          </Link>
        </p>

      </form>

    </div>
  )
}

export default Login