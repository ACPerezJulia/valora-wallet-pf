import "dotenv/config";

interface EnvConfig {
  port: number;
  databaseUrl: string;
  jwtSecret: string;
  awsRegion: string | undefined;
  awsAccessKeyId: string | undefined;
  awsSecretAccessKey: string | undefined;
  sesFromEmail: string | undefined;
  geminiApiKey: string | undefined;
  exchangeRateApiKey: string | undefined;
}

export const env: EnvConfig = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL ?? "",
  jwtSecret: process.env.JWT_SECRET ?? "",
  awsRegion: process.env.AWS_REGION,
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID,
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  sesFromEmail: process.env.SES_FROM_EMAIL,
  geminiApiKey: process.env.GEMINI_API_KEY,
  exchangeRateApiKey: process.env.EXCHANGE_RATE_API_KEY,
};
