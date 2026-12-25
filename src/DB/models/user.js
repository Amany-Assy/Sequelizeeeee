import { DataTypes } from 'sequelize';
import sequelize from '../connection.db.js';


export const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        validate:{
            isEmail:true
        }
    },
    password: {
        type: DataTypes.STRING,
        validate:{
            checkPasswordLength(password){
                if(password.length < 6){
                   throw new Error ('Password must be at least 6 characters')
                }
            }
        }
    },
    role: {
        type: DataTypes.ENUM('user', 'admin')
    },
    createdAt:{
        type:DataTypes.DATE
    },
    updatedAt:{
        type:DataTypes.DATE
    }
},{
    modelName:'User',
     hooks: {
       beforeCreate:checkNameLength
    }
});

function checkNameLength(User){
    if(User.name.length <2){
        throw new Error('Name must be at least 2 characters')
    }
}

export default User;