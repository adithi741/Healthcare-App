import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

function Orders() {

  const [orders, setOrders] = useState([])

  useEffect(() => {

    const savedOrders = JSON.parse(
      localStorage.getItem('orders')
    ) || []

    setOrders(savedOrders)

  }, [])

  return (

    <div>

      <Navbar />

      <div className='p-8'>

        <h1 className='text-4xl font-bold mb-8'>
          Order History
        </h1>

        {orders.length === 0 ? (

          <p>No orders found</p>

        ) : (

          orders.map((order) => (

            <div
              key={order.id}
              className='bg-white shadow-lg rounded-xl p-6 mb-8'
            >

              <div className='flex justify-between mb-4'>

                <h2 className='text-2xl font-bold'>
                  Order #{order.id}
                </h2>

                <p className='text-gray-500'>
                  {order.date}
                </p>

              </div>

              {order.items.map((item) => (

                <div
                  key={item.id}
                  className='flex justify-between border-b py-2'
                >

                  <div>

                    <p className='font-semibold'>
                      {item.name}
                    </p>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                  </div>

                  <p className='font-bold'>
                    ₹{item.price * item.quantity}
                  </p>

                </div>

              ))}

              <h3 className='text-2xl font-bold mt-6'>

                Total: ₹{order.total}

              </h3>

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default Orders