import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async signIn({ user, account, profile }) {
      const adminEmail = process.env.ADMIN_EMAIL;

      if (account?.provider !== "google") {
        return false;
      }

      if (profile?.email_verified !== true) {
        return false;
      }

      if (!adminEmail || !user.email) {
        return false;
      }

      return (
        user.email.toLowerCase() ===
        adminEmail.trim().toLowerCase()
      );
    },
  },

  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },
});