import { Link, useForm, usePage } from "@inertiajs/react";
import Card from "../Components/Card";
import Modal from "../Components/Modal";
import Layout from "../Layouts/Layout";
import { useState } from "react";
import Pagination from "../Components/Pagination";
import Table from "../Components/Table";
import { HiMiniEllipsisHorizontal } from "react-icons/hi2";
function Home({ posts }) {
    console.log(posts);
    const [showPost, setShowPost] = useState(false);
    // const [showPost, setShowPost] = useState(false);
    const { delete: destroy } = useForm();
    const [selectedPost, setSelectedPost] = useState(null);

    function handleDelete(e) {
        e.preventDefault();
        const id = selectedPost.id;
        destroy(`/posts/${id}`);
        setShowPost(false);
    }

    return (
        <>
            {/* <div className="flex justify-center m-4">
                <input type="text" className="input" />
            </div>
            <div className="flex flex-wrap gap-2 p-5 m-10 justify-center">
                {posts &&
                    posts.data.map((post) => (
                        <div
                            key={post.id}
                            className="card w-96 bg-base-100 card-sm shadow-sm"
                        >
                            <div className="card-body">
                                <h2 className="card-title">Post {post.id}</h2>
                                <p className="font-semibold">{post.body}</p>
                                <p>
                                    {new Date(post.created_at).toDateString()}
                                </p>
                                <div className="justify-end card-actions">
                                    <button
                                        className="btn btn-neutral btn-sm"
                                        onClick={() => {
                                            setSelectedPost(post);
                                            setShowPost(true);
                                        }}
                                    >
                                        View
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
            </div> */}

            <Table
                columns={[
                    { label: "ID", key: "id" },
                    { label: "Post", key: "body" },
                ]}
                data={posts.data}
                actions={(row) => (
                    <>
                        <div className="dropdown dropdown-end">
                            <div
                                tabIndex={0}
                                role="button"
                                className="hover:bg-gray-100 p-2 rounded m-1"
                            >
                                <HiMiniEllipsisHorizontal />
                            </div>
                            <ul
                                tabIndex="-1"
                                className="dropdown-content menu bg-base-100 rounded-box z-1 p-0 shadow-sm"
                            >
                                <li className="p-0">
                                    <Link
                                        href={`/posts/${row.id}/edit`}
                                        className="text-neutral text-center"
                                    >
                                        Edit
                                    </Link>
                                </li>
                                <li className="border-t-1 border-gray-100">
                                    <button
                                        onClick={() => deletePost(row.id)}
                                        className="text-red-500 hover:bg-text-600 hover:bg-opacity-200 hover:bg-red-200 hover:rounded-0"
                                    >
                                        Delete
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </>
                )}
            />

            <Modal
                show={showPost}
                onClose={() => setShowPost(false)}
                title={`Post ${selectedPost?.id}`}
            >
                <p>{selectedPost?.body}</p>

                <div className="">
                    <form onSubmit={handleDelete}>
                        <button className="btn btn-error btn-sm">Delete</button>
                    </form>
                </div>
            </Modal>
            <Pagination posts={posts} />
        </>
    );
}

Home.layout = (page) => <Layout children={page} />;

export default Home;
