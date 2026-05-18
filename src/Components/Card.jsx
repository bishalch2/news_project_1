import React from 'react'
import Noimage from '../Asset/noimage.jpg'

const Card = ({title,description,urlToImage,url}) => {
  return (
    <>
    <div
   class="bg-white border border-slate-200 shadow-sm w-full max-w-sm rounded-lg mx-auto mt-6 overflow-hidden dark:bg-neutral-800 dark:border-neutral-700">
   <div class="aspect-[3/2] w-full">
      <img src={urlToImage || Noimage} class="w-full h-full object-cover" alt="Card image" onError={(e)=>{
         e.target.src=Noimage
      }} />
   </div>

   <div class="p-4 sm:p-6">
      <h3 class="text-slate-900 text-base font-semibold dark:text-slate-50">{title}</h3>
      <p class="mt-2 text-sm text-slate-600 leading-relaxed dark:text-slate-400">{description}</p>

      <a href={url}
         class="inline-block mt-6 py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
         Read more
      </a>
   </div>
</div>
    </>
  )
}

export default Card