import { update } from "@/actions/App/Http/Controllers/PostController";
import { InputError } from "@/components/input-error";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AppLayout from "@/layouts/app-layout";
import { cn } from "@/lib/utils";
import { Post } from "@/types";
import { Form } from "@inertiajs/react";

interface PostsEditProps {
    post: Post;
}

export default function PostsEdit({ post }: PostsEditProps) {
    return (
        <AppLayout>
            <Card>
                <CardHeader>
                    <CardTitle>Edit Post</CardTitle>
                    <CardDescription>Edit an existing Post</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form action={update(post.id)} className="space-y-4">
                        {({ errors }) => (
                            <>
                                <div>
                                    <label
                                        htmlFor="title"
                                        className="block mb-1"
                                    >
                                        Title
                                    </label>
                                    <Input
                                        id="title"
                                        name="title"
                                        type="text"
                                        defaultValue={post.title}
                                        aria-invalid={!!errors.title}
                                        className={cn(
                                            "w-full border rounded px-3 py-2",
                                            errors.title && "border-red-500",
                                        )}
                                    />
                                    <InputError message={errors.title} />
                                </div>

                                <div>
                                    <label
                                        htmlFor="body"
                                        className="block mb-1"
                                    >
                                        Body
                                    </label>
                                    <Textarea
                                        id="body"
                                        name="body"
                                        defaultValue={post.body}
                                        aria-invalid={!!errors.body}
                                        className={cn(
                                            "w-full border rounded px-3 py-2",
                                            errors.body && "border-red-500",
                                        )}
                                    />
                                    <InputError message={errors.body} />
                                </div>
                                <Button type="submit">Update</Button>
                            </>
                        )}
                    </Form>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
