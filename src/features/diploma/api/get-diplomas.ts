"use server";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";

export interface Diploma {
    id: string;
    title: string;
    description: string;
    image: string;
}

export interface DiplomasPage {
    data: Diploma[];
    metadata: { page: number; limit: number; total: number; totalPages: number };
}

async function api(path: string) {
    const jwt = await getToken({ req: { cookies: await cookies(), headers: {} } as never });
    // console.log("JWT Token:", jwt?.token); 
    return fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
        headers: { Authorization: `Bearer ${jwt?.token}` },
    });
    }

export async function getDiplomas(page: number): Promise<DiplomasPage> {
    const res = await api(`/diplomas?page=${page}&limit=12`);
    if (!res.ok) throw new Error("Failed to load diplomas");
    return (await res.json()).payload;
}

