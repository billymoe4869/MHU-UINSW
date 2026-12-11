import { auth } from "@/auth";

export default auth((req) => {
    const isOnDashboard = req.nextUrl.pathname.startsWith("/dashboard");
    const isAdmin = ["ADMIN", "SUPER_ADMIN"].includes(req.auth?.user?.role);

    if (isOnDashboard && !isAdmin) {
        return Response.redirect(new URL("/login", req.nextUrl));
    }
    return;
})


export const config = {
    matcher: ["/dashboard/:path*"]
}


