"use client"

import EditorWrapper from "@/components/EditorWrapper"
import Gemini from "@/components/Gemini";
import axios from "axios";
import { useState } from "react"
import { toast } from "sonner";

const page = () => {

    //states
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [slug, setSlug] = useState("");

    const [loading, setLoading] = useState(false);

    //handle functions

    const handleCreatePost = async () => {
        setLoading(true);

        try {
            const response = await axios.post("/api/posts/create", { title, content });
            toast.success(response.data.message);
            toast.success("Post Created Sucessfully")

        } catch (err: any) {
            toast.error(err.response.data.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col md:flex-row lg:flex-row md:m-8 lg:m-8">
            <div className="card bg-base-300 rounded-box grid h-full place-items-center ml-8 md:m-l-2 lg:ml-2">{loading ? <span className="loading loading-ball loading-xl"></span> :
                <div className="flex flex-col h-screen p-4">
                    <div className="min-h-3/4">
                        <EditorWrapper title={title} setTitle={setTitle} content={content} setContent={setContent} slug={slug} setSlug={setSlug} />
                    </div>
                    <div className="flex h-1/4 w-full justify-around items-center">
                        <button className="btn btn-primary" onClick={handleCreatePost}>Create</button>
                    </div>
                </div>}</div>
            <div className="divider divider-primary"></div>
            <div className="card bg-base-300 rounded-box grid h-screen place-items-start p-4  ml-8 md:m-l-2 lg:ml-2 overflow-scroll">
                <Gemini />
            </div>
        </div>
    )
}
export default page