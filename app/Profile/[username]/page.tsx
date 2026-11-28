//a dynamic user profile

export default async function userProfile({ params, }: {params: Promise<{username: string}>;}){
    const { username } = await params;

    const user = await db.user.findUnique({ where : { username}});
}