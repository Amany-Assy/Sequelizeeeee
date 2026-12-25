

import { Model, DataTypes } from 'sequelize';
import sequelize from '../connection.db.js';

import Posts from './posts.js';
import User from './user.js';


class Comment extends Model{};
Comment.init({
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    content:{
        type:DataTypes.TEXT
    },
    postId:{
        type:DataTypes.INTEGER,
        references:{
            model:Posts,
            key:'id'
        }
    },
    userId:{
        type:DataTypes.INTEGER,
        references:{
            model:User,
            key:'id'
        }
    },
    createdAt:{
        type:DataTypes.DATE
    },
    updatedAt:{
        type:DataTypes.DATE
    }
},{
    sequelize,
    modelName:'Comment'
})

export default Comment;