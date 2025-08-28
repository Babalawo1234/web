import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins";
import { resend } from "./resend";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "postgresql", ...etc
  }), 
  socialProviders: {
    github: {
      clientId: env.AUTH_GITHUB_CLIENT_ID,
      clientSecret: env.AUTH_GITHUB_SECRET,
    },
  },
  
  plugins: [
    emailOTP({
      sendVerificationOTP: async (data: { email: string; otp: string; type: "sign-in" | "email-verification" | "forget-password" }, request?: Request) => {
        const { data: emailData, error } = await resend.emails.send({
          from: "akeem-lms <onboarding@resend.dev>",
          to: [data.email],
          subject: "akeem-lms - Verify your email",
          html: `<p>Your verification code is: <strong>${data.otp}</strong></p>`,
        });

        if (error) {
          throw new Error(`Failed to send email: ${error.message}`);
        }
      }
    }),
  ],
});