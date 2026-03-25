import { useForm } from "@inertiajs/react";

export default function Show({ post }) {
    const { delete: destroy } = useForm();

    function submit(e) {
        e.preventDefault();
        destroy(`/posts/${post.id}`);
    }
    return (
        <div className="flex justify-center mx-auto w-1/2 p-5">
            <div className="shadow rounded p-4 border-gray-500 gap-2 overflow-hidden">
                <p className="text-2xl">{post.body}</p>
                <p className="text-slate-400 font-semibold text-sm">
                    Post on: {new Date(post.created_at).toDateString()}
                </p>

                <div className="flex flex-wrap just-center items-center gap-2 mt-5">
                    <form onSubmit={submit} className="flex">
                        <button className="btn btn-error w-full">Delete</button>
                    </form>
                    <form className="flex">
                        <button className="btn btn-primary w-full">
                            Update
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
