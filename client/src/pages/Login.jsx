import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Login() {

    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const data = await login(email, password);

            localStorage.setItem("token", data.token);

            setUser(data.user);

            navigate("/admin");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Login failed."
            );

        }

        setLoading(false);

    }

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "80vh"
            }}
        >

            <form
                onSubmit={handleSubmit}
                style={{
                    width: 420,
                    padding: 30,
                    borderRadius: 10,
                    boxShadow: "0 0 20px rgba(0,0,0,.15)"
                }}
            >

                <h2>Admin Login</h2>

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    style={{
                        width:"100%",
                        padding:12,
                        marginTop:20
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    style={{
                        width:"100%",
                        padding:12,
                        marginTop:15
                    }}
                />

                <button
                    style={{
                        width:"100%",
                        padding:12,
                        marginTop:20
                    }}
                >
                    {loading ? "Signing in..." : "Login"}
                </button>

            </form>

        </div>

    );

}