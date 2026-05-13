import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import API from '../services/api'

function AdminDashboard() {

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

  const chartData = [

  {
    name: 'Appointments',
    count: appointments.length
  },

  {
    name: 'Products',
    count: 6
  },

  {
    name: 'Users',
    count: 1
  }

]

  return (

    <div className='main-bg'>

      <Navbar />

      <div className='p-8'>

        <h1 className='text-5xl font-extrabold mb-8 text-white'>
          Admin Dashboard
        </h1>

        {/* Stats */}

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-10'>

          <div className='bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl shadow-lg'>
            <h2 className='text-2xl font-bold'>
              Total Appointments
            </h2>

            <p className='text-4xl mt-4'>
              {appointments.length}
            </p>
          </div>

          <div className='bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-xl shadow-lg'>
            <h2 className='text-2xl font-bold'>
              Total Products
            </h2>

            <p className='text-4xl mt-4'>
              6
            </p>
          </div>

          <div className='bg-gradient-to-r from-purple-500 to-violet-500 text-white p-6 rounded-xl shadow-lg'>
            <h2 className='text-2xl font-bold'>
              Total Users
            </h2>

            <p className='text-4xl mt-4'>
              Active
            </p>
          </div>

        </div>

        <div className='glass-card p-6 mb-8'>
        <h2 className='text-2xl font-bold mb-6'>
            System Analytics
        </h2>
        <div className='w-full h-[400px]'>
            <ResponsiveContainer>
            <BarChart data={chartData}>
                <XAxis dataKey='name' />
                <YAxis />
                <Tooltip />
                <Bar
                dataKey='count'
                fill='#2563eb'
                />
            </BarChart>
            </ResponsiveContainer>
        </div>
        </div>

        {/* Appointment Table */}

        <div className='glass-card shadow-lg rounded-xl p-6'>

          <h2 className='text-2xl font-bold mb-6'>
            Appointment Records
          </h2>

          <table className='w-full border-collapse'>

            <thead>

              <tr className='bg-white/10 text-white'>

                <th className='border border-white/10 p-3 text-gray-300'>Doctor</th>

                <th className='border border-white/10 p-3 text-gray-300'>Date</th>

                <th className='border border-white/10 p-3 text-gray-300'>Slot</th>

              </tr>

            </thead>

            <tbody>

              {appointments.map((appointment) => (

                <tr key={appointment.id}>

                  <td className='border border-white/10 p-3 text-gray-300'>
                    {appointment.doctor}
                  </td>

                  <td className='border border-white/10 p-3 text-gray-300'>
                    {appointment.date}
                  </td>

                  <td className='border border-white/10 p-3 text-gray-300'>
                    {appointment.slot}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

    
  )
}

export default AdminDashboard