import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import API from '../services/api'
import { toast } from 'react-toastify'

function Signup() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSignup = async (e) => {

    e.preventDefault()
    console.log(formData)

    try {

      const response = await API.post('/auth/signup', formData)
      console.log(response.data)
      toast.success(response.data.message)

      navigate('/')

    } catch (error) {

      console.log(error)

      if (error.response) {
        toast.error(error.response.data.error)
      } else {
        toast.error('Signup failed')
      }
    }
  }

  return (
    <div className='flex justify-center items-center h-screen main-bg'>

      <form
        onSubmit={handleSignup}
        className='glass-card p-10 w-96'
      >

        <h2 className='
          text-4xl
          font-extrabold
          mb-8
          text-center
          text-white
          '>
          Signup
        </h2>

        <input
          type='text'
          name='name'
          placeholder='Name'
          className='
          w-full
          glass-card/10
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
          onChange={handleChange}
        />

        <input
          type='email'
          name='email'
          placeholder='Email'
          className='
          w-full
          glass-card/10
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
          onChange={handleChange}
        />

        <input
          type='password'
          name='password'
          placeholder='Password'
          className='
          w-full
          glass-card/10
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
          onChange={handleChange}
        />

        <select
  className='
    w-full
    bg-white/10
    border
    border-white/10
    text-white
    p-4
    rounded-2xl
    outline-none
    focus:ring-4
    focus:ring-cyan-500/20
    backdrop-blur-xl
    mb-4
  '
>
  <option value='' className='text-black'>
    Select Role
  </option>

  <option value='user' className='text-black'>
    User
  </option>

  <option value='doctor' className='text-black'>
    Doctor
  </option>

  <option value='admin' className='text-black'>
    Admin
  </option>
</select>


        <button className='bg-green-600 text-white w-full p-3 rounded-lg'>
          Create Account
        </button>

      </form>

    </div>
  )
}
<h1>Signup Branch Testing</h1>
export default Signup