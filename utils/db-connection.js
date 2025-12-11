const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('testdb2', 'root', 'Google@123', {
    host: 'localhost',
    dialect: 'mysql'
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.log(error);
    }   
})();
module.exports = sequelize;
