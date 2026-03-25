import { useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, errors, processing } = useForm({ body: "" });
    // console.log(useForm());

    function submit(e) {
        e.preventDefault();
        post("/posts");
    }

    return (
        <div className="flex flex-col text-center m-3">
            <h1 className="text-4xl font-bold">Create Post</h1>
            <div className="w-1/2 mx-auto">
                <form
                    onSubmit={submit}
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
                        Post
                    </button>
                </form>
            </div>
        </div>
    );
}
