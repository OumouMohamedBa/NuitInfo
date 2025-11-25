import { NextAuthOptions } from 'next-auth';
import { auth as firebaseAuth } from './firebase';

export const authOptions: NextAuthOptions = {
  providers: [
    {
      id: 'firebase',
      name: 'Firebase',
      type: 'oauth',
      authorization: {
        url: 'https://accounts.google.com/o/oauth2/auth',
        params: {
          scope: 'openid email profile',
          response_type: 'code',
        },
      },
      token: 'https://oauth2.googleapis.com/token',
      userinfo: 'https://www.googleapis.com/oauth2/v2/userinfo',
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      profile: (profile) => ({
        id: profile.id,
        name: profile.name,
        email: profile.email,
        image: profile.picture,
      }),
    },
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },
  },
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/auth/signin',
  },
};
