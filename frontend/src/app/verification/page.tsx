"use client"
import React, { useRef } from 'react'
import Lottie from "lottie-react";
import emailsent from "../../../public/emailsent.json"

const page = () => {
    const lottieRef = useRef(null);
  return (
    <div className='w-[100%] h-[100vh] flex items-center justify-center'>
      <div className='bg-[#fcfcfc] border shadow-xl  px-12 py-4 rounded-xl w-[500px] '>
        <h1 className='font-semibold text-2xl my-[10px] mb-[15px]'>Verify your account</h1>
        <p className='text-[16px]'>Account verification link has been sent to the e-mail address you provided</p>
        <div className='flex p-2 items-center justify-center'>
          <Lottie
            lottieRef={lottieRef}
            animationData={emailsent}
            loop={false} // play once
            style={{ width: 100, height: 100, }}
          />
        </div>
        <div className='flex font-medium text-[13px] items-center justify-center mt-[20px]'>
          <span>Didn't get the mail? </span>
          <span className='text-[#0C6FA0] ml-[2px]'>Resend</span>
        </div>
        <div className='flex items-center justify-center '>
          <span className='p-1 rounded-sm bg-[#0c6fa021] text-[#0C6FA0] font-medium mt-[10px]'>00:00</span>
        </div>
      </div>
    </div>
  )
}

export default page