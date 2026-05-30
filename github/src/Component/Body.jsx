import { useEffect, useState } from "react";

function Body({name}){

    console.log(name);

const [data,getData] = useState({});


useEffect(()=>{
    if(!name) return
    fetch(`https://api.github.com/users/${name}`)
    .then(res=>res.json())
    .then(data=>getData(data))
    .catch(err=>console.log(err))
},[name])


    return(

<div className="profile-root" style={{
  fontFamily: "'DM Sans', sans-serif",
  display: "grid",
  gridTemplateColumns: "260px 1fr",
  gap: 0,
  minHeight: 380,
  border: "0.5px solid var(--color-border-secondary)",
  borderRadius: "var(--border-radius-lg)",
  overflow: "hidden",
  background: "var(--color-background-primary)"
}}>

  {/* Sidebar */}
  <div style={{
    background: "var(--color-background-secondary)",
    borderRight: "0.5px solid var(--color-border-tertiary)",
    padding: "2rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  }}>

    {/* Avatar */}
    <div style={{
      width: 84, height: 84, borderRadius: "50%",
      padding: 3,
      background: "linear-gradient(135deg, #AFA9EC, #5DCAA5)",
      marginBottom: "1rem", flexShrink: 0
    }}>
      <div style={{
        width: "100%", height: "100%", borderRadius: "50%",
        overflow: "hidden", background: "var(--color-background-primary)",
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <img src={data?.avatar_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>

    <h1 style={{
      fontFamily: "'DM Serif Display', serif",
      fontSize: 18, color: "var(--color-text-primary)",
      margin: "0 0 6px", textAlign: "center", lineHeight: 1.2
    }}>{data?.name}</h1>

    <p style={{
      fontSize: 13, color: "var(--color-text-secondary)",
      textAlign: "center", lineHeight: 1.5,
      margin: "0 0 1.5rem", fontWeight: 300
    }}>{data?.bio}</p>

    <div style={{ width: 32, height: 1, background: "var(--color-border-secondary)", margin: "0 auto 1.5rem" }} />

    {/* Stats */}
    <div style={{ display: "flex", gap: "1.5rem", width: "100%", justifyContent: "center" }}>
      {[{ num: data?.public_repos ?? "—", label: "Repos" }, { num: data?.followers ?? "—", label: "Followers" }].map(({ num, label }) => (
        <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <span style={{ fontSize: 18, fontWeight: 500, color: "var(--color-text-primary)" }}>{num}</span>
          <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</span>
        </div>
      ))}
    </div>

    <button style={{
      marginTop: "1.5rem", width: "100%", padding: "9px 0",
      borderRadius: "var(--border-radius-md)",
      background: "#534AB7", color: "#EEEDFE", border: "none",
      fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
      cursor: "pointer", letterSpacing: "0.02em"
    }}>Follow</button>

  </div>

  {/* Main */}
  <div style={{ padding: "2rem 2rem 2rem 2.25rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>

    <div>
      <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-text-tertiary)", margin: "0 0 10px" }}>About me</p>
      <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "var(--color-text-primary)", margin: "0 0 10px", fontWeight: 400 }}>Building things that matter</h2>
      <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.75, margin: 0, fontWeight: 300 }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis deleniti saepe vel sequi non eligendi dignissimos beatae, laboriosam corporis quasi aliquam asperiores ipsum suscipit accusamus eaque quos dolorem?
      </p>
    </div>

    <div style={{ borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: "1.25rem" }}>
      <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-text-tertiary)", margin: "0 0 10px" }}>Interests</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["React", "Node.js", "Open Source", "GraphQL", "DevOps"].map(tag => (
          <span key={tag} style={{
            fontSize: 12, padding: "4px 12px", borderRadius: 999,
            background: "var(--color-background-secondary)",
            border: "0.5px solid var(--color-border-tertiary)",
            color: "var(--color-text-secondary)", fontWeight: 400
          }}>{tag}</span>
        ))}
      </div>
    </div>

  </div>
</div>
    )
}

export default Body;


// https://api.github.com/users/taylorotwell