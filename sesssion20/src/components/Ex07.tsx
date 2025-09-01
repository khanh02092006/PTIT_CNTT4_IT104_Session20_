import React, { useReducer } from "react";

// Định nghĩa reducer
type Action = { type: "increment" } | { type: "decrement" };

function reducer(state: number, action: Action): number {
    switch (action.type) {
        case "increment":
            return state + 1;
        case "decrement":
            return state - 1;
        default:
            return state;
    }
}

export default function Ex07() {
    const [count, dispatch] = useReducer(reducer, 0);

    return (
        <div>
            <h2>So dem: {count}</h2>
            <button onClick={() => dispatch({ type: "increment" })}>Tang</button>
            <button onClick={() => dispatch({ type: "decrement" })}>Giam</button>
        </div>
    );
}
