import { Router } from "express";
import * as postsService from './posts.service.js';
import { successResponse } from "../../common/index.js";

const router = Router();

router.post('/', async (req, res, next) => {
    try {
        const data = await postsService.createPost(req.body);

        return successResponse({
            res,
            message: 'Post created successfully',
            statusCode: 201,
            data
        });

    } catch (error) {
        next(error);
    }
});


router.delete('/:postId', async (req, res, next) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;

        const data = await postsService.deletePost(
            Number(postId),
            Number(userId)
        );

        return successResponse({
            res,
            message: 'Post deleted successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get('/details', async (req, res, next) => {
    try {
        const data = await postsService.getPostsDetails();

        return successResponse({
            res,
            message: 'Posts retrieved successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});




router.get('/comment-count', async (req, res, next) => {
    try {
        const data = await postsService.getPostsCommentCount();

        return successResponse({
            res,
            message: 'Posts comment count retrieved successfully',
            statusCode: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});


export default router;