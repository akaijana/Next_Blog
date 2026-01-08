'use client'
import { assets, blog_data } from '@/assets/assets'
import Footer from '@/components/Footer'
import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const page = ({ params }) => {

    const { id } = React.use(params)

    const [data, setData] = useState(null)

    const fetchblogData = async () => {
        // for (let i = 0; i < blog_data.length; i++) {
        //     if (Number(id) === blog_data[i].id) {
        //         setData(blog_data[i])
        //         console.log(blog_data[i])
        //         break;
        //     }
        // }

        const response = await axios.get('/api/blog',{

            params:{
                id
            }
        })

            setData(response.data)
        }
    

    useEffect(() => {
        fetchblogData()
    }, [])

    return (data ? <>

        <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
            <div className='flex justify-between items-center '>
                <Link href='/'>

                <Image src={assets.logo} width={180} alt='' className='w-[130] sm:w-auto' />
            </Link>
                <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0_#000000]' >
                    Get started <Image src={assets.arrow} alt='' />

                </button>
            </div>

            <div className='text-center my-24'>
                <h1 className='text-2xl sm:text-5xl font-semibold max-w-175px mx-auto'>{data.title}</h1>
                <Image src={data.authorImg} width={60} height={60} alt='' className='mx-auto mt-6 border border-white rounded-full' />
                <p className='mt-1 pb-2 text-lg max-w-185px mx-auto '>{data.author}</p>
            </div>
        </div>

        <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
            
            <Image src={data.image} className='border-4 border-white' width={1280} height={720} alt='' />
            <h1 className='text-2xl my-8 sm:text-3xl font-semibold max-w-175px mx-auto'>Introduction</h1>
            <p>{data.description}</p>

            <h3 className='my-5 text-[18px] font-semibold'>Step 1: Self-Reflection and Goal Setting</h3>
            <p className='my-3'>Start by reflecting on your current situation and identifying what you want to achieve. Set clear, measurable goals that align with your values and aspirations.</p>
            <p className='my-3'>Start by reflecting on your current situation and identifying what you want to achieve. Set clear, measurable goals that align with your values and aspirations.</p>
            <h3 className='my-5 text-[18px] font-semibold'>Step 2: Self-Reflection and Goal Setting</h3>
            <p className='my-3'>Start by reflecting on your current situation and identifying what you want to achieve. Set clear, measurable goals that align with your values and aspirations.</p>
            <p className='my-3'>Start by reflecting on your current situation and identifying what you want to achieve. Set clear, measurable goals that align with your values and aspirations.</p>
            <h3 className='my-5 text-[18px] font-semibold'>Step 3: Self-Reflection and Goal Setting</h3>
            <p className='my-3'>Start by reflecting on your current situation and identifying what you want to achieve. Set clear, measurable goals that align with your values and aspirations.</p>
            <p className='my-3'>Start by reflecting on your current situation and identifying what you want to achieve. Set clear, measurable goals that align with your values and aspirations.</p>
            <h3 className='my-5 text-[18px] font-semibold'>Conclusion</h3>
            <p className='my-3'>In conclusion, the process of self-reflection and goal setting is a powerful tool for personal growth and development. By taking the time to understand your current situation and setting clear, measurable goals, you can create a roadmap for achieving your aspirations.</p>

            <div className='my-24'>
                <p className='text-black font font-semibold my-4'>Share this on social media</p>
                <div className='flex'>
                    <Image src={assets.facebook_icon} width={50} alt=''/>
                    <Image src={assets.twitter_icon} width={50} alt=''/>
                    <Image src={assets.googleplus_icon} width={50} alt=''/>
                </div>
            </div>
        </div>
        <Footer/>
    </> : <></>
  )
}

export default page