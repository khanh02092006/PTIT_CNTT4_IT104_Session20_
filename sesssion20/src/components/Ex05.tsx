import React, { useState, useEffect } from "react";

export default function Ex05() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        // tạo interval mỗi giây +1
        const intervalId = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);

        // cleanup khi component bị unmount
        return () => {
            clearInterval(intervalId);
            console.log("Bo dem da dung lai!");
        };
    }, []);

    return (
        <div>
            <h1>bai 5</h1>
            <h2>Bo hen gio</h2>
            <p>Thoi gian da troi qua: {seconds} giay</p>
        </div>
    );
}
