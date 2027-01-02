import { store } from "@/actions/App/Http/Controllers/PostController";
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
import { Form } from "@inertiajs/react";

export default function PostsCreate() {
    return (
        <AppLayout>
            <Card>
                <CardHeader>
                    <CardTitle>Create Post</CardTitle>
                    <CardDescription>Create a New Post</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form action={store()} className="space-y-4">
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
                                        aria-invalid={!!errors.body}
                                        className={cn(
                                            "w-full border rounded px-3 py-2",
                                            errors.body && "border-red-500",
                                        )}
                                    />
                                    <InputError message={errors.body} />
                                </div>
                                <Button type="submit">Create</Button>
                            </>
                        )}
                    </Form>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
