import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ICardProp } from "@/types/types"
import { redirect } from "next/navigation"


const CardComp = ({ title, slug, content, createdAt }: ICardProp) => {

    const handleViewPost = async () => {
        redirect(`/view/${slug}`)
    }

    return (
        // <Card className="w-full h-72 max-w-sm">
        //     <CardHeader>
        //         <CardTitle>{title}</CardTitle>
        //         <CardDescription>
        //             Created At: {createdAt?.slice(0, 10)}
        //         </CardDescription>
        //         <CardAction>
        //             <button onClick={handleViewPost} className="btn btn-ghost">View</button>
        //         </CardAction>
        //     </CardHeader>
        //     <CardContent>
        //         <div className="overflow-scroll" dangerouslySetInnerHTML={{ __html: content.slice(0, 500) }}></div>
        //     </CardContent>
        // </Card>

        <div className="card bg-base-100 w-96 shadow-sm">
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <div className="overflow-scroll" dangerouslySetInnerHTML={{ __html: content.slice(0, 500) }}></div>
                <div className="card-actions justify-end">
                    <button onClick={handleViewPost} className="btn btn-primary">View</button>
                </div>
            </div>
        </div>
    )
}
export default CardComp