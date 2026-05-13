import Navbar from '../components/Navbar'

import {
  Heart,
  ShoppingCart,
  Trash2
} from 'lucide-react'

import {
  useEffect,
  useState
} from 'react'

import { toast } from 'react-toastify'

function Wishlist() {

  const [wishlist, setWishlist] = useState([])

  useEffect(() => {

    const storedWishlist =
      JSON.parse(
        localStorage.getItem('wishlist')
      ) || []

    setWishlist(storedWishlist)

  }, [])

  // Remove Item

  const removeItem = (id) => {

    const updatedWishlist =
      wishlist.filter(
        (item) => item.id !== id
      )

    setWishlist(updatedWishlist)

    localStorage.setItem(
      'wishlist',
      JSON.stringify(updatedWishlist)
    )

    toast.error(
      'Removed from Wishlist ❌'
    )
  }

  // Add To Cart

  const addToCart = (product) => {

    const cart =
      JSON.parse(
        localStorage.getItem('cart')
      ) || []

    const existingItem =
      cart.find(
        (item) => item.id === product.id
      )

    if (existingItem) {

      existingItem.quantity += 1

    } else {

      cart.push({
        ...product,
        quantity: 1
      })
    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    )

    toast.success(
      'Added to Cart 🛒'
    )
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

            My Wishlist ❤️

          </h1>

          <p
            className='
              text-gray-400
              text-lg
            '
          >

            Save your favorite healthcare products

          </p>

        </div>

        {

          wishlist.length === 0 ? (

            <div
              className='
                max-w-2xl

                bg-white/10
                backdrop-blur-2xl

                border
                border-white/10

                rounded-3xl

                p-12

                text-center

                shadow-[0_8px_40px_rgba(59,130,246,0.15)]
              '
            >

              <div
                className='
                  w-24
                  h-24

                  mx-auto
                  mb-6

                  rounded-full

                  bg-gradient-to-r
                  from-pink-500
                  to-red-500

                  flex
                  items-center
                  justify-center
                '
              >

                <Heart
                  size={40}
                  className='text-white'
                />

              </div>

              <h2
                className='
                  text-3xl
                  font-bold
                  text-white
                  mb-3
                '
              >

                No Wishlist Items Yet

              </h2>

              <p className='text-gray-400'>

                Add products to your wishlist ❤️

              </p>

            </div>

          ) : (

            <div
              className='
                grid
                grid-cols-1
                md:grid-cols-2
                lg:grid-cols-3
                gap-6
              '
            >

              {

                wishlist.map((item) => (

                  <div
                    key={item.id}

                    className='
                      bg-white/10
                      backdrop-blur-2xl

                      border
                      border-white/10

                      rounded-3xl

                      overflow-hidden

                      shadow-[0_8px_40px_rgba(59,130,246,0.15)]

                      hover:scale-[1.02]

                      transition-all
                      duration-300
                    '
                  >

                    {/* Image */}

                    <div className='bg-white p-4'>

                      <img
                        src={item.image}
                        alt={item.name}

                        className='
                          w-full
                          h-56
                          object-contain
                        '
                      />

                    </div>

                    {/* Content */}

                    <div className='p-5'>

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
                          text-green-400
                          text-2xl
                          font-extrabold
                          mb-5
                        '
                      >

                        ₹{item.price}

                      </p>

                      {/* Buttons */}

                      <div className='flex gap-3'>

                        <button

                          onClick={() =>
                            addToCart(item)
                          }

                          className='
                            flex-1

                            bg-gradient-to-r
                            from-cyan-500
                            to-blue-600

                            text-white

                            py-3

                            rounded-2xl

                            font-semibold

                            flex
                            items-center
                            justify-center
                            gap-2

                            hover:scale-[1.02]

                            transition-all
                            duration-300
                          '
                        >

                          <ShoppingCart size={18} />

                          Add to Cart

                        </button>

                        <button

                          onClick={() =>
                            removeItem(item.id)
                          }

                          className='
                            w-14

                            rounded-2xl

                            bg-red-500/20

                            border
                            border-red-500/20

                            flex
                            items-center
                            justify-center

                            text-red-400

                            hover:bg-red-500/30

                            transition
                          '
                        >

                          <Trash2 size={18} />

                        </button>

                      </div>

                    </div>

                  </div>

                ))

              }

            </div>

          )

        }

      </div>

    </div>
  )
}

export default Wishlist