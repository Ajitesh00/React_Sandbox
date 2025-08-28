import React from "react";

export default function Props( {props}) {
    return (
        <div style={{ marginTop: 60 }}>
            <h2>Welcome { props.name.fname }, this is a simple props example</h2>
        </div>
    );
}