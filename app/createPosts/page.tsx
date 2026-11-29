import NewPostForm from "@/app/components/NewPostForm";
import styles from "@/app/posts.module.css";

export default function CreatePostsPage() {
    return (
        <main className={styles.screen + " " + styles.composer}>
            <NewPostForm />
        </main>
    );
}