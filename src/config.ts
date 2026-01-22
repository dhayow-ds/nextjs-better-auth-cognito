const config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT as string) || 5001,
    clientId: process.env.COGNITO_CLIENT_ID as string,
    clientSecret: process.env.COGNITO_CLIENT_SECRET as string,
    domain: process.env.COGNITO_DOMAIN as string,
    region: process.env.COGNITO_REGION as string,
    userPoolId: process.env.COGNITO_USERPOOL_ID as string,
}
export default config;