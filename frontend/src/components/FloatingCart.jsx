import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

function FloatingCart() {

  const cart = JSON.parse(
    localStorage.getItem('cart')
  ) || []

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (

    <Link
      to='/cart'
      className='fixed bottom-6 right-6 bg-blue-600 text-white p-5 rounded-full shadow-2xl hover:scale-110 transition z-50'
    >
      <div className='flex items-center gap-2'>

        <ShoppingCart />

        <span>{totalItems}</span>

      </div>

    </Link>
  )
}

export default FloatingCart