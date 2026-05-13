import Navbar from '../components/Navbar'
import ProductCard from '../components/ProductCard'
import products from '../data/products'
import { useState, useEffect } from 'react'
import FloatingCart from '../components/FloatingCart'
import { toast } from 'react-toastify'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

function Home() {

  const [loading, setLoading] = useState(true)

  const [searchTerm, setSearchTerm] = useState('')

  const [selectedCategory, setSelectedCategory] = useState('All')

  // Simulate Loading

  useEffect(() => {

    setTimeout(() => {

      setLoading(false)

    }, 800)

  }, [])

  // Voice Search

  const startVoiceSearch = () => {

    const recognition = new (
      window.SpeechRecognition ||
      window.webkitSpeechRecognition
    )()

    recognition.lang = 'en-US'

    recognition.start()

    recognition.onresult = (event) => {

      const voiceText =
        event.results[0][0].transcript

      setSearchTerm(voiceText)

      toast.success(
        `Searching for: ${voiceText} 🎤`
      )
    }

    recognition.onerror = () => {

      toast.error(
        'Voice Search Failed ❌'
      )
    }
  }

  // Add To Cart

  const addToCart = (product) => {

    let cart = JSON.parse(
      localStorage.getItem('cart')
    ) || []

    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      existingProduct.quantity += 1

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
      `${product.name} added to cart 🛒`
    )
  }

  // Add To Wishlist

  const addToWishlist = (product) => {

    let wishlist = JSON.parse(
      localStorage.getItem('wishlist')
    ) || []

    const existingProduct = wishlist.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      toast.info(
        'Already in wishlist ❤️'
      )

      return
    }

    wishlist.push(product)

    localStorage.setItem(
      'wishlist',
      JSON.stringify(wishlist)
    )

    toast.success(
      `${product.name} added to wishlist ❤️`
    )
  }

  // Filter Products

  const filteredProducts = products.filter(
    (product) => {

      const matchesSearch =

        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )

      const matchesCategory =

        selectedCategory === 'All' ||

        product.category === selectedCategory

      return (
        matchesSearch &&
        matchesCategory
      )
    }
  )

  return (

    <div className='
      min-h-screen
      bg-[#020617]
      relative
      overflow-hidden
    '>

      <Navbar />

      {/* Glow Effects */}

      <div className='absolute top-0 left-0 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px]' />

      <div className='absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]' />

      <div className='absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-[100px]' />

      {/* Hero Section */}

      <div className='
        pt-36
        px-8

        flex
        flex-col
        lg:flex-row

        items-center
        justify-between

        gap-16
        pb-24
      '>

        {/* Left Content */}

        <div className='flex-1'>

          <h1 className='
            text-6xl
            lg:text-7xl
            font-extrabold
            mb-6
            text-white
            leading-tight
            floating-animation
          '>

            Healthcare Products

          </h1>

          <p className='
            text-gray-400
            text-xl
            mb-12
            max-w-2xl
            leading-relaxed
          '>

            Premium healthcare products for your wellness,
            immunity, fitness, and healthy lifestyle.

          </p>

          {/* Search + Filter */}

          <div className='
            flex
            flex-col
            sm:flex-row
            gap-4
            mb-10
          '>

            {/* Search Input + Mic */}

            <div className='relative w-full sm:w-96'>

              <input
                type='text'
                placeholder='Search products...'
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }

                className='
                  w-full
                  bg-white/10
                  backdrop-blur-2xl
                  border
                  border-white/10
                  p-5
                  pr-16
                  rounded-3xl
                  text-white
                  placeholder-gray-400
                  outline-none
                  focus:ring-4
                  focus:ring-cyan-400/40
                  shadow-2xl
                '
              />

              <button

                onClick={startVoiceSearch}

                className='
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2

                  background : to-blue-500

                  w-12
                  h-12

                  rounded-2xl

                  flex
                  items-center
                  justify-center

                  text-white
                  text-xl

                  hover:scale-110
                  transition-all
                  duration-300
                  shadow-xl
                '
              >

                🎙️

              </button>

            </div>

            {/* Category Dropdown */}

            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value)
              }

              className='
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                text-white
                p-4
                rounded-3xl
                shadow-2xl
                outline-none
                focus:ring-4
                focus:ring-purple-400/40
              '
            >

              <option value='All' className='text-black'>
                All Categories
              </option>

              <option value='Medicines' className='text-black'>
                Medicines
              </option>

              <option value='Supplements' className='text-black'>
                Supplements
              </option>

              <option value='Wellness' className='text-black'>
                Wellness
              </option>

              <option value='Personal Care' className='text-black'>
                Personal Care
              </option>

              <option value='Immunity' className='text-black'>
                Immunity
              </option>

              <option value='Brain Health' className='text-black'>
                Brain Health
              </option>

            </select>

          </div>

        </div>

        {/* Hero Image */}

<div className='flex-1 flex justify-center items-center'>

  <div className='relative'>

    {/* Glow Behind Image */}

    <div className='
      absolute
      inset-0

      bg-gradient-to-r
      from-cyan-500/20
      to-purple-500/20

      blur-3xl
      rounded-full
      scale-110
    ' />

    {/* Main Image Container */}

    <div className='
      relative

      bg-white/10
      backdrop-blur-2xl

      border
      border-white/10

      rounded-[32px]

      p-3

      shadow-[0_20px_80px_rgba(59,130,246,0.25)]

      hover:scale-[1.02]
      transition-all
      duration-500
    '>

      <img
        src='https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg'
        alt='Healthcare'

        className='
          w-full
          max-w-[380px]
          rounded-[24px]
          object-cover
          opacity-95
          floating-animation
          
        '
      />

    </div>

  </div>
  </div>

</div>

      {/* Products Section */}

      <div className='px-8 pb-20 relative z-10'>

        {

          loading ? (

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>

              {

                Array(6).fill().map((_, index) => (

                  <Skeleton
                    key={index}
                    height={500}
                    borderRadius={24}
                    baseColor='#1e293b'
                    highlightColor='#334155'
                  />

                ))

              }

            </div>

          ) : (

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>

              {

                filteredProducts.length > 0 ? (

                  filteredProducts.map((product) => (

                    <ProductCard
                      key={product.id}
                      product={product}
                      addToCart={addToCart}
                      addToWishlist={addToWishlist}
                    />

                  ))

                ) : (

                  <p className='
                    text-2xl
                    font-semibold
                    text-gray-400
                  '>

                    No products found

                  </p>

                )

              }

            </div>

          )

        }

      </div>

      {/* Floating Cart */}

      <FloatingCart />

    </div>
  )
}

export default Home