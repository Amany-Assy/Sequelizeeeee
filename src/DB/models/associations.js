import User from './user.js';
import Posts from './posts.js';
import Comment from './comments.js';

// Associations/////////////////////////////////////////////////////////////////////
User.hasMany(Posts, {
    foreignKey: 'userId'
});

Posts.belongsTo(User, {
    foreignKey: 'userId'
});

Posts.hasMany(Comment,{
    foreignKey:'postId'
})

Comment.belongsTo(Posts,{
    foreignKey:'postId'
})

User.hasMany(Comment,{
    foreignKey:'userId'
})
Comment.belongsTo(User,{
    foreignKey:'userId'
})

export {User , Posts , Comment}