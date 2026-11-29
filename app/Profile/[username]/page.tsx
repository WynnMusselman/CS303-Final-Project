//a dynamic user profile
import getCollection, {PROFILES_COLLECTION} from "@/db";


export default async function userProfile({params,}: { params: Promise<{ username: string }>; }){
    const { username } = await params;

    const profileCollection = await getCollection(PROFILE_COLLECTION);
    const user = await profileCollection.findUnique({ where : { username}});
}