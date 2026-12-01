//a dynamic user profile
import getCollection, {PROFILES_COLLECTION} from "@/db";
import ProfilePreview from "@/app/components/ProfilePreview";


export default async function userProfile({params,}: { params: Promise<{ username: string }>; }){
    const { username } = await params;

    const profileCollection = await getCollection(PROFILES_COLLECTION);
    const user = await profileCollection.findOne({username});

    return (
        <>
            <ProfilePreview user = {user} />
        </>
    )
}