//File worked on by Wynn, Jess, and Kelly
//We referenced the mongodb and auth.js connector documentation to implement db.ts as well as referenced Next.JS lab 3 for getCollection()
//mongodb + auth.js connector documentation --> https://authjs.dev/getting-started/adapters/mongodb#setup

import { MongoClient, type Collection, ServerApiVersion } from "mongodb"

if (!process.env.MONGO_URL) {
    throw new Error('Invalid/Missing environment variable: "MONGO_URL"')
}

const uri = process.env.MONGO_URL
const options = {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
}

let client: MongoClient

if (process.env.NODE_ENV === "development") {
    // In development mode, use a global variable so that the value
    // is preserved across module reloads caused by HMR (Hot Module Replacement).
    let globalWithMongo = global as typeof globalThis & {
        _mongoClient?: MongoClient
    }

    if (!globalWithMongo._mongoClient) {
        globalWithMongo._mongoClient = new MongoClient(uri, options)
    }
    client = globalWithMongo._mongoClient
} else {
    // In production mode, it's best to not use a global variable.
    client = new MongoClient(uri, options)
}

export {client}; //Client needs to be exported so that auth.ts can be able to use it


const DB_NAME = "gameSocial";
export const POSTS_COLLECTION = "posts";
export const PROFILES_COLLECTION = "users";

// Connect the shared MongoDB client and return the requested collection in gameSocial.
export default async function getCollection(name: string): Promise<Collection> {
    if (!client) {
        const url = process.env.MONGO_URL;
        if (!url) {
            throw new Error("MONGO_URL is missing from .env.local");
        }
        client = new MongoClient(url);
    }


    await client.connect();
    return client.db(DB_NAME).collection(name);
}
