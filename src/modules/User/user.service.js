import { where } from 'sequelize';
import User from '../../DB/models/user.js';


export const signUp = async (body)=>{
    const {name , email, password} = body;
    const userExist = await User.findOne({ where :{email}});

    if(userExist){
        throw new Error ('User already exists');
    }

    const user = await User.build({name , email, password})
    await user.save();
    return user;
}

export const createOrUpdate = async (id ,body)=>{
    const { name, email, password, role} = body;
    const user = await User.upsert(
        {id,name,email,password,role},
        {
            validate: false
        }
    );

    return user;
}


export const findUserByEmail = async (email) => {

    const user = await User.findOne({ where: { email } });

    if (!user) {
        throw new Error('User not found');
    }

    return user;
};

export const getUserById = async (id) => {

    const user = await User.findByPk(id, { attributes: {
            exclude: ['role']
        }
    });

    if (!user) {
        throw new Error('User not found');
    }

    return user;
};