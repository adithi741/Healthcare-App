import Navbar from '../components/Navbar'

import {
  CalendarDays,
  Clock3,
  UserRound
} from 'lucide-react'

import { useState } from 'react'

import API from '../services/api'

import { toast } from 'react-toastify'

function Appointments() {

  const doctors = [
    'Dr. Smith',
    'Dr. John',
    'Dr. Emma'
  ]

  const availableSlots = [
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '02:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM'
  ]

  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState('')

  const handleBooking = async () => {

    if (
      !selectedDoctor ||
      !selectedDate ||
      !selectedSlot
    ) {

      toast.error(
        'Please fill all fields'
      )

      return
    }

    try {

      const response = await API.post(
        '/appointments/book',
        {
          doctor: selectedDoctor,
          date: selectedDate,
          slot: selectedSlot
        }
      )

      toast.success(
        response.data.message
      )

      setSelectedDoctor('')
      setSelectedDate('')
      setSelectedSlot('')

    } catch(error) {

      if (error.response) {

        toast.error(
          error.response.data.error
        )

      } else {

        toast.error(
          'Backend connection failed'
        )
      }
    }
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

            Book Appointment

          </h1>

          <p
            className='
              text-gray-400
              text-lg
            '
          >

            Schedule appointments with expert doctors

          </p>

        </div>

        {/* Appointment Card */}

        <div
          className='
            max-w-2xl

            bg-white/10
            backdrop-blur-2xl

            border
            border-white/10

            rounded-3xl

            p-8

            shadow-[0_8px_40px_rgba(59,130,246,0.15)]
          '
        >

          {/* Doctor */}

          <div className='mb-6'>

            <label
              className='
                text-white
                font-semibold
                mb-3

                flex
                items-center
                gap-2
              '
            >

              <UserRound size={18} />

              Select Doctor

            </label>

            <select
              value={selectedDoctor}

              onChange={(e) =>
                setSelectedDoctor(
                  e.target.value
                )
              }

              className='
                w-full

                bg-white/10
                backdrop-blur-xl

                border
                border-white/10

                text-white

                px-5
                py-4

                rounded-full

                outline-none

                focus:ring-4
                focus:ring-cyan-500/20

                appearance-none
                cursor-pointer

                transition-all
                duration-300
              '
            >

              <option
                value=''
                className='bg-[#111827] text-white'
              >

                Select Doctor

              </option>

              {

                doctors.map(
                  (doctor, index) => (

                    <option
                      key={index}
                      value={doctor}

                      className='
                        bg-[#111827]
                        text-white
                      '
                    >

                      {doctor}

                    </option>

                  )
                )

              }

            </select>

          </div>

          {/* Date */}

          <div className='mb-6'>

            <label
              className='
                text-white
                font-semibold
                mb-3

                flex
                items-center
                gap-2
              '
            >

              <CalendarDays size={18} />

              Select Date

            </label>

            <input
              type='date'

              value={selectedDate}

              onChange={(e) =>
                setSelectedDate(
                  e.target.value
                )
              }

              className='
                w-full

                bg-white/10
                backdrop-blur-xl

                border
                border-white/10

                text-white

                px-5
                py-4

                rounded-full

                outline-none

                focus:ring-4
                focus:ring-cyan-500/20

                transition-all
                duration-300
              '
            />

          </div>

          {/* Slot */}

          <div className='mb-8'>

            <label
              className='
                text-white
                font-semibold
                mb-3

                flex
                items-center
                gap-2
              '
            >

              <Clock3 size={18} />

              Select Time Slot

            </label>

            <select
              value={selectedSlot}

              onChange={(e) =>
                setSelectedSlot(
                  e.target.value
                )
              }

              className='
                w-full

                bg-white/10
                backdrop-blur-xl

                border
                border-white/10

                text-white

                px-5
                py-4

                rounded-full

                outline-none

                focus:ring-4
                focus:ring-cyan-500/20

                appearance-none
                cursor-pointer

                transition-all
                duration-300
              '
            >

              <option
                value=''
                className='bg-[#111827] text-white'
              >

                Select Slot

              </option>

              {

                availableSlots.map(
                  (slot, index) => (

                    <option
                      key={index}
                      value={slot}

                      className='
                        bg-[#111827]
                        text-white
                      '
                    >

                      {slot}

                    </option>

                  )
                )

              }

            </select>

          </div>

          {/* Button */}

          <button

            onClick={handleBooking}

            className='
              w-full

              bg-gradient-to-r
              from-cyan-500
              to-blue-600

              hover:scale-[1.02]

              text-white

              py-4

              rounded-full

              text-lg
              font-semibold

              transition-all
              duration-300

              shadow-2xl
            '
          >

            Book Appointment 🚀

          </button>

        </div>

      </div>

    </div>
  )
}

export default Appointments