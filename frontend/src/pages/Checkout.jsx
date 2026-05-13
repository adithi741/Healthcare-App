import Navbar from '../components/Navbar'

import {
  CreditCard,
  User,
  Mail,
  MapPin,
  ShieldCheck
} from 'lucide-react'

import { useState } from 'react'

import { toast } from 'react-toastify'

function Checkout() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    card: '',
    expiry: '',
    cvv: ''
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePayment = () => {

    const {
      name,
      email,
      address,
      card,
      expiry,
      cvv
    } = formData

    if (
      !name ||
      !email ||
      !address ||
      !card ||
      !expiry ||
      !cvv
    ) {

      toast.error(
        'Please fill all fields'
      )

      return
    }

    toast.success(
      'Payment Successful 🎉'
    )

    localStorage.removeItem('cart')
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

      <div
        className='
          relative
          z-10

          flex
          items-center
          justify-center

          px-4
          py-12
        '
      >

        <div
          className='
            w-full
            max-w-2xl

            bg-white/10
            backdrop-blur-2xl

            border
            border-white/10

            rounded-[32px]

            p-8
            md:p-10

            shadow-[0_8px_40px_rgba(59,130,246,0.15)]
          '
        >

          {/* Heading */}

          <div className='text-center mb-10'>

            <div
              className='
                w-20
                h-20

                mx-auto
                mb-5

                rounded-full

                bg-gradient-to-r
                from-cyan-500
                to-blue-600

                flex
                items-center
                justify-center

                shadow-2xl
              '
            >

              <CreditCard
                size={38}
                className='text-white'
              />

            </div>

            <h1
              className='
                text-5xl
                font-extrabold
                text-white
                mb-3
              '
            >

              Secure Checkout

            </h1>

            <p className='text-gray-400 text-lg'>

              Complete your healthcare purchase safely

            </p>

          </div>

          {/* Form */}

          <div className='space-y-6'>

            {/* Full Name */}

            <div className='relative'>

              <User
                size={18}
                className='
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-cyan-400
                '
              />

              <input
                type='text'
                name='name'

                placeholder='Full Name'

                value={formData.name}

                onChange={handleChange}

                className='
                  w-full

                  bg-white/10

                  border
                  border-white/10

                  text-white
                  placeholder-gray-400

                  pl-14
                  pr-5
                  py-4

                  rounded-2xl

                  outline-none

                  focus:ring-4
                  focus:ring-cyan-500/20
                '
              />

            </div>

            {/* Email */}

            <div className='relative'>

              <Mail
                size={18}
                className='
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-cyan-400
                '
              />

              <input
                type='email'
                name='email'

                placeholder='Email Address'

                value={formData.email}

                onChange={handleChange}

                className='
                  w-full

                  bg-white/10

                  border
                  border-white/10

                  text-white
                  placeholder-gray-400

                  pl-14
                  pr-5
                  py-4

                  rounded-2xl

                  outline-none

                  focus:ring-4
                  focus:ring-cyan-500/20
                '
              />

            </div>

            {/* Address */}

            <div className='relative'>

              <MapPin
                size={18}
                className='
                  absolute
                  left-5
                  top-6
                  text-cyan-400
                '
              />

              <textarea
                name='address'

                placeholder='Shipping Address'

                rows='3'

                value={formData.address}

                onChange={handleChange}

                className='
                  w-full

                  bg-white/10

                  border
                  border-white/10

                  text-white
                  placeholder-gray-400

                  pl-14
                  pr-5
                  py-4

                  rounded-2xl

                  outline-none

                  resize-none

                  focus:ring-4
                  focus:ring-cyan-500/20
                '
              />

            </div>

            {/* Card */}

            <div className='relative'>

              <CreditCard
                size={18}
                className='
                  absolute
                  left-5
                  top-1/2
                  -translate-y-1/2
                  text-cyan-400
                '
              />

              <input
                type='text'
                name='card'

                placeholder='Card Number'

                value={formData.card}

                onChange={handleChange}

                className='
                  w-full

                  bg-white/10

                  border
                  border-white/10

                  text-white
                  placeholder-gray-400

                  pl-14
                  pr-5
                  py-4

                  rounded-2xl

                  outline-none

                  focus:ring-4
                  focus:ring-cyan-500/20
                '
              />

            </div>

            {/* Expiry + CVV */}

            <div className='grid grid-cols-2 gap-5'>

              <input
                type='text'
                name='expiry'

                placeholder='MM/YY'

                value={formData.expiry}

                onChange={handleChange}

                className='
                  w-full

                  bg-white/10

                  border
                  border-white/10

                  text-white
                  placeholder-gray-400

                  px-5
                  py-4

                  rounded-2xl

                  outline-none

                  focus:ring-4
                  focus:ring-cyan-500/20
                '
              />

              <input
                type='password'
                name='cvv'

                placeholder='CVV'

                value={formData.cvv}

                onChange={handleChange}

                className='
                  w-full

                  bg-white/10

                  border
                  border-white/10

                  text-white
                  placeholder-gray-400

                  px-5
                  py-4

                  rounded-2xl

                  outline-none

                  focus:ring-4
                  focus:ring-cyan-500/20
                '
              />

            </div>

            {/* Security */}

            <div
              className='
                flex
                items-center
                gap-3

                bg-emerald-500/10

                border
                border-emerald-500/20

                rounded-2xl

                p-4
              '
            >

              <ShieldCheck
                className='text-emerald-400'
                size={22}
              />

              <p className='text-emerald-300 text-sm'>

                Your payment is encrypted and secure

              </p>

            </div>

            {/* Button */}

            <button

              onClick={handlePayment}

              className='
                w-full

                bg-gradient-to-r
                from-green-500
                to-emerald-600

                hover:scale-[1.02]

                text-white

                py-4

                rounded-2xl

                text-lg
                font-bold

                transition-all
                duration-300

                shadow-2xl
              '
            >

              Pay Now 🚀

            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Checkout