import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // aquí no hace falta nada
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // SOLO admins
        return token?.role === "ADMIN";
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*"],
};

