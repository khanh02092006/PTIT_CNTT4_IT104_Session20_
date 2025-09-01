import React, { useMemo, useState, type ChangeEvent } from "react";

// kieu du lieu
type Item = { id: number; name: string; description: string };

// data mau
const data: Item[] = [
    { id: 1, name: "Apple iPhone 13", description: "Smartphone moi nhat cua Apple" },
    { id: 2, name: "Samsung Galaxy S21", description: "Smartphone flagship cua Samsung" },
    { id: 3, name: "OnePlus 9 Pro", description: "Smartphone hieu suat cao tu OnePlus" },
    { id: 4, name: "Google Pixel 6", description: "Dien thoai thong minh cua Google" },
    { id: 5, name: "Xiaomi Mi 11", description: "Dien thoai thong minh gia re" },
];

// ham bo dau (normalize) de tim kiem khoi dau
function normalize(str: string) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .trim();
}

export default function Ex09() {
    const [q, setQ] = useState("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setQ(e.target.value);
    };

    const results = useMemo(() => {
        const key = normalize(q);
        if (!key) return data;
        return data.filter(
            (item) =>
                normalize(item.name).includes(key) ||
                normalize(item.description).includes(key)
        );
    }, [q]);

    return (
        <div>
            <h2>Tim kiem san pham</h2>

            <input
                type="text"
                placeholder="Nhap tu khoa tim kiem..."
                value={q}
                onChange={handleChange}
            />

            <p>
                {q.trim()
                    ? `${results.length} ket qua tim thay cho "${q.trim()}"`
                    : `Hien ${results.length} muc`}
            </p>

            <ul>
                {results.map((item) => (
                    <li key={item.id}>
                        <strong>{item.name}</strong>
                        <div>{item.description}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
