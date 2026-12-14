const env = process.env;
module.exports = {
  HOST: env.DB_HOST || "127.0.0.1",
  USER: env.DB_USER || env.POSTGRES_USER,
  PASSWORD: env.DB_PASSWORD || env.POSTGRES_PASSWORD,
  DB: env.DB_NAME || env.POSTGRES_DB,
  port: Number(env.DB_PORT || 5432),
  dialect: "postgres",
  pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
};
