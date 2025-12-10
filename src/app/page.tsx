import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Card>
        <CardContent>
          <h1>Welcome to the Landing Page</h1>
          <br/>
          <Link href="./login">
          <Button>Login</Button></Link>
          <p>     </p>
          <Link href="./register">
          <Button>Register</Button></Link>
        </CardContent>
      </Card>
    </div>
  );
}
