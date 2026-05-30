import { useState } from "react";
import Body from "./Body";


function Header({setUser}){

    const [input,setInput] = useState("");
    

    // function SreachClick(){

    //     const name = user;
    //     <Body name="Sachin9068"/>

    // }

    return(

<div className="h-xl bg-gray-100">

  {/* Header */}
  <div style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#0f0f0f",
    borderBottom: "0.5px solid #2a2a2a",
    padding: "1rem 2.5rem",
    fontFamily: "'DM Sans', sans-serif",
  }}>

    {/* Logo */}
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"
          fill="#AFA9EC"/>
      </svg>
      <span style={{ fontSize: 16, fontWeight: 500, color: "#ffffff", letterSpacing: "0.01em" }}>
        GitHub Profiles
      </span>
    </div>

    {/* Search */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{
        display: "flex", alignItems: "center",
        background: "#1a1a1a",
        border: "0.5px solid #333",
        borderRadius: 10,
        padding: "0 14px",
        gap: 8,
        height: 42,
      }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Enter username..."
          style={{
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#ffffff",
            fontSize: 14,
            width: 200,
            fontFamily: "'DM Sans', sans-serif",
          }}
          onChange={(e)=>setInput(e.target.value)}
        />
      </div>

      <button style={{
        height: 42,
        padding: "0 18px",
        background: "#534AB7",
        color: "#EEEDFE",
        border: "none",
        borderRadius: 10,
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif",
        letterSpacing: "0.01em",
        transition: "opacity 0.15s",
      }}
        onMouseEnter={e => e.target.style.opacity = 0.85}
        onMouseLeave={e => e.target.style.opacity = 1}

        onClick={()=>{setUser(input)}}
      >
        Search
      </button>
    </div>

  </div>

</div>
    )
}

export default Header;

