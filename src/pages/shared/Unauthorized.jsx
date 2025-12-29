// src/pages/shared/Unauthorized.jsx
export default function Unauthorized(){
    return (
        <div style={{ minHeight:"100vh", display:"grid", placeItems:"center", padding:40 }}>
            <div className="card" style={{ maxWidth:560, textAlign:"center" }}>
                <h2>Access Denied</h2>
                <p className="muted">You don't have permission to view this page.</p>
            </div>
        </div>
    );
}
