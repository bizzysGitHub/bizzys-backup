import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
// import type { CookieOptions } from "@supabase/ssr";

export const createSupabaseServerClient = async () => {
    const cookieStore = await cookies();

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                // 🔹 NEW API — REQUIRED GOING FORWARD
                getAll() {
                    return cookieStore.getAll().map((cookie) => ({
                        name: cookie.name,
                        value: cookie.value,
                    }));
                },

                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => {
                        cookieStore.set({
                            name,
                            value,
                            path: options?.path,
                            domain: options?.domain,
                            maxAge: options?.maxAge,
                            expires: options?.expires,
                            secure: options?.secure,
                            httpOnly: options?.httpOnly,
                            sameSite:
                                options?.sameSite === true
                                    ? "lax"
                                    : options?.sameSite === false
                                        ? undefined
                                        : options?.sameSite,
                        });
                    });
                },
            },
        }
    );
};