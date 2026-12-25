import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('task5', 'root', '', {
    host: '127.0.0.1',
    dialect: 'mysql',
    port: 3306
});

export default sequelize;