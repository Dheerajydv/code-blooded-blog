import { dbConnect } from "@/lib/dbConnect";
import Post from "@/models/Blog";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, props: { params: Promise<{ searchQuery: string }> }) {
    try {
        const { searchQuery } = await props.params
        if (!searchQuery) {
            return NextResponse.json({
                message: "Search Query Not Found",
            }, { status: 404 });
        }

        await dbConnect();

        const searchedPosts = await Post.find({ title: { $regex: `^${searchQuery}`, $options: "i" } }).exec()

        return NextResponse.json({
            message: "Post Found",
            data: searchedPosts
        }, { status: 200 });


    } catch (error) {
        console.error("Some Error Occured in searching posts: ", error);
        return NextResponse.json({
            message: "Internal Server Error",
            error
        }, { status: 500 });
    }
}