import React, { useEffect, useRef, useState } from "react";

type ModalProps = {
    open: boolean;
    onClose: () => void;
};

function Modal({ open, onClose }: ModalProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    // Tu dong focus khi modal mo
    useEffect(() => {
        if (open) {
            inputRef.current?.focus();
        }
    }, [open]);

    // Dong modal bang phim ESC
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    if (!open) return null;

    return (
        // Backdrop: click de dong
        <div
            onClick={onClose}
            role="presentation"
            style={{ padding: 24 }}
        >
            {/* Hop thoai: chan su kien click noi bo */}
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="modal-title">Dang nhap</h2>

                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Nhap ten nguoi dung"
                />

                <div>
                    <button onClick={onClose}>Dong</button>
                </div>
            </div>
        </div>
    );
}

export default function Ex06() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <h1>Ung dung React voi Modal va Focus Input</h1>
            <button onClick={() => setOpen(true)}>Mo Modal</button>

            <Modal open={open} onClose={() => setOpen(false)} />
        </div>
    );
}
