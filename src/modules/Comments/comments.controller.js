import { Router } from 'express';
import * as commentsService from './comments.service.js';
import { successResponse } from '../../common/index.js';

const router = Router();

router.post('/', async (req, res, next) => {
    try {
        const data = await commentsService.createBulkComments(req.body);

        return successResponse({
            res,
            message: 'Comments created successfully',
            statusCode: 201,
            data
        });

    } catch (error) {
        next(error);
    }
});



router.patch('/:commentId', async (req, res, next) => {
    try {
        const { commentId } = req.params;
        const { userId, content } = req.body;

        const data = await commentsService.updateComment(
            Number(commentId),
            Number(userId),
            content
        );

        return successResponse({
            res,
            message: 'Comment updated successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});


router.post('/find-or-create', async (req, res, next) => {
    try {
        const data = await commentsService.findOrCreateComment(req.body);

        return successResponse({
            res,
            message: data.created
                ? 'Comment created successfully'
                : 'Comment already exists',
            statusCode: data.created ? 201 : 200,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get('/search', async (req, res, next) => {
    try {
        const { word } = req.query;

        if (!word) {
            throw new Error('Word is required');
        }

        const data = await commentsService.searchComments(word);

        return successResponse({
            res,
            message: 'Comments retrieved successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get('/newest/:postId', async (req, res, next) => {
    try {
        const { postId } = req.params;

        const data = await commentsService.getNewestComments(
            Number(postId)
        );

        return successResponse({
            res,
            message: 'Newest comments retrieved successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});



router.get('/details/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        const data = await commentsService.getCommentDetails(
            Number(id)
        );

        if (!data) {
            throw new Error('Comment not found');
        }

        return successResponse({
            res,
            message: 'Comment details retrieved successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});


export default router;