import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";
import SEO from "../components/SEO";
import { api, setAuthToken } from "../lib/api";
import { setToken } from "../lib/storage";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("admin@rbfitness.local");
  const [password, setPassword] = React.useState("admin123");
  const [status, setStatus] = React.useState("");

  async function submit(e) {
    e.preventDefault();
    setStatus("Signing in...");
    try {
      const res = await api.post("/api/auth/login", { email, password });
      const token = res.data.token;
      setToken(token);
      setAuthToken(token);
      navigate("/admin");
    } catch (err) {
      setStatus(err?.response?.data?.message || "Login failed");
    }
  }

  return (
    <>
      <SEO title="Admin Login" path="/admin/login" />
      <Container className="pt-14">
        <div className="max-w-md mx-auto rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
          <div className="font-extrabold text-xl">Admin Login</div>
          <p className="mt-2 text-sm text-zinc-400">
            Default credentials are seeded on the server. Change them after first login.
          </p>

          <form className="mt-5 space-y-3" onSubmit={submit}>
            <div>
              <label className="text-xs text-zinc-400">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500" />
            </div>
            <div>
              <label className="text-xs text-zinc-400">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500" />
            </div>

            {status && <div className="text-sm text-zinc-400">{status}</div>}
            <Button type="submit" className="w-full">Sign in</Button>
          </form>
        </div>
      </Container>
    </>
  );
}
