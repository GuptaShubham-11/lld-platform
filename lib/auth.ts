import { NextAuthOptions } from 'next-auth';
import GoogleProvider, { GoogleProfile } from 'next-auth/providers/google';
import { or, sql } from 'drizzle-orm';
import { env } from './env';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,

      async profile(profile) {
        if (!profile.email || !profile.email_verified) {
          throw new Error('Google account has no verified email');
        }

        const userId = await findOrCreateGoogleUser(profile);

        return {
          id: userId,
          email: profile.email,
          name: profile.name || profile.email.split('@')[0],
          image: profile.picture,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.image = user.image;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.name = token.name;
        session.user.image = token.image;
      }
      return session;
    },
  },

  pages: {
    signIn: '/auth',
    error: '/auth',
  },

  secret: env.NEXTAUTH_SECRET,
};

async function findOrCreateGoogleUser(profile: GoogleProfile): Promise<string> {
  const googleId = profile.sub;
  const email = profile.email;
  const name = profile.name || email.split('@')[0];

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(
      or(
        sql`${users.oAuth}->'google'->>'id' = ${googleId}`,
        sql`${users.oAuth}->'google'->>'email' = ${email}`
      )
    )
    .limit(1);

  if (existing) {
    return existing.id;
  }

  const [created] = await db
    .insert(users)
    .values({
      oAuth: {
        google: {
          id: googleId,
          email,
          name,
          image: profile.picture,
        },
      },
    })
    .returning({ id: users.id });

  if (!created) {
    throw new Error('Failed to create user record for Google account');
  }

  return created.id;
}
