import Navbar from '../components/Navbar'

import {
  Brain,
  Sparkles
} from 'lucide-react'

import { useState } from 'react'

import API from '../services/api'

import { toast } from 'react-toastify'

function MedAI() {

  const [symptoms, setSymptoms] =
    useState('')

  const [result, setResult] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const analyzeSymptoms = async () => {

    if (!symptoms) {

      toast.error(
        'Please enter symptoms'
      )

      return
    }

    try {

      setLoading(true)

      const response = await API.post(
        '/medai/analyze',
        {
          symptoms
        }
      )

      setResult(
        response.data.result
      )

      toast.success(
        'Analysis Complete 🧠'
      )

    } catch(error) {

      toast.error(
        'Analysis failed'
      )

    } finally {

      setLoading(false)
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
              flex
              items-center
              gap-4
            '
          >

            <div
              className='
                w-16
                h-16

                rounded-2xl

                bg-gradient-to-r
                from-pink-500
                to-purple-600

                flex
                items-center
                justify-center

                shadow-2xl
              '
            >

              <Brain
                size={34}
                className='text-white'
              />

            </div>

            MED AI

          </h1>

          <p
            className='
              text-gray-400
              text-lg
            '
          >

            Analyze symptoms using AI assistance

          </p>

        </div>

        {/* Main Card */}

        <div
          className='
            max-w-3xl

            bg-white/10
            backdrop-blur-2xl

            border
            border-white/10

            rounded-3xl

            p-8

            shadow-[0_8px_40px_rgba(59,130,246,0.15)]
          '
        >

          {/* Input Label */}

          <label
            className='
              text-white
              font-semibold
              text-lg

              flex
              items-center
              gap-2

              mb-4
            '
          >

            <Sparkles
              size={20}
              className='text-cyan-400'
            />

            Enter Symptoms

          </label>

          {/* Textarea */}

          <textarea

            rows='6'

            value={symptoms}

            onChange={(e) =>
              setSymptoms(
                e.target.value
              )
            }

            placeholder='Example: fever, headache, cough, body pains...'

            className='
              w-full

              bg-white/10

              border
              border-white/10

              text-white

              placeholder-gray-400

              p-5

              rounded-3xl

              outline-none

              resize-none

              focus:ring-4
              focus:ring-cyan-500/20
            '
          />

          {/* Button */}

          <button

            onClick={analyzeSymptoms}

            disabled={loading}

            className='
              w-full

              mt-8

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

            {

              loading
                ? 'Analyzing...'
                : 'Analyze Symptoms 🚀'

            }

          </button>

          {/* Result */}

          {

            result && (

              <div
                className='
                  mt-8

                  bg-white/5

                  border
                  border-cyan-500/20

                  rounded-3xl

                  p-6
                '
              >

                <h2
                  className='
                    text-2xl
                    font-bold
                    text-cyan-400
                    mb-4
                  '
                >

                  AI Suggestion

                </h2>

                <p
                  className='
                    text-gray-300
                    leading-8
                  '
                >

                  {result}

                </p>

              </div>

            )

          }

        </div>

      </div>

    </div>
  )
}

export default MedAI