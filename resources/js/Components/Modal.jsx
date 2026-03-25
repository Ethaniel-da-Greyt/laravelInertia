export default function Modal({ show, onClose, title, children }) {
    return (
        <div className={`modal ${show ? "modal-open" : ""}`}>
            <div className="modal-box">
                <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">{title}</h3>
                    <button
                        className="btn btn-sm btn-circle btn-ghost"
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>
                <div className="mt-4">{children}</div>
            </div>
            <div className="modal-backdrop" onClick={onClose}></div>
        </div>
    );
}
