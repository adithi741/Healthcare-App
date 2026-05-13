import { Link, useNavigate } from 'react-router-dom'

function Navbar() {

  const navigate = useNavigate()
  const role = localStorage.getItem('role')
  const handleLogout = () => {

    localStorage.removeItem('isLoggedIn')

    navigate('/')
  }

  return (

    <nav className='
sticky
top-0
z-50
px-8
py-5
flex
justify-between
items-center

bg-black/30
backdrop-blur-2xl

border-b
border-white/10

shadow-[0_8px_32px_rgba(0,0,0,0.3)]
'>
      <h1 className='
        text-3xl
        font-extrabold
        text-white
        tracking-wide
        '>
        Healthcare App
      </h1>

      <div className='
flex
flex-wrap
gap-6
items-center
text-white
font-medium
'>
        <Link
          to='/home'
          className='hover:text-cyan-400 transition'
        >
          Home
        </Link>
        {
          role === 'user' && (
            <>
              <Link to='/cart' className='hover:text-cyan-400 transition'>
                Cart
              </Link>
              <Link to='/appointments' className='hover:text-cyan-400 transition'>
                Appointments
              </Link>
              <Link to='/history' className='hover:text-cyan-400 transition'>History</Link>
              <Link to='/orders' className='hover:text-cyan-400 transition'>Orders</Link>
              <Link to='/upload' className='hover:text-cyan-400 transition'>Upload</Link>
              <Link to='/wishlist' className='hover:text-cyan-400 transition'>Wishlist</Link>
              <Link to='/symptom-checker' className='hover:text-cyan-400 transition'>MED AI</Link>
            </>
          )
        }
        {
          role === 'doctor' && (
            <Link to='/doctor'>Doctor</Link>
          )
        }
        {
          role === 'admin' && (
            <Link to='/admin'>Admin</Link>
          )
        }
        <Link to='/profile'>Profile</Link>

        <button
          onClick={handleLogout}
          className='
          bg-gradient-to-r
          from-red-500
          to-red-400
          hover:scale-105
          transition-all
          duration-300
          px-5
          py-2
          rounded-2xl
          text-white
          font-semibold
          shadow-lg
          '
        >
          Logout
        </button>

      </div>

    </nav>
  )
}

export default Navbar