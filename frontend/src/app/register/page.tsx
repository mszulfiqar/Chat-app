import { Input } from '@/components/ui/input'
import React from 'react'
import { Checkbox } from "@/components/ui/checkbox"
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

const page = () => {
  return (
    <div className='max-w-[100%]  h-[100vh] px-2 flex items-center '>

      <div className='overflow-hidden max-sm:max-w-[100%] min-w-[50%] h-full rounded-3xl relative bg-gradient-to-b from-[#0C6FA0] to-[#0E87CC]' >
        <div className='bg-white rounded-[30px] w-[60px] h-[523px] absolute top-[10%] left-[95%]'></div>
        <div className='absolute top-[20%] left-[20%] text-center text-white flex flex-col items-center '>
          <div className='rounded-full p-4 bg-white w-max mb-[20px]'>
            <Image src="/chat.png" alt='logo' width={30} height={30} className='text-white'/>
          </div>
          <h1 className="text-4xl font-bold mb-6">Connect, Chat & Share</h1>
          <ul className="space-y-4">
            <li className="flex items-start ">
              <span className="text-green-300 mr-3 text-xl">✓</span>
              <p>Instant messaging with friends and family</p>
            </li>
            <li className="flex items-start">
              <span className="text-green-300 mr-3 text-xl">✓</span>
              <p>Share images, videos, and files seamlessly</p>
            </li>
            <li className="flex items-start">
              <span className="text-green-300 mr-3 text-xl">✓</span>
              <p>Create group chats with your communities</p>
            </li>
            <li className="flex items-start">
              <span className="text-green-300 mr-3 text-xl">✓</span>
              <p>Real-time notifications and online status</p>
            </li>
            <li className="flex items-start">
              <span className="text-green-300 mr-3 text-xl">✓</span>
              <p>Secure and private conversations</p>
            </li>
          </ul>
          {/* <p className="mt-6 font-semibold text-center">Sign up today and start chatting!</p> */}
        </div>
      </div>

      <div className='h-full px-12 py-[20px] w-full'>
        <h2 className='text-center text-2xl font-medium'>Create your account</h2>
        <div className='mt-[20px]'>
          <form action="" className=''>
            <div className='my-[25px]'>
              <label htmlFor="" className='text-20px font-medium'>Name:</label>
              <Input className='border-l-0 border-r-0 border-b-[2px] border-t-[2px] border-[#0E87CC] outline-1 outline-[#0E87CC] rounded-none focus:outline-none  shadow-none focus:shadow-none focus:ring-0' />
            </div>
            <div className='my-[25px]'>
              <label htmlFor="" className='text-20px font-medium'>Email:</label>
              <Input className='border-l-0 border-r-0 border-b-[2px] border-t-[2px] border-[#0E87CC] outline-1 outline-[#0E87CC] rounded-none focus:outline-none  shadow-none focus:shadow-none focus:ring-0' />
            </div>
            <div className='my-[25px]'>
              <label htmlFor="" className='text-20px font-medium'>Password:</label>
              <Input className='border-l-0 border-r-0 border-b-[2px] border-t-[2px] border-[#0E87CC] outline-1 outline-[#0E87CC] rounded-none focus:outline-none  shadow-none focus:shadow-none focus:ring-0' />
            </div>
            <div className='my-[25px]'>
              <label htmlFor="" className='text-20px font-medium'>Confirm-Password:</label>
              <Input className='border-l-0 border-r-0 border-b-[2px] border-t-[2px] border-[#0E87CC] outline-1 outline-[#0E87CC] rounded-none focus:outline-none  shadow-none focus:shadow-none focus:ring-0' />
            </div>
            <div className='flex items-center justify-between text-[14px]'>
              <div className='flex items-center gap-2'>
                <Checkbox className='w-5 h-5 border border-gray-300 rounded
                 data-[state=checked]:bg-[#0E87CC]
                 data-[state=checked]:border-[#0E87CC]
                 focus:ring-0' id='pass' />
                <label htmlFor='pass'>Show Password </label>
              </div>
              <Link href="/sigin" className='font-light underline'>Alreagy have an account?</Link>
            </div>

            <Button className='w-full py-6 mt-4 '>Create an account</Button>
          </form>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 font-medium">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <div className="flex items-center justify-center mt-4">
            <button className="flex items-center justify-center   bg-white  border-gray-300 rounded shadow hover:bg-gray-100 transition flex-1 mr-2 py-2">
              <Image
                src="/facebook.png"
                width={20}
                height={20}
                alt='facebook logo'
              />
            </button>

            <button className="flex items-center justify-center  p rounded shadow  transition flex-1 py-2 hover:bg-gray-100 ">
              <Image
                src="/google.png"
                width={20}
                height={20}
                alt='google logo'

              />
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default page