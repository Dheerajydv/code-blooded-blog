import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from "react";
import axios from "axios";


const aiFormSchema = z.object({
    topic: z.string(),
    wordLimit: z.string()
})

const Gemini = () => {

    const [aiResponse, setAiResponse] = useState("")
    const [loading, setLoading] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof aiFormSchema>>({
        resolver: zodResolver(aiFormSchema),
        defaultValues: {
            topic: "",
            wordLimit: ""
        }
    })

    const onSubmit = async (values: z.infer<typeof aiFormSchema>) => {
        setLoading(true)
        try {
            console.log(values)
            const topic = values.topic
            const wordLimit = values.wordLimit
            const response = await axios.post("/api/posts/create/ai", {
                topic, wordLimit
            })

            console.log(response)
            setAiResponse(response.data.geminiResponse)

        } catch (error) {
            console.log(error)

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col justify-center w-full items-center">
            <h1 className="text-2xl text-center mb-2 text-primary">Get Help from AI</h1>
            <form className="flex flex-col mb-2 sm:flex-col md:flex-row lg:flex-row justify-center items-center gap-4" onSubmit={handleSubmit(onSubmit)}>
                <input placeholder="Enter Your Topic" type="text" className="input" {...register("topic")} />
                <input placeholder="Enter Word Limit" type="number" className="input" {...register("wordLimit")} />
                <button type="submit" className="btn btn-primary">{loading ? "Generating..." : "Generate"}</button>
            </form>
            <div className="flex flex-col gap-2">
                <p className="text-xl text-secondary text-center">AI RESPONSE</p>
                {loading ? <span className="loading loading-ball loading-xl"></span> : <p className="text-center w-96">{aiResponse === "" ? "AI Response will appear here." : aiResponse}</p>}
            </div>
        </div>
    )
}
export default Gemini