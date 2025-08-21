import z from "zod";

export const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  SFTP_HOST: z.string().min(1),
  SFTP_PORT: z.string().min(1),
  SFTP_USER: z.string().min(1),
  SFTP_KEY_PATH: z.string().min(1),
});

type EnvSchema = z.infer<typeof envSchema>;

const { DATABASE_URL, SFTP_HOST, SFTP_PORT, SFTP_USER, SFTP_KEY_PATH } =
  process.env;

const { data, error } = envSchema.safeParse({
  DATABASE_URL,
  SFTP_HOST,
  SFTP_PORT,
  SFTP_USER,
  SFTP_KEY_PATH,
});

if (error) {
  throw new Error(
    `Server environment variables validation failed: ${error.message}`
  );
}

export const envsServer: EnvSchema = data;
