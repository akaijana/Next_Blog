'use client'
import { assets, blog_data } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'

const page = ({ params }) => {

    const { id } = React.use(params)

    const [data, setData] = useState(null)

    const fetchblogData = () => {
        for (let i = 0; i < blog_data.length; i++) {
            if (Number(id) === blog_data[i].id) {
                setData(blog_data[i])
                console.log(blog_data[i])
                break;
            }
        }
    }

    useEffect(() => {
        fetchblogData()
    }, [])

    return (data ? <>

        <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px-28'>
            <div className='flex justify-between items-center '>
                <Image src={assets.logo} width={180} alt='' className='w-[130] sm:w-auto' />
                <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0_#000000]' >
                    Get started <Image src={assets.arrow} alt='' />

                </button>
            </div>

            <div className='text-center my-24'>
                <h1 className='text-2xl sm:text-5xl font-semibold max-w-175px mx-auto'>{data.title}</h1>
                <Image src={data.author_img} width={60} height={60} alt='' className='mx-auto mt-6 border border-white rounded-full' />
                <p className='mt-1 pb-2 text-lg max-w-185px mx-auto '>{data.author}</p>
            </div>
        </div>

        <div>
            
        </div>
    </> : <></>
  )
}

export default page