import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from 'axios';


const News = ({content,search}) => {
    const [news,setNews]=useState([]);

   const api = search
  ? `https://newsapi.org/v2/everything?q=${search}&apiKey=${import.meta.env.VITE_NEWS_API}`
  : `https://newsapi.org/v2/top-headlines?country=us&category=${content}&apiKey=${import.meta.env.VITE_NEWS_API}`
    const fetchNews=async()=>{
        const res=await axios.get(api);
        setNews(res.data.articles)

    }
    useEffect(()=>{
        fetchNews();
    },[content,search])


  return (
    <>
    {news.map((items,index)=>{
       return <Card key={index} title={items.title} description={items.description} urlToImage={items.urlToImage} url={items.url}  />
    })}
    
    </>
  )
}

export default News