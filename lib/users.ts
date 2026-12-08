//file created by wynn

//i used this tutorial: https://www.geeksforgeeks.org/nextjs/how-to-integrate-mongodb-in-next-js/
//i also referenced posts.ts created by jess!
import getCollection, { PROFILES_COLLECTION } from "@/db";
import type { ProfileProps } from "@/app/types/ProfileProps";
import {PostProps} from "@/app/types/PostProps";

export async function getUser(username: string): Promise<ProfileProps | null> {
    const collection = await getCollection(PROFILES_COLLECTION);
    const user = await collection.findOne({username: username.toLowerCase()});

    //if no profile with that username exists
    if(!user) {
        console.log("No user found");
        return null;
    }

    //returns the given user with all of their information
    return {
        githubId: user.githubId,
        username: user.username,
        picture: user.picture,
        bio: user.bio,
        posts: user.posts,
        liked_tags: user.liked_tags,
    };
}

export async function getUserFromGitHub(githubId: string){
    const collection = await getCollection(PROFILES_COLLECTION);
    const user = await collection.findOne({githubId});

    if(!user) {
        console.log("No user found");
        return null;
    }

    //returns the given user with all of their information
    return {
        githubId: githubId,
        username: user.username,
        picture: user.picture,
        bio: user.bio,
        posts: user.posts,
        liked_tags: user.liked_tags,
    };
}