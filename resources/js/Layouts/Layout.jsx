import { Link, useForm, usePage } from "@inertiajs/react";
import Toast from "../Components/Toast";

export default function Layout({ children }) {
    const { url } = usePage();
    // console.log(useForm);
    const activePage =
        "border-b-white border border-2 border-t-0 border-r-0 border-l-0";
    return (
        <>
            <Toast />
            <header>
                <nav className="navbar bg-gray-950 shadow-sm gap-2">
                    <Link
                        className={`btn btn-ghost text-white rounded-b-none text-xl ${url === "/" ? activePage : ""}`}
                        href={"/"}
                    >
                        Home
                    </Link>
                    <Link
                        href={"/posts/create"}
                        className={`btn btn-ghost hover:bg-black hover:border-t-0 hover:border-r-0 hover:border-l-0 text-white rounded-b-none text-xl ${url === "/create" ? activePage : ""}`}
                    >
                        Create
                    </Link>
                </nav>
            </header>

            <main>{children}</main>
        </>
    );
}
