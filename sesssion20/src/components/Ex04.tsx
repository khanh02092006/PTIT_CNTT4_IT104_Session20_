import React, { useState, useEffect, type ChangeEvent } from "react";

export default function Ex04() {
    const [name, setName] = useState("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    useEffect(() => {
        if (name) {
            document.title = `Chao, ${name}!`; // thay doi tieu de khi co ten
        } else {
            document.title = "Tieu de cua trang"; // mac dinh neu chua nhap
        }
    }, [name]); // chay moi khi name thay doi

    return (
        <div>
            <h1>baif 4</h1>
            <h2>Chao mung ban den voi trang cua chung toi!</h2>
            <input
                type="text"
                placeholder="Nhap ten cua ban"
                value={name}
                onChange={handleChange}
            />
            <p>Tieu de trang se thay doi khi ban nhap ten vao truong tren.</p>
        </div>
    );
}
