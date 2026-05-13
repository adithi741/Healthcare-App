import Navbar from '../components/Navbar'

import {
  UserRound,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Heart,
  CalendarDays,
  Edit3,
  Save
} from 'lucide-react'

import { useState } from 'react'

import { toast } from 'react-toastify'

function Profile() {

  const storedUser =
    JSON.parse(
      localStorage.getItem('user')
    ) || {}

  const [editMode, setEditMode] =
    useState(false)

  const [user, setUser] =
    useState(storedUser)

  const handleSave = () => {

    localStorage.setItem(
      'user',
      JSON.stringify(user)
    )

    toast.success(
      'Profile Updated Successfully 🎉'
    )

    setEditMode(false)
  }

  return (

    <div
      className='
        min-h-screen
        bg-[#020617]
        relative
        overflow-hidden
      '
    >

      <Navbar />

      {/* Glow Effects */}

      <div className='absolute top-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]' />

      <div className='absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]' />

      <div className='relative z-10 p-6 md:p-10'>

        {/* Heading */}

        <div className='mb-10'>

          <h1
            className='
              text-5xl
              font-extrabold
              text-white
              mb-3
            '
          >

            User Profile

          </h1>

          <p className='text-gray-400 text-lg'>

            Manage your healthcare account

          </p>

        </div>

        {/* Layout */}

        <div className='grid lg:grid-cols-3 gap-8'>

          {/* LEFT CARD */}

          <div
            className='
              bg-white/10
              backdrop-blur-2xl

              border
              border-white/10

              rounded-3xl

              p-8
            '
          >

            <div className='flex flex-col items-center text-center'>

              {/* Avatar */}

              <div
                className='
                  w-32
                  h-32

                  rounded-full

                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600

                  flex
                  items-center
                  justify-center

                  shadow-2xl

                  mb-6
                '
              >

                <UserRound
                  size={60}
                  className='text-white'
                />

              </div>

              {/* Name */}

              {

                editMode ? (

                  <input
                    type='text'

                    value={user.name}

                    onChange={(e) =>
                      setUser({
                        ...user,
                        name: e.target.value
                      })
                    }

                    className='
                      w-full

                      bg-white/10

                      border
                      border-white/10

                      text-white

                      p-3

                      rounded-2xl

                      outline-none

                      mb-4
                    '
                  />

                ) : (

                  <h2
                    className='
                      text-3xl
                      font-bold
                      text-white
                      mb-2
                    '
                  >

                    {user.name}

                  </h2>

                )

              }

              <p className='text-gray-400 mb-6'>

                Healthcare Member

              </p>

              {/* Buttons */}

              {

                editMode ? (

                  <button

                    onClick={handleSave}

                    className='
                      flex
                      items-center
                      gap-2

                      bg-gradient-to-r
                      from-green-500
                      to-emerald-600

                      text-white

                      px-6
                      py-3

                      rounded-full

                      font-semibold

                      hover:scale-105

                      transition-all
                    '
                  >

                    <Save size={18} />

                    Save Profile

                  </button>

                ) : (

                  <button

                    onClick={() =>
                      setEditMode(true)
                    }

                    className='
                      flex
                      items-center
                      gap-2

                      bg-gradient-to-r
                      from-cyan-500
                      to-blue-600

                      text-white

                      px-6
                      py-3

                      rounded-full

                      font-semibold

                      hover:scale-105

                      transition-all
                    '
                  >

                    <Edit3 size={18} />

                    Edit Profile

                  </button>

                )

              }

            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className='lg:col-span-2 space-y-8'>

            {/* DETAILS */}

            <div
              className='
                bg-white/10
                backdrop-blur-2xl

                border
                border-white/10

                rounded-3xl

                p-8
              '
            >

              <h2
                className='
                  text-3xl
                  font-bold
                  text-white
                  mb-8
                '
              >

                Account Details

              </h2>

              <div className='grid md:grid-cols-2 gap-6'>

                {/* Name */}

                <div
                  className='
                    bg-white/5

                    border
                    border-white/10

                    rounded-2xl

                    p-5
                  '
                >

                  <div className='flex items-center gap-3 mb-3'>

                    <UserRound className='text-cyan-400' />

                    <h3 className='text-white font-semibold'>

                      Full Name

                    </h3>

                  </div>

                  {

                    editMode ? (

                      <input
                        type='text'

                        value={user.name}

                        onChange={(e) =>
                          setUser({
                            ...user,
                            name: e.target.value
                          })
                        }

                        className='
                          w-full

                          bg-white/10

                          border
                          border-white/10

                          text-white

                          p-3

                          rounded-xl

                          outline-none
                        '
                      />

                    ) : (

                      <p className='text-gray-300 text-lg'>

                        {user.name}

                      </p>

                    )

                  }

                </div>

                {/* Email */}

                <div
                  className='
                    bg-white/5

                    border
                    border-white/10

                    rounded-2xl

                    p-5
                  '
                >

                  <div className='flex items-center gap-3 mb-3'>

                    <Mail className='text-cyan-400' />

                    <h3 className='text-white font-semibold'>

                      Email Address

                    </h3>

                  </div>

                  {

                    editMode ? (

                      <input
                        type='email'

                        value={user.email}

                        onChange={(e) =>
                          setUser({
                            ...user,
                            email: e.target.value
                          })
                        }

                        className='
                          w-full

                          bg-white/10

                          border
                          border-white/10

                          text-white

                          p-3

                          rounded-xl

                          outline-none
                        '
                      />

                    ) : (

                      <p className='text-gray-300 text-lg break-all'>

                        {user.email}

                      </p>

                    )

                  }

                </div>

                {/* Membership */}

                <div
                  className='
                    bg-white/5

                    border
                    border-white/10

                    rounded-2xl

                    p-5
                  '
                >

                  <div className='flex items-center gap-3 mb-3'>

                    <ShieldCheck className='text-green-400' />

                    <h3 className='text-white font-semibold'>

                      Membership

                    </h3>

                  </div>

                  <p className='text-green-400 text-lg font-bold'>

                    Premium Active

                  </p>

                </div>

                {/* Appointments */}

                <div
                  className='
                    bg-white/5

                    border
                    border-white/10

                    rounded-2xl

                    p-5
                  '
                >

                  <div className='flex items-center gap-3 mb-3'>

                    <CalendarDays className='text-pink-400' />

                    <h3 className='text-white font-semibold'>

                      Appointments

                    </h3>

                  </div>

                  <p className='text-gray-300 text-lg'>

                    4 Completed

                  </p>

                </div>

              </div>

            </div>

            {/* STATS */}

            <div className='grid md:grid-cols-3 gap-6'>

              {/* Orders */}

              <div
                className='
                  bg-white/10
                  backdrop-blur-2xl

                  border
                  border-white/10

                  rounded-3xl

                  p-6

                  text-center
                '
              >

                <ShoppingBag
                  className='mx-auto text-cyan-400 mb-4'
                  size={40}
                />

                <h2 className='text-4xl font-bold text-white mb-2'>

                  12

                </h2>

                <p className='text-gray-400'>

                  Orders

                </p>

              </div>

              {/* Wishlist */}

              <div
                className='
                  bg-white/10
                  backdrop-blur-2xl

                  border
                  border-white/10

                  rounded-3xl

                  p-6

                  text-center
                '
              >

                <Heart
                  className='mx-auto text-pink-400 mb-4'
                  size={40}
                />

                <h2 className='text-4xl font-bold text-white mb-2'>

                  8

                </h2>

                <p className='text-gray-400'>

                  Wishlist

                </p>

              </div>

              {/* Health Score */}

              <div
                className='
                  bg-white/10
                  backdrop-blur-2xl

                  border
                  border-white/10

                  rounded-3xl

                  p-6

                  text-center
                '
              >

                <ShieldCheck
                  className='mx-auto text-green-400 mb-4'
                  size={40}
                />

                <h2 className='text-4xl font-bold text-white mb-2'>

                  92%

                </h2>

                <p className='text-gray-400'>

                  Health Score

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Profile