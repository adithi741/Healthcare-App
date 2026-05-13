import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import API from '../services/api'

function DoctorDashboard() {

  const [appointments, setAppointments] = useState([])

  const [selectedDoctor, setSelectedDoctor] = useState('Dr. Smith')

  const doctors = [
    'Dr. Smith',
    'Dr. John',
    'Dr. Emma'
  ]

  const fetchAppointments = async () => {

    try {

      const response = await API.get('/appointments/all')

      const filteredAppointments = response.data.filter(
        (appointment) =>
          appointment.doctor === selectedDoctor
      )

      setAppointments(filteredAppointments)

    } catch(error) {

      console.log(error)
    }
  }

  useEffect(() => {

    fetchAppointments()

  }, [selectedDoctor])

  return (

    <div>

      <Navbar />

      <div className='p-8'>

        <h1 className='text-4xl font-bold mb-8'>
          Doctor Dashboard
        </h1>

        {/* Doctor Selector */}

        <div className='mb-6'>

          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className='border p-3 rounded-lg'
          >

            {doctors.map((doctor, index) => (

              <option
                key={index}
                value={doctor}
              >
                {doctor}
              </option>

            ))}

          </select>

        </div>

        {/* Appointments */}

        <div className='bg-white shadow-lg rounded-xl p-6'>

          <h2 className='text-2xl font-bold mb-6'>
            {selectedDoctor} Appointments
          </h2>

          {appointments.length === 0 ? (

            <p>No appointments assigned</p>

          ) : (

            <table className='w-full border-collapse'>

              <thead>

                <tr className='bg-gray-200'>

                  <th className='border p-3'>Date</th>

                  <th className='border p-3'>Slot</th>

                </tr>

              </thead>

              <tbody>

                {appointments.map((appointment) => (

                  <tr key={appointment.id}>

                    <td className='border p-3'>
                      {appointment.date}
                    </td>

                    <td className='border p-3'>
                      {appointment.slot}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </div>
  )
}

export default DoctorDashboard