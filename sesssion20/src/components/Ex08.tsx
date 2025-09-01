import React, { useReducer, type ChangeEvent } from "react";

// Kiểu dữ liệu cho state
type UserState = {
    name: string;
    email: string;
};

// Kiểu action
type Action =
    | { type: "SET_NAME"; payload: string }
    | { type: "SET_EMAIL"; payload: string };

// Reducer
function userReducer(state: UserState, action: Action): UserState {
    switch (action.type) {
        case "SET_NAME":
            return { ...state, name: action.payload };
        case "SET_EMAIL":
            return { ...state, email: action.payload };
        default:
            return state;
    }
}

export default function Ex08() {
    const [state, dispatch] = useReducer(userReducer, {
        name: "",
        email: "",
    });

    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_NAME", payload: e.target.value });
    };

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "SET_EMAIL", payload: e.target.value });
    };

    return (
        <div>
            <h2>User Information Form</h2>

            <div>
                <label>
                    Ten:
                    <input type="text" value={state.name} onChange={handleNameChange} />
                </label>
            </div>

            <div>
                <label>
                    Email:
                    <input type="email" value={state.email} onChange={handleEmailChange} />
                </label>
            </div>

            <h3>Thong tin nguoi dung:</h3>
            <p>Ten: {state.name || "(Chua nhap)"}</p>
            <p>Email: {state.email || "(Chua nhap)"}</p>
        </div>
    );
}
