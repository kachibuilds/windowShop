import React from 'react'
import PublicHeader from '../Components/PublicHeader'
import HowItWorks from '../Components/HowItWorks'
import FeaturesBox from '../Components/FeaturesBox'
import { PiStorefront, PiShieldCheckLight } from "react-icons/pi";
import { IoIosStarOutline } from "react-icons/io";
import { GoLink , GoPeople } from "react-icons/go";
import { LuMessageCircleMore } from "react-icons/lu";
import GetStartedBtn from '../Components/GetStartedBtn';
import Footer from '../Components/Footer';

const Landingpage = () => {
  return (
    <div className='min-h-screen w-full flex flex-col items-center justify-center'>
        <PublicHeader /> 
        <div className='h-screen w-[75vw] bg-white mt-5 '>
            <div className="h-[80vh] w-full bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuArNVLZGg-O6hwYu4sxdP45Wcqx5dsnmYPSiHtzVw-wrjNk43tVtqugFcNcYYS8WuM_B4eD8dUHWN-ZsUBzlr_W882xrqACyL2kzSpSRjRHltoztEZH7RpKlAQgoG3cRujIvNuolD6Hmci1afH4HPm40PeSBnCXVPPW26zcNkyZYbczo8pY1Dq8qLU5ORd5kJgcaxbW8ALNv7r2qoYZLLjEYitmmZRScCukdc2XFGAd-zlfegfz99HfZUQhFGY9Hey-wHI4V9zYlQ')]
               flex items-center justify-center bg-cover bg-center rounded-xl bg-black/50 bg-blend-multiply">
                <div className='h-[40vh] w-[65vw]  text-center flex flex-col gap-5'>
                    <h1 className='text-[45px]  font-bold text-white'>Give Your Small Business a Digital Shop Window</h1>
                    <p className='text-white'>Create your online shop your products and build customer trust - all in one link</p>
                    <div className='flex gap-3 justify-center items-center text-center'>
                        <GetStartedBtn />
                        <button className='bg-white p-1.5 rounded'>See How It Works</button>
                    </div>
                </div>
            </div>
            <div className='h-[120px] w-full flex flex-col gap-3 mt-3'>
                <h1 className='text-2xl font-bold'>What It Is</h1>
                <p className='ml-5 text-center'>window shop is a platform that helps small business create online shops and earn a public Trust score. it's a simple way to showcase your products and build customer confidence.</p>
            </div>
            <div className='h-[65vh] w-full'>
                <HowItWorks />
            </div>
            <div className='h-10 w-full mb-5'>
                <h1 className='text-2xl font-bold'>Key Features</h1>
            </div>
            <div className='min-h-[80vh] w-full flex flex-col '>
                <h1 className='text-3xl font-bold mb-3'>Everything you need to succeed</h1>
                <p>Window shop provides all the tools and features necessary for small business to thrive online.</p>
                <div className='grid grid-cols-3 grid-rows-2 gap-5 mt-5 h-[70vh] w-full'>
                    <FeaturesBox icon={<PiStorefront />} title="Customizable Storefront"description="create a unique online shop that reflects your brand identity. "/>
                    <FeaturesBox icon={<IoIosStarOutline />} title="Trust Report Card"description="Build customer trust with a public Trust Score based on feedback."/>
                    <FeaturesBox icon={<GoLink />}  title="Shareable Link"description="Easily share your shop link across all your online channels." />
                    <FeaturesBox icon={<GoPeople />} title="Customer Reviews"description="Collect and display customer reviews to showcase your product quality."/> 
                    <FeaturesBox icon={<LuMessageCircleMore />} title="Direct Messaging"description="Communicate directly with customers through built-in messaging."/>
                    <FeaturesBox icon={<PiShieldCheckLight/>} title="Secure Transactions" description="Ensure secure transactions and protect customer data."/>
                </div>
            </div>
            <div className='h-[100px] w-full flex flex-col gap-3 mt-10 '>
                <h1 className='text-2xl font-bold'>Trust Score Explainer</h1>
                <p className='ml-5'>Your Trust Score is a public rating based on customer feedback and reviews. it helps potential customers assess your business's reliability and quality. A higher Trust Score indicates greater customer satisfaction and trustworthiness.  </p>
            </div>
            <div className='h-[200px] w-full flex flex-col items-center justify-center text-center gap-3'>
                <h1 className='text-4xl font-bold'>Ready To Build Your Online Shop?</h1>
                <p>Join thousands of small businesses already using window shop to grow their online presence and build customer trust.</p>
                <GetStartedBtn />
            </div>
          <Footer />
        </div>
    </div>
  )
}

export default Landingpage