import Navbar from '../components/Navbar'

import {
  UploadCloud,
  FileText
} from 'lucide-react'

import { useState } from 'react'

import API from '../services/api'

import { toast } from 'react-toastify'

function Upload() {

  const [file, setFile] = useState(null)

  const handleUpload = async () => {

    if (!file) {

      toast.error(
        'Please select a prescription file'
      )

      return
    }

    const formData = new FormData()

    formData.append(
      'prescription',
      file
    )

    try {

      const response = await API.post(
        '/upload',
        formData,
        {
          headers: {
            'Content-Type':
              'multipart/form-data'
          }
        }
      )

      toast.success(
        response.data.message
      )

      setFile(null)

    } catch(error) {

      toast.error(
        'Upload failed'
      )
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
            '
          >

            Upload Prescription

          </h1>

          <p
            className='
              text-gray-400
              text-lg
            '
          >

            Upload your doctor prescription securely

          </p>

        </div>

        {/* Upload Card */}

        <div
          className='
            max-w-2xl

            bg-white/10
            backdrop-blur-2xl

            border
            border-white/10

            rounded-3xl

            p-8

            shadow-[0_8px_40px_rgba(59,130,246,0.15)]
          '
        >

          {/* Upload Area */}

          <label
            className='
              flex
              flex-col
              items-center
              justify-center

              border-2
              border-dashed
              border-cyan-500/30

              rounded-3xl

              p-10

              cursor-pointer

              hover:border-cyan-400
              hover:bg-white/5

              transition-all
              duration-300
            '
          >

            <div
              className='
                w-20
                h-20

                rounded-full

                bg-gradient-to-r
                from-cyan-500
                to-blue-600

                flex
                items-center
                justify-center

                mb-5

                shadow-2xl
              '
            >

              <UploadCloud
                size={38}
                className='text-white'
              />

            </div>

            <h2
              className='
                text-2xl
                font-bold
                text-white
                mb-2
              '
            >

              Choose Prescription File

            </h2>

            <p className='text-gray-400 text-center mb-4'>

              Upload JPG, PNG or PDF files

            </p>

            <div
              className='
                px-6
                py-3

                rounded-full

                bg-cyan-500/20
                text-cyan-300

                font-semibold
              '
            >

              Browse Files

            </div>

            <input
              type='file'

              className='hidden'

              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
            />

          </label>

          {/* File Name */}

          {

            file && (

              <div
                className='
                  mt-6

                  flex
                  items-center
                  gap-3

                  bg-white/5

                  border
                  border-white/10

                  rounded-2xl

                  p-4
                '
              >

                <FileText
                  className='text-cyan-400'
                />

                <p className='text-white'>

                  {file.name}

                </p>

              </div>

            )

          }

          {/* Upload Button */}

          <button

            onClick={handleUpload}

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

            Upload Prescription 🚀

          </button>

        </div>

      </div>

    </div>
  )
}

export default Upload