

import { Model, DataTypes } from 'sequelize';
import sequelize from '../connection.db.js';
import User from './user.js';

class Posts extends Model {}

Posts.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING
    },
    content: {
        type: DataTypes.TEXT
    },
    userId: {
        type: DataTypes.INTEGER,
        references: {
            model: User,
            key: 'id'
        }
    },
    createdAt:{
        type:DataTypes.DATE
    },
    updatedAt:{
        type:DataTypes.DATE
    }
}, {
    sequelize,
    modelName: 'Posts',
    paranoid: true
});
export default Posts;