import Comment from '../../DB/models/comments.js';
import { Op } from 'sequelize';
import { User, Posts } from '../../DB/models/index.js';

export const createBulkComments = async (commentsData) => {
    return await Comment.bulkCreate(commentsData);
};


export const updateComment = async (commentId, userId, content) => {
    const comment = await Comment.findOne({
        where: {
            id: commentId,
            userId: userId
        }
    });

    if (!comment) {
        throw new Error('Comment not found or you are not the owner');
    }

    comment.content = content;

    return await comment.save();
};

export const findOrCreateComment = async (commentData) => {
    const [comment, created] = await Comment.findOrCreate({
        where: {
            postId: commentData.postId,
            userId: commentData.userId,
            content: commentData.content
        },
        defaults: commentData
    });

    return {
        comment,
        created
    };
};


export const searchComments = async (word) => {
    const comments = await Comment.findAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    });

    const count = await Comment.count({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    });

    return {
        comments,
        count
    };
};

export const getNewestComments = async (postId) => {
    return await Comment.findAll({
        where: {
            postId: postId
        },
        order: [
            ['createdAt', 'DESC']
        ],
        limit: 3
    });
};

export const getCommentDetails = async (id) => {
    return await Comment.findByPk(id, {
        include: [
            {
                model: User
            },
            {
                model: Posts
            }
        ]
    });
};