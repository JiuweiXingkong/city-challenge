import dotenv from 'dotenv';

dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '8080', 10),
  jwtSecret: process.env.JWT_SECRET || 'dev_secret_change_me',
  mongoUri:
    process.env.MONGODB_URI ||
    'mongodb://root:vf76lwlg@test-db-mongodb.ns-sskcjfxo.svc:27017/city_challenge?authSource=admin',
  adminUsersCsv: process.env.ADMIN_USERS || ''
};
