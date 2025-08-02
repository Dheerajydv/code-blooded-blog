"use client"

import CardComp from "@/components/Card"
import { IPostData } from "@/types/types";
import axios from "axios"
import { useEffect, useState } from "react"
import { toast } from "react-hot-toast";

const Home = () => {

  const [loading, setLoading] = useState(false);
  const [allPostData, setAllPostData] = useState<IPostData[]>([])

  const fetchAllPosts = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/posts/all");
      setAllPostData(response.data?.data);

    } catch (err: any) {
      toast.error(err.response.data.message)
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAllPosts();
  }, [])

  return (
    <div className="p-4 gap-4 flex flex-wrap justify-center items-start mt-4 min-h-screen max-w-screen">
      {loading ? <span className="loading loading-ball loading-xl"></span> : (allPostData.map((post) => (
        <CardComp key={post.title} slug={post.slug} title={post.title} content={post.content} createdAt={post.createdAt} />
      )))}
    </div>
  )
}
export default Home