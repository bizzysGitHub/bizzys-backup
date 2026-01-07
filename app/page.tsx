"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const signUp = async () => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (!error) router.push("/dashboard");
    else alert(error.message);
  };

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) router.push("/dashboard");
    else alert(error.message);
  };

  return (
    <main className="p-6 max-w-sm mx-auto space-y-3">
      <h1 className="text-xl font-bold">Bizzy’s Backup</h1>

      <input
        className="border p-2 w-full"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button className="bg-black text-white p-2 w-full" onClick={signIn}>
        Sign In
      </button>

      <button className="border p-2 w-full" onClick={signUp}>
        Sign Up
      </button>
    </main>
  );
}