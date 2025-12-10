"use client";

import { getToken, logoutUser } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

import { API_BASE } from "@/lib/config";
import { log } from "console";


interface JwtPayload {
    sub: number; username: string; role: string; exp: number; iat: number;
}

export default function DashboardHome() {

    const token = getToken();
    let username = 'Guest';

    if (token) {
        try {
        const decoded = jwtDecode<JwtPayload>(token);

        if (decoded.username) {
            username = decoded.username;
        }
        } catch (e) {
            console.error("Token decoding failed", e);
        }
    }

    return (
        <div style={{backgroundColor:"gray"}}>
        <h2 style={{color:"yellow", fontSize:"25px"}} className = "text-x1 font-semibold mb-2">Welcome, {username}</h2>
        {token && (
            <>
            <p style={{color:"yellow", fontSize:"15px"}}>Your Bearer Token:</p>
            <pre className="p-2 bg-slate-100 text-xs mt-2 break-all">{token}</pre>
            </>
        )}
        </div>
    );
}

