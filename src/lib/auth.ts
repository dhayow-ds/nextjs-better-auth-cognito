import { betterAuth } from "better-auth"
import { prismaAdapter} from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma";
import config from "@/config";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    user: {
        additionalFields: {
            sub: {
                type: "string",
                required: true,
            },
            username: {
                type: "string",
                required: false,
            },
            role: {
                type: "string",
            },
            permission: {
                type: "string",
            },
            identities: {
                type: "string"
            }
        }
    },
    socialProviders: {
        cognito: {
            clientId: config.clientId,
            clientSecret: config.clientSecret,
            domain: config.domain,
            region: config.region,
            userPoolId: config.userPoolId,
            scopes: ["openid", "email", "profile", "aws.cognito.signin.user.admin"],
            getUserInfo: async (token) => {
                const userInfoResponse = await fetch(`${config.domain}/oauth2/userinfo`,
                {
                    headers: {
                        Authorization: `Bearer ${token.accessToken}`,
                    }

                })
                if (!userInfoResponse.ok) {
                    throw new Error(`Failed to fetch user info: ${userInfoResponse.status}`)
                }

                const userInfo = await userInfoResponse.json()
                return {
                    user: {
                        id: userInfo.sub,
                        sub: userInfo.sub,
                        username: userInfo.username || "",
                        name: userInfo.name,
                        email: userInfo.email,
                        emailVerified: userInfo.emailVerified === "true" ||false,
                        role: userInfo.role || "",
                        permission: userInfo.permission || "",
                        identities: userInfo.identities || ""
                    },
                    data: userInfo,
                }
            }
        },
    },
});

