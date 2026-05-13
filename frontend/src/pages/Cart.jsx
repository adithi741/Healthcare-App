import Navbar from '../components/Navbar'

import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Tag
} from 'lucide-react'

import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'

import { toast } from 'react-toastify'

function Cart() {

  const [cartItems, setCartItems] = useState([])

  const [coupon, setCoupon] = useState('')

  const [discount, setDiscount] = useState(0)

  const navigate = useNavigate()



  // Load Cart

  useEffect(() => {

    const cart = JSON.parse(
      localStorage.getItem('cart')
    ) || []

    setCartItems(cart)

  }, [])



  // Increase Quantity

  const increaseQuantity = (id) => {

    const updatedCart = cartItems.map(
      (item) => {

        if (item.id === id) {

          return {
            ...item,
            quantity: item.quantity + 1
          }
        }

        return item
      }
    )

    setCartItems(updatedCart)

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    )

    toast.success(
      'Quantity Increased ➕'
    )
  }



  // Decrease Quantity

  const decreaseQuantity = (id) => {

    const updatedCart = cartItems.map(
      (item) => {

        if (
          item.id === id &&
          item.quantity > 1
        ) {

          return {
            ...item,
            quantity: item.quantity - 1
          }
        }

        return item
      }
    )

    setCartItems(updatedCart)

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    )

    toast.info(
      'Quantity Decreased ➖'
    )
  }



  // Remove Item

  const removeItem = (id) => {

    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    )

    setCartItems(updatedCart)

    localStorage.setItem(
      'cart',
      JSON.stringify(updatedCart)
    )

    toast.error(
      'Item Removed ❌'
    )
  }



  // Total Price

  const totalPrice = cartItems.reduce(

    (total, item) =>

      total + (
        item.price * item.quantity
      ),

    0

  )



  // Coupon

  const applyCoupon = () => {

    if (coupon === 'HEALTH20') {

      const discountAmount =
        totalPrice * 0.20

      setDiscount(discountAmount)

      toast.success(
        '20% Coupon Applied 🎉'
      )

    } else {

      setDiscount(0)

      toast.error(
        'Invalid Coupon ❌'
      )
    }
  }



  // Final Price

  const finalPrice =
    totalPrice - discount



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

        <div className='flex items-center gap-4 mb-10'>

          <div
            className='
              w-16
              h-16
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              flex
              items-center
              justify-center
              shadow-2xl
            '
          >

            <ShoppingBag
              size={30}
              className='text-white'
            />

          </div>

          <div>

            <h1
              className='
                text-4xl
                md:text-5xl
                font-extrabold
                text-white
              '
            >

              Shopping Cart

            </h1>

            <p className='text-gray-400 mt-1'>

              Review your selected healthcare products

            </p>

          </div>

        </div>



        {

          cartItems.length === 0 ? (

            <div
              className='
                bg-white/10
                backdrop-blur-2xl
                border
                border-white/10
                p-12
                rounded-3xl
                shadow-2xl
                text-center
              '
            >

              <h2
                className='
                  text-3xl
                  font-bold
                  text-white
                  mb-3
                '
              >

                Your cart is empty 🛒

              </h2>

              <p className='text-gray-400'>

                Add products to continue shopping

              </p>

            </div>

          ) : (

            <div className='grid lg:grid-cols-3 gap-8'>

              {/* LEFT */}

              <div className='lg:col-span-2'>

                {

                  cartItems.map((item) => (

                    <div
                      key={item.id}

                      className='
                        bg-white/10
                        backdrop-blur-2xl
                        border
                        border-white/10
                        rounded-3xl
                        p-5
                        mb-5
                        flex
                        flex-col
                        md:flex-row
                        justify-between
                        items-center
                        gap-6
                        hover:shadow-[0_8px_40px_rgba(59,130,246,0.25)]
                        transition-all
                        duration-300
                      '
                    >

                      {/* LEFT CONTENT */}

                      <div className='flex items-center gap-5 w-full'>

                        {/* IMAGE FIX */}

                        <div
                          className='
                            w-28
                            h-28
                            bg-white
                            rounded-2xl
                            overflow-hidden
                            flex
                            items-center
                            justify-center
                            shrink-0
                            p-2
                          '
                        >

                          <img
                            src={item.image}
                            alt={item.name}

                            className='
                              w-full
                              h-full
                              object-contain
                              rounded-xl
                            '

                            onError={(e) => {

                              e.target.src =
                                'https://cdn-icons-png.flaticon.com/512/2966/2966486.png'
                            }}
                          />

                        </div>



                        {/* TEXT */}

                        <div className='flex-1'>

                          <h2
                            className='
                              text-2xl
                              font-bold
                              text-white
                              mb-2
                            '
                          >

                            {item.name}

                          </h2>

                          <p
                            className='
                              text-3xl
                              font-extrabold
                              text-green-400
                              mb-2
                            '
                          >

                            ₹{item.price}

                          </p>

                          <p className='text-gray-400'>

                            Quantity:
                            {' '}

                            <span className='text-white font-semibold'>

                              {item.quantity}

                            </span>

                          </p>

                        </div>

                      </div>



                      {/* BUTTONS */}

                      <div
                        className='
                          flex
                          items-center
                          gap-3
                        '
                      >

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }

                          className='
                            w-11
                            h-11
                            rounded-xl
                            bg-green-500/20
                            border
                            border-green-500/20
                            flex
                            items-center
                            justify-center
                            hover:bg-green-500/30
                            transition
                          '
                        >

                          <Plus
                            size={18}
                            className='text-green-400'
                          />

                        </button>



                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }

                          className='
                            w-11
                            h-11
                            rounded-xl
                            bg-yellow-500/20
                            border
                            border-yellow-500/20
                            flex
                            items-center
                            justify-center
                            hover:bg-yellow-500/30
                            transition
                          '
                        >

                          <Minus
                            size={18}
                            className='text-yellow-400'
                          />

                        </button>



                        <button
                          onClick={() =>
                            removeItem(item.id)
                          }

                          className='
                            px-5
                            h-11
                            rounded-xl
                            bg-red-500/20
                            border
                            border-red-500/20
                            flex
                            items-center
                            justify-center
                            gap-2
                            hover:bg-red-500/30
                            transition
                            text-red-400
                            font-semibold
                          '
                        >

                          <Trash2 size={17} />

                          Remove

                        </button>

                      </div>

                    </div>

                  ))

                }

              </div>



              {/* RIGHT SIDE */}

              <div className='space-y-6'>

                {/* Coupon */}

                <div
                  className='
                    bg-white/10
                    backdrop-blur-2xl
                    border
                    border-white/10
                    rounded-3xl
                    p-6
                  '
                >

                  <div className='flex items-center gap-3 mb-5'>

                    <Tag className='text-cyan-400' />

                    <h2
                      className='
                        text-2xl
                        font-bold
                        text-white
                      '
                    >

                      Apply Coupon

                    </h2>

                  </div>

                  <input
                    type='text'
                    placeholder='Enter Coupon Code'

                    value={coupon}

                    onChange={(e) =>
                      setCoupon(e.target.value)
                    }

                    className='
                      w-full
                      bg-white/10
                      border
                      border-white/10
                      text-white
                      placeholder-gray-400
                      p-4
                      rounded-2xl
                      outline-none
                      focus:ring-4
                      focus:ring-cyan-500/20
                      mb-4
                    '
                  />

                  <button
                    onClick={applyCoupon}

                    className='
                      w-full
                      bg-gradient-to-r
                      from-green-500
                      to-emerald-600
                      hover:scale-[1.02]
                      text-white
                      py-3
                      rounded-2xl
                      font-semibold
                      transition-all
                      duration-300
                    '
                  >

                    Apply Coupon

                  </button>

                  <p className='text-gray-400 text-sm mt-4'>

                    Try:
                    {' '}

                    <span className='text-cyan-400 font-semibold'>

                      HEALTH20

                    </span>

                  </p>

                </div>



                {/* SUMMARY */}

                <div
                  className='
                    bg-white/10
                    backdrop-blur-2xl
                    border
                    border-white/10
                    rounded-3xl
                    p-6
                  '
                >

                  <h2
                    className='
                      text-3xl
                      font-bold
                      text-white
                      mb-6
                    '
                  >

                    Order Summary

                  </h2>

                  <div className='space-y-4'>

                    <div className='flex justify-between text-gray-300'>

                      <span>Total</span>

                      <span>

                        ₹{totalPrice.toFixed(2)}

                      </span>

                    </div>

                    <div className='flex justify-between text-green-400'>

                      <span>Discount</span>

                      <span>

                        ₹{discount.toFixed(2)}

                      </span>

                    </div>

                    <div className='border-t border-white/10 pt-4 flex justify-between'>

                      <span
                        className='
                          text-xl
                          font-bold
                          text-white
                        '
                      >

                        Final Total

                      </span>

                      <span
                        className='
                          text-2xl
                          font-extrabold
                          text-cyan-400
                        '
                      >

                        ₹{finalPrice.toFixed(2)}

                      </span>

                    </div>

                  </div>

                  <button
                    onClick={() =>
                      navigate('/checkout')
                    }

                    className='
                      w-full
                      mt-8
                      bg-gradient-to-r
                      from-cyan-500
                      to-blue-600
                      hover:scale-[1.02]
                      text-white
                      py-4
                      rounded-2xl
                      text-lg
                      font-semibold
                      transition-all
                      duration-300
                      shadow-2xl
                    '
                  >

                    Proceed to Checkout 🚀

                  </button>

                </div>

              </div>

            </div>

          )

        }

      </div>

    </div>
  )
}

export default Cart