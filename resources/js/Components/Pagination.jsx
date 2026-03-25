import { Link } from "@inertiajs/react";

// import React from "react";

export default function Pagination({ posts }) {
    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2">
            <div className="join gap-1">
                {posts?.links &&
                    posts.links.map((link) =>
                        link.url ? (
                            <Link
                                key={link.label}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                                className={`${link.active ? "btn-primary" : "btn-ghost"} join-item btn btn-square w-max p-2 px-3 rounded`}
                                href={`${link.url}`}
                            />
                        ) : (
                            <span
                                key={link.label}
                                dangerouslySetInnerHTML={{
                                    __html: link.label,
                                }}
                                className="btn-ghost join-item btn btn-square w-max p-2 px-3"
                                href={`${link.url}`}
                            ></span>
                        ),
                    )}
                {/* <button className="join-item btn">»</button> */}
            </div>
        </div>
    );
}
