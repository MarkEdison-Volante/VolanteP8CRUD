'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import { API_BASE } from "@/lib/config";

import { FormEvent } from "react";

export default function LoginPage() {

    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleLogin(e: FormEvent) {
        e.preventDefault();
    setError('');


    const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
        if (!res.ok) {
            setError(data.message || 'Login failed');
            return;
    }

    saveToken(data.accessToken);
        router.push('/dashboard');
    }

    return (
        <div style={{backgroundColor:"gray"}} className="flex items-center justify-center h-screen">
        <Card style={{backgroundColor:"green"}} className="w-full max-w-sm p-6">

        <CardContent>
        <h1 style={{fontSize: "30px"}} className="text-x1 font-bold mb-4">Login</h1>

        <form onSubmit={handleLogin} className="space-y-4">
        <Input style={{backgroundColor:"white"}} placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <Input style={{backgroundColor:"white"}} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Button style={{backgroundColor:"orange"}} className="w-full" type="submit">Login</Button>
        </form>

        <Button style={{color:"black"}} variant="link" className="mt-2 w-full" onClick={() => router.push('/register')}>Create an account</Button>
        </CardContent>
        </Card>
        </div>
    )
}