//this is the static profile page that everyone's page is based off of

// "use client" - only needs this if i am using a react hook

import {ProfileProps} from "@/app/types/ProfileProps";
import {PostProps} from "@/app/types/PostProps";
// import {useState} from "react";

export default function ProfilePage({ user }: { user: ProfileProps }){

    return(
        <main>
            <img src = {user.picture} alt = "{${user.username}'s profile picture}"/>
            <h2>{user.username}</h2>
            <div>
                {
                    user.liked_tags.map((tag: string) => (
                        <span key = {tag}>{tag} </span>
                    ))
                }
            </div>

            <div>
                {
                    user.posts.map((post: PostProps) => (
                        <div key = {post.id}></div>
                    ))
                }
            </div>
        </main>
    )
}