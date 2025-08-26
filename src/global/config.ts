export interface ConfigInterface {
  server: {
    port: number;
  };
  database: {
    connectionString: string;
    masterDBName: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };

  email: {
    host: string;
    port: number;
    secure: boolean;
    username: string;
    password: string;
    from: string;
    adminEmail: string;
  };
}

const config = (): ConfigInterface => {
  return {
    server: {
      port: parseInt(process.env.PORT || '3000', 10),
    },
    database: {
      connectionString:
        process.env.DATABASE_URI || 'mongodb://localhost:27017/test',
      masterDBName: process.env.MASTER_DB_NAME || 'test',
    },
    jwt: {
      secret: process.env.JWT_SECRET || 'secret',
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    },
    email: {
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      username: process.env.SMTP_USER || '',
      password: process.env.SMTP_PASS || '',
      from: process.env.SMTP_FROM_EMAIL || '',
      adminEmail: process.env.SMTP_ADMIN_EMAIL || 'admin@hoa.com',
    },
  };
};

export default config;
