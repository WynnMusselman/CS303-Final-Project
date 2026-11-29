
export type PostProps = {
    id: string | number;
    legacyId?: number;
    username: string;
    title: string;
    content: string;
    tags: string[];
    likes: number;
    dislikes: number;
};
