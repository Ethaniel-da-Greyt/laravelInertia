import { usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";

export default function Toast() {
    const { flash = {} } = usePage().props;
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (flash?.toast) {
            setShow(true);

            const timer = setTimeout(() => {
                setShow(false);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [flash?.toast]);

    if (!flash?.toast || !show) return null;

    return (
        <div className="toast toast-top toast-center z-50">
            <div
                className={`alert ${
                    flash.toast.type === "success"
                        ? "alert-success"
                        : flash.toast.type === "error"
                          ? "alert-error"
                          : "alert-info"
                } shadow-lg`}
            >
                <span>{flash.toast.message}</span>
            </div>
        </div>
    );
}
