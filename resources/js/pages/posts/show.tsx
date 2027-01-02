import AppLayout from "@/layouts/app-layout";
import { Comment, Post, PostLikeData } from "@/types";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import CommentForm from "@/components/comment-form";
import CommentCard from "@/components/comment-card";
import {
    Deferred,
    InfiniteScroll,
    router,
    usePage,
    usePoll,
} from "@inertiajs/react";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import CommentList from "@/components/comment-list";
import LikeButton from "@/components/like-button";
import PostActionsDropdown from "@/components/post-actions-dropdown";

interface CursorPaginator<T> {
    data: T[];
    next_cursor?: string | null;
}

interface PostsShowProps {
    post: Post;
    comments?: CursorPaginator<Comment>;
    comments_count?: number;
    likes?: PostLikeData;
    can: {
        update: boolean;
        delete: boolean;
    };
}

export default function PostsShow({
    post,
    comments,
    likes,
    comments_count,
    can,
}: PostsShowProps) {
    const commentsSectionRef = useRef<HTMLDivElement>(null);
    const commentCountRef = useRef(comments_count ?? 0);
    const iAmWritingComment = useRef(false);

    const { url } = usePage(); // 현재 페이지의 경로를 가져옴.

    usePoll(3000, {
        only: ["comments_count", "likes"],
    });

    const scrollToComments = () => {
        commentsSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    useEffect(() => {
        const newCommentCount = comments_count ?? 0;
        if (
            newCommentCount > commentCountRef.current &&
            commentCountRef.current > 0 &&
            iAmWritingComment.current
        ) {
            toast("New comments available", {
                duration: 6000,
                action: {
                    label: "View Comments",
                    onClick: () => {
                        router.visit(url, {
                            only: ["comments"],
                            reset: ["comments"],
                            preserveScroll: false,
                            onSuccess: () => scrollToComments(),
                        });
                    },
                },
            });
        }
        commentCountRef.current = newCommentCount;
        iAmWritingComment.current = false;
    }, [comments_count]);

    const handleCommentAdded = () => {
        iAmWritingComment.current = true;
        toast("Comment has been added", {
            description: "Your comment is visible",
        });
        router.visit(url, {
            only: ["comments"],
            reset: ["comments"],
            preserveState: true,
        });
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                <Card className="rounded-none">
                    <CardHeader>
                        <div className="flex item-start justify-between">
                            <div>
                                <CardTitle className="text-2xl">
                                    {post.title}
                                </CardTitle>
                                <CardDescription>
                                    By {post.user?.name} on{" "}
                                    {new Date(
                                        post.created_at,
                                    ).toLocaleDateString()}
                                </CardDescription>
                            </div>

                            <PostActionsDropdown
                                postId={post.id}
                                canUpdate={can.update}
                                canDelete={can.delete}
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-gray-700 whitespace-pre-wrap">
                            {post.body}
                        </p>
                        <Deferred
                            data="likes"
                            fallback={
                                <LikeButton
                                    postId={post.id}
                                    count={likes?.count}
                                    liked={likes?.user_has_liked}
                                    isLoading={!likes}
                                />
                            }
                        >
                            <LikeButton
                                postId={post.id}
                                count={likes?.count}
                                liked={likes?.user_has_liked}
                            />
                        </Deferred>
                    </CardContent>
                </Card>

                <CommentForm
                    postId={post.id}
                    onCommentAdded={handleCommentAdded}
                />
                <CommentList comments={comments?.data ?? []} />

                <div ref={commentsSectionRef}>
                    <InfiniteScroll data="comments"></InfiniteScroll>
                </div>
            </div>
        </AppLayout>
    );
}
