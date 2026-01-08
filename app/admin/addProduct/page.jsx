'use client'
import { assets } from '@/assets/assets'
import axios from 'axios'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const page = () => {

  const [image, setImage] = useState(false)
  const [data, setData] = useState({
    title: '',
    description: '',
    category: 'Startup',
    author: 'John Doe',
    authorImg: '/author_img.png'

  })

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }))
    console.log(data);

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('author', data.author);
    formData.append('authorImg', data.authorImg);
    formData.append('image', image);
    const response = await axios.post('/api/blog', formData);
    if (response.data.success) {
      toast.success(response.data.msg);
      setImage(false);
      setData(
        {
          title: '',
          description: '',
          category: 'Startup',
          author: 'John Doe',
          authorImg: '/author_img.png'

        })

    }
    else {
      toast.error(error);
    }
  }

  // useEffect(() => {
  //   console.log(data);
  // }, [data]);

  return (

    <>
      <form onSubmit={handleSubmit} className='pt-5 px-5 sm:pt-12 sm:pl-16'>
        <p className='text-xl'>Upload Thumbnail</p>
        <label htmlFor="image">
          <Image src={!image ? assets.upload_area : URL.createObjectURL(image)} className='mt-4' width={140} height={70} alt='' />

        </label>
        <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden required />

        <p className='text-xl mt-4'>Blog Title</p>
        <input name='title' onChange={handleChange} value={data.title} type="text" placeholder='Type Here' required className='w-full sm:w-125 mt-4 px-4 py-3 border' />
        <p className='text-xl mt-4'>Blog Description</p>
        <textarea name='description' onChange={handleChange} value={data.description} type="text" placeholder='Write Content Here' rows={6} required className='w-full sm:w-[500px] mt-4 px-4 py-3 border' />
        <div className='mt-4'>
          <p className='text-xl mt-4'>
            Blog Category
          </p>

          <select name="category" onChange={handleChange} value={data.category} className='w-40 mt-4 px-4 py-3 border text-gray-500' >
            <option value="Startup">Startup</option>
            <option value="Technology">Technology</option>
            <option value="Lifestyle">Lifestyle</option>
          </select>
        </div>
        {/* <br /> */}
        <button type='submit' className='mt-4  w-40 h-12 bg-black text-white'>Add Blog</button>
      </form>
    </>
  )
}

export default page