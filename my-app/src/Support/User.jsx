import { useState } from "react";

function User() {

    let[name, setName] = useState("Abha");

    let nameChange = () => {
        setName("Brinjal");
    }

    return(
        <div className="user">
            <h2>{name}</h2>
            <button onClick={nameChange}>Click</button>
        </div>
    )
}

export default User;