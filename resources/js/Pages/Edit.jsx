// import React from 'react'

import { useForm, usePage } from "@inertiajs/react";

export default function Edit({ post }) {
    // const { post } = usePage().props;
    const { data, setData, put, errors, processing } = useForm({
        body: post.body,
    });

    function handleUpdate(e) {
        e.preventDefault();
        put(`/posts/${post.id}`);
    }
    return (
        // <div className="flex justify-center p-2">
        <div className="card shadow-sm  w-1/2 mx-auto flex justify-center mt-6">
            <h3 className="text-center font-bold text-2xl">Edit Post</h3>

            <div className="card-body">
                <form
                    onSubmit={handleUpdate}
                    className="flex justify-center flex-col p-2 gap-2"
                >
                    <textarea
                        rows={10}
                        value={data.body}
                        onChange={(e) => setData("body", e.target.value)}
                        className={`${errors.body ? "border border-red-500" : "border border-gray-400"} rounded w-full p-3`}
                    ></textarea>
                    {errors.body && (
                        <p className="text-red-500 font-semibold">
                            {errors.body}
                        </p>
                    )}
                    <button className="btn btn-primary" disabled={processing}>
                        Update
                    </button>
                </form>
            </div>
        </div>
        // </div>
    );
}
