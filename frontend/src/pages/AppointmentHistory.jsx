import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import API from '../services/api'

function AppointmentHistory() {

  const [appointments, setAppointments] = useState([])

  const fetchAppointments = async () => {

    try {

      const response = await API.get('/appointments/all')

      setAppointments(response.data)

    } catch(error) {

      console.log(error)
    }
  }

  useEffect(() => {

    fetchAppointments()

  }, [])

  const cancelAppointment = async (id) => {

    try {

      const response = await API.delete(
        `/appointments/delete/${id}`
      )

      alert(response.data.message)

      fetchAppointments()

    } catch(error) {

      console.log(error)
    }
  }

  return (

    <div>

      <Navbar />

      <div className='p-8'>

        <h1 className='text-3xl font-bold mb-6'>
          Appointment History
        </h1>

        {appointments.length === 0 ? (

          <p>No appointments found</p>

        ) : (

          appointments.map((appointment) => (

            <div
              key={appointment.id}
              className='border p-4 rounded-lg mb-4 flex justify-between items-center'
            >

              <div>

                <h2 className='text-xl font-bold'>
                  {appointment.doctor}
                </h2>

                <p>Date: {appointment.date}</p>

                <p>Slot: {appointment.slot}</p>

              </div>

              <button
                onClick={() => cancelAppointment(appointment.id)}
                className='bg-red-500 text-white px-4 py-2 rounded-lg'
              >
                Cancel
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default AppointmentHistory