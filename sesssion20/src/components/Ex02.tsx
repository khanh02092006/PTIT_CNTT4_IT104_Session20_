import React, { useState, type FormEvent, type ChangeEvent } from "react";

export default function Ex02() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState<{ name: string; email: string } | null>(null);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault(); // ngăn reload trang
        setSubmitted({ name, email });
    };

    return (
        <div>
            <h1>bai 2</h1>
            <h2>Thong tin nguoi dung</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        placeholder="Nhap ten"
                        value={name}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <input
                        type="email"
                        placeholder="Nhap email"
                        value={email}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    />
                </div>

                <button type="submit">Gui</button>
            </form>

            {submitted && (
                <div>
                    <h3>Thong tin da nhap:</h3>
                    <p>Ten: {submitted.name}</p>
                    <p>Email: {submitted.email}</p>
                </div>
            )}
        </div>
    );
}
