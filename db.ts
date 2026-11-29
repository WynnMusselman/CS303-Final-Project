import { MongoClient, type Collection } from "mongodb";

const DB_NAME = "gameSocial";
export const POSTS_COLLECTION = "posts";
export const PROFILES_COLLECTION = "users";

let client: MongoClient | null = null;

export default async function getCollection(name: string): Promise<Collection> {
    if (!client) {
        const url = process.env.MONGO_URI;
        if (!url) {
            throw new Error("MONGO_URL is missing from .env.local");
        }
        client = new MongoClient(url);
    }

    await client.connect();
    return client.db(DB_NAME).collection(name);
}