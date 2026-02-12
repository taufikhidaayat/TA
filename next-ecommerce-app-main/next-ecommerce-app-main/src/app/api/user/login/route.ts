import { NextRequest, NextResponse } from "next/server";
import { AxiosError } from "axios";
import { api } from "@/lib/axios";
import { serialize } from "cookie";
import { locales, defaultLocale } from "@/lib/i18n";

export async function POST(req: NextRequest) {
    const body = await req.json();
    try {
        const response = await api.post(
            `/user/login`,
            body
        );
        const token = response.data.token;
        const userLanguage = response.data.language;

        const validLanguage = locales.includes(userLanguage) ? userLanguage : defaultLocale;

        const res = NextResponse.json(
            { status: "success", data: response.data },
            { status: 200 }
        );

        res.headers.append('Set-Cookie',
            serialize('token', token, {
                httpOnly: true,
                path: '/',
                maxAge: 60 * 60 * 24,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax'
            })
        );

        res.headers.append('Set-Cookie',
            serialize('language', validLanguage, {
                path: '/',
                maxAge: 60 * 60 * 24,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax'
            })
        );

        return res;
    } catch (err: unknown) {
        if (err instanceof AxiosError) {
            return NextResponse.json(
                {
                    status: "error",
                    message: err.response?.data?.message || "Login failed"
                },
                { status: err.response?.status || 500 }
            );
        }
        return NextResponse.json(
            { status: "error", message: "Unexpected error" },
            { status: 500 }
        );
    }
}