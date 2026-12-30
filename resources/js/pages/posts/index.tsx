import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import AppLayout from "@/layouts/app-layout";
import { Post } from "@/types";
import { Link } from "@inertiajs/react";

interface PostsIndexProps {
    posts: Post[];
}

export default function PostsIndex({ posts }: PostsIndexProps) {
    return (
        <AppLayout>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
                {posts.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No posts found.</p>
                    </div>
                ) : (
                    <div>
                        {posts.map((post) => (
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
                                <CardContent>
                                    {post.body.substring(0, 200)}
                                    {post.body.length > 200 && "..."}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
