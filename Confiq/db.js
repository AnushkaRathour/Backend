const Sequelize = require('sequelize');

const db = new Sequelize('mysql://root:nrranLLXZRCAqnvsHdBcLCePUMGJqQtw@tokaido.proxy.rlwy.net:14561/railway', {
  dialect: 'mysql',
  logging: false,
});

 

module.exports = db;