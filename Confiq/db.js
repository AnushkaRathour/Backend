const Sequelize = require('sequelize');

const databaseUrl =
  process.env.DATABASE_URL || 'mysql://root:nrranLLXZRCAqnvsHdBcLCePUMGJqQtw@tokaido.proxy.rlwy.net:14561/railway';

const db = new Sequelize(databaseUrl, {
  dialect: 'mysql',
  logging: false,
  dialectOptions: {
    ssl: false,
    connectTimeout: 60000,
  },
});

 

module.exports = db;