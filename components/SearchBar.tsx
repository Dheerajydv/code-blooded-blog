import { IPost } from "@/types/types";
import axios from "axios";
import { useEffect, useState } from "react";


function SearchBar() {
    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [searchedPosts, setSearchedPosts] = useState<IPost[] | null>(null)

    const fetchSearchResult = async (debouncedQuery: string) => {
        const response = await axios.get(`/api/posts/search/${debouncedQuery}`)
        console.log(response)
        setSearchedPosts(response.data.data)

    }

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedQuery(query); // update after delay
        }, 500); // 500ms debounce time

        return () => {
            clearTimeout(handler); // clear previous timer
        };
    }, [query]);

    useEffect(() => {
        if (debouncedQuery) {
            // Make API call here with debouncedQuery
            console.log("Searching for:", debouncedQuery);
            fetchSearchResult(debouncedQuery)
        }
    }, [debouncedQuery]);



    return (
        <div className="flex justify-center items-center">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="input input-bordered mr-1 w-24 md:w-auto"
            />
            <div className="dropdown dropdown-open">
                <div tabIndex={0} role="button" className="btn btn-primary rounded-field">Search</div>
                <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    {searchedPosts?.length === 0 ? <>
                        <li>
                            No Post Found
                        </li></> : searchedPosts?.map(post => (
                            <li key={post.title}>
                                <a className="cursor-pointer" href={`/view/${post.slug}`}>
                                    {post.title}
                                </a>
                            </li>
                        ))}
                </ul>
            </div>
        </div>
    );
}

export default SearchBar