
'use client';
import { useRouter } from "next/navigation";
import { getToken, logoutUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardLayout({children}: {
    children: React.ReactNode;
})  {

    const router = useRouter();
    const token = getToken();

    if (!token) {
        router.push('/login');
        return null;
    }

    function handleLogout() {
        logoutUser();
        router.push('/login');
    }

    return (
        <div style={{backgroundColor:"green", borderColor:"orange"}} className="p-6">
        <header className="flex justify-between items-center mb-6">
        <h1 style={{color:"lightblue"}} className="text-2x1 font-bold">Dashboard</h1>
        <Button variant="destructive" onClick={handleLogout}>Logout</Button>
        <Link href="./posdash">
            <Button style={{backgroundColor:"black", color:"white"}}>Positions</Button>
        </Link>
        </header>


        {children}
        </div>
    );
}