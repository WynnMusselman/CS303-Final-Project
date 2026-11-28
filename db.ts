import { MongoClient, Db, Collection } from 'mongodb';

const MONGO_URI = process.env.MONGO_URI as string;

if(!MONGO_URI) {
    throw new Error('MongoDB URI is missing');
}

const DB_NAME = "gameSocial";
export const POSTS_COLLECTION = "posts";
export const PROFILES_COLLECTION = "users";

let client: MongoClient | null = null;
let db: Db | null = null;

aysnc function connect(): Promise<Db>{
    if(!client) {
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}

export default async function getCollection( collectionName: string ): Promise<Collection> {
    if(!db){
        db = await connect();
    }
    return db.collection(collectionName);

}