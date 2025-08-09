export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  },
  externalApi: {
    baseUrl: process.env.EXTERNAL_API_URL || 'https://api.example.com',
    timeout: parseInt(process.env.API_TIMEOUT, 10) || 5000,
  },
});
