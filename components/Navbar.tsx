"use client"

import { redirect } from "next/navigation"
import { Button } from "./ui/button"
import { useEffect, useState } from "react"
import { signOut, useSession } from "next-auth/react"
import ThemeController from "./ThemeController"
import SearchBar from "./SearchBar"

const Navbar = () => {
    const session = useSession();

    //states
    const [isLogin, setIsLogin] = useState(false);

    const handleCreateNewPost = () => {
        redirect("/create");
    }

    const handleLogout = () => {
        signOut();
    }

    const handleSignIn = () => {
        redirect("/sign-in")
    }

    useEffect(() => {
        if (session.status !== "unauthenticated") {
            setIsLogin(true);
        } else {
            setIsLogin(false);
        }

    }, [handleLogout, handleSignIn])

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <a href="/" className="btn btn-ghost text-xl">BLOG APP</a>
            </div>
            <div className="flex gap-2">
                <div>
                    <SearchBar />
                </div>
                <div tabIndex={0} role="button" onClick={handleCreateNewPost} className="btn ml-6 btn-primary btn-circle avatar">
                    +
                </div>
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {
                            isLogin ? <>
                                <li><a onClick={handleCreateNewPost}>Create</a></li>
                                <li><a onClick={handleLogout}>Logout</a></li>
                                <ThemeController />
                            </>
                                :
                                <>
                                    <li><a onClick={handleSignIn}>SignIn</a></li>
                                    <ThemeController />
                                </>
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default Navbar