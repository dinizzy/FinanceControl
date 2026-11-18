import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/user";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials.email;
        const password = credentials.password;

        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }

        // busca o hash explicitamente, pois o campo fica oculto por padrão no model.
        await connectToDatabase();
        const user = await User.findOne({ email: email.trim().toLowerCase() })
          .select("+password")
          .exec();

        if (!user || !(await bcrypt.compare(password, user.password))) {
          return null;
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      // grava o id no token para identificar o usuário nas próximas requisições.
      if (user) token.id = user.id;
      return token;
    },
    session({ session, token }) {
      // disponibiliza o id do token na sessão usada pelo servidor.
      if (session.user && token.id) session.user.id = token.id;
      return session;
    },
  },
});
