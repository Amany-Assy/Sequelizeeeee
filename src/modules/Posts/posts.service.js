import { User, Posts, Comment } from '../../DB/models/index.js';

import { fn, col } from 'sequelize';
//import Comment from '../../DB/models/comments.js';


export const createPost = async (postData) => {
    const newPost = new Posts(postData);

    return await newPost.save();
};

export const deletePost = async (postId, userId) => {
    const post = await Posts.findOne({
        where: {
            id: postId,
            userId: userId
        }
    });

    if (!post) {
        throw new Error('Post not found or you are not the owner');
    }

    await post.destroy();

    return post;
};


export const getPostsDetails = async () => {
    return await Posts.findAll({
        attributes: ['id', 'title'],
        include: [
            {
                model: User,
                attributes: ['id', 'name']
            },
            {
                model: Comment,
                attributes: ['id', 'content']
            }
        ]
    });
};

export const getPostsCommentCount = async () => {
    return await Posts.findAll({
        attributes: [
            'id',
            'title',
            [fn('COUNT', col('Comments.id')), 'commentCount']
        ],
        include: [
            {
                model: Comment,
                attributes: [],
                required: false
            }
        ],
        group: ['Posts.id', 'Posts.title']
    });
};