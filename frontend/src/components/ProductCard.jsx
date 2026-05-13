import {
  ShoppingCart,
  Heart,
  Eye,
  ShieldCheck,
  Truck,
  Star
} from 'lucide-react'

import { toast } from 'react-toastify'

function ProductCard({

  product,

  addToCart,

  addToWishlist

}) {

  return (

    <div
      className='
        bg-white/10
        backdrop-blur-2xl

        border
        border-white/10

        rounded-[26px]

        overflow-hidden

        shadow-[0_8px_32px_rgba(31,38,135,0.25)]

        hover:shadow-[0_8px_40px_rgba(59,130,246,0.25)]

        hover:-translate-y-2

        transition-all
        duration-500

        group
        relative
      '
    >

      {/* Product Image */}

      <div
  className='
    relative
    overflow-hidden
    bg-white

    h-64

    flex
    items-center
    justify-center
  '
>

  <img
    src={product.image}
    alt={product.name}

    className='
      max-h-full
      max-w-full

      object-contain

      p-4

      group-hover:scale-105

      transition-transform
      duration-500
    '
  />

  {/* Badge */}

  <span
    className='
      absolute
      top-3
      left-3

      bg-gradient-to-r
      from-red-500
      to-pink-500

      text-white

      text-[10px]

      px-2.5
      py-1

      rounded-full

      font-semibold
    '
  >
    {product.badge}
  </span>

</div>
      
      {/* Content */}

      <div className='p-3.5'>

        {/* Category */}

        <p
          className='
            inline-block

            bg-emerald-500/20
            text-emerald-300

            px-3
            py-1

            rounded-full

            text-xs

            mb-2

            border
            border-emerald-500/20
          '
        >

          {product.category}

        </p>

        {/* Rating */}

        <div className='flex items-center gap-1.5 mb-2'>

          <Star
            size={14}
            fill='currentColor'
            className='text-yellow-400'
          />

          <span className='font-semibold text-white text-sm'>

            {product.rating}

          </span>

          <span className='text-gray-400 text-xs'>

            ({product.reviews} reviews)

          </span>

        </div>

        {/* Product Name */}

        <h2
          className='
            text-2xl md:text-[26px]
            font-bold

            text-white

            leading-tight

            mb-2
          '
        >

          {product.name}

        </h2>

        {/* Benefits */}

        <div className='flex flex-wrap gap-1.5 mb-3'>

          {

            product.benefits.map(
              (benefit, index) => (

                <span
                  key={index}

                  className='
                    bg-blue-500/20
                    text-cyan-300

                    text-[10px]

                    px-2
                    py-0.5

                    rounded-full

                    border
                    border-cyan-500/20
                  '
                >

                  {benefit}

                </span>

              )
            )

          }

        </div>

        {/* Pricing */}

        <div className='flex items-center gap-2 mb-3 flex-wrap'>

          <span
            className='
              text-2xl
              font-extrabold
              text-green-400
            '
          >

            ₹{product.price}

          </span>

          <span className='text-gray-500 line-through text-sm'>

            ₹{product.oldPrice}

          </span>

          <span className='text-red-400 font-bold text-sm'>

            {

              Math.floor(

                (
                  (
                    product.oldPrice -
                    product.price
                  )
                  /
                  product.oldPrice
                ) * 100

              )

            }% OFF

          </span>

        </div>

        {/* Stock + Delivery */}

        <div className='space-y-1.5 mb-3 text-xs'>

          <div className='flex items-center gap-2 text-green-400'>

            <ShieldCheck size={14} />

            <span>

              {product.stock}

            </span>

          </div>

          <div className='flex items-center gap-2 text-cyan-400'>

            <Truck size={14} />

            <span>

              {product.delivery}

            </span>

          </div>

        </div>

        {/* Buttons */}

        <div className='flex items-center gap-2'>

          {/* Add To Cart */}

          <button

            onClick={() =>
              addToCart(product)
            }

            className='
              flex-1

              bg-gradient-to-r
              from-cyan-500
              to-blue-600

              hover:scale-[1.02]

              text-white

              py-2.5

              rounded-xl

              font-semibold
              text-sm

              transition-all
              duration-300

              flex
              items-center
              justify-center
              gap-2
            '

          >

            <ShoppingCart size={16} />

            Add to Cart

          </button>

          {/* Wishlist */}

          <button

            onClick={() =>
              addToWishlist(product)
            }

            className='
              p-2.5

              rounded-xl

              bg-pink-500/20

              hover:bg-pink-500/30

              transition

              border
              border-pink-500/20
            '

          >

            <Heart
              size={16}
              className='text-pink-400'
            />

          </button>

          {/* Quick View */}

          <button

            onClick={() =>
              toast.info(
                'Quick View Coming Soon 👀'
              )
            }

            className='
              p-2.5

              rounded-xl

              bg-white/10

              hover:bg-white/20

              transition

              border
              border-white/10

              text-white
            '

          >

            <Eye size={16} />

          </button>

        </div>

        {/* Health Tip */}

        <div
          className='
            mt-3

            bg-emerald-500/10

            px-3
            py-2

            rounded-xl

            text-[11px]

            text-emerald-300

            border
            border-emerald-500/20
          '
        >

          💡 Stay hydrated while using this medicine.

        </div>

        {/* Recently Bought */}

        <p className='text-[11px] text-gray-400 mt-2'>

          12 people bought today

        </p>

      </div>

    </div>

  )
}

export default ProductCard