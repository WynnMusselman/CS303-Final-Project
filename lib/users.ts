//i used this tutorial: https://www.geeksforgeeks.org/nextjs/how-to-integrate-mongodb-in-next-js/

import getCollection, { PROFILES_COLLECTION } from "@/db";
import type { ProfileProps } from "@/app/types/ProfileProps";
import {PostProps} from "@/app/types/PostProps";

export async function getUser(username: string): Promise<ProfileProps> {
    const collection = await getCollection(PROFILES_COLLECTION);
    const data = await collection.find({username}).toArray();

    return data.reverse().map((user) => ({
        username: user.username,
        picture: user.picture,
        posts: user.posts,
        liked_tags: user.liked_tags,
    }));
}