import React, { useState, type ChangeEvent } from "react";

export default function Ex01() {
    const [text, setText] = useState("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    };

    return (
        <div>
            <h1>bai 1</h1>
            <h2>Kiem tra do dai chuoi nhap vao</h2>

            <input
                type="text"
                placeholder="Nhap vao day"
                value={text}
                onChange={handleChange}
            />

            {text.length > 5 && (
                <p>Chuoi nhap vao dai hon 5 ky tu!</p>
            )}
        </div>
    );
}
