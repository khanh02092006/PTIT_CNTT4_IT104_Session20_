import React, { useEffect } from "react";

export default function Ex03() {
    useEffect(() => {
        console.log("Component da duoc render lan dau!");
    }, []); // chay 1 lan sau render dau

    return <h1>Chao mung ban den voi ung dung cua chung toi!</h1>;
}
