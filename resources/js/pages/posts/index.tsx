import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import AppLayout from "@/layouts/app-layout";
import { Post } from "@/types";
import { InfiniteScroll, Link } from "@inertiajs/react";
import { Heart } from "lucide-react";

interface CursorPaginator<T> {
    data: T[];
    next_cursor: string | null;
    next_page_url: string | null;
    prev_cursor: string | null;
    prev_page_url: string | null;
    per_page: number;
    path: string;
}

interface PostsIndexProps {
    posts: CursorPaginator<Post>;
}

export default function PostsIndex({ posts }: PostsIndexProps) {
    const items = posts.data;

    return (
        <AppLayout>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
                {items.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No posts found.</p>
                    </div>
                ) : (
                    <InfiniteScroll data="posts">
                        <div>
                            {items.map((post) => (
                                <Card
                                    key={post.id}
                                    className="rounded-none last:border-b-0 "
                                >
                                    <CardHeader>
                                        <CardTitle>
                                            <Link href={`/posts/${post.id}`}>
                                                {post.title}
                                            </Link>
                                        </CardTitle>
                                        <CardDescription>
                                            <p className="text-sm text-gray-500 mb-2">
                                                By {post.user?.name}
                                            </p>
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p>
                                            {post.body.substring(0, 200)}
                                            {post.body.length > 200 && "..."}
                                        </p>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <Heart
                                                size={16}
                                                className="text-gray-400"
                                            />
                                            <span>
                                                {post.likes_count ?? 0} likes
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </InfiniteScroll>
                )}
            </div>
        </AppLayout>
    );
}
