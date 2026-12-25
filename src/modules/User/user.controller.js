import { Router } from "express";
import * as userService from './user.service.js';
import { successResponse } from "../../common/index.js";

const router = Router();

router.post('/signUp', async (req, res, next) => {
    try {
        const data = await userService.signUp(req.body);

        return successResponse({
            res,
            message: 'success',
            statusCode: 201,
            data
        });
    } catch (error) {
        next(error);
    }
});



router.put('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        const data = await userService.createOrUpdate(Number(id), req.body);

        return successResponse({
            res,
            message: 'User created or updated successfully',
            status: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});

router.get('/by-email', async (req, res, next) => {
    try {
        const { email } = req.query;
        if (!email) {
            throw new Error('Email is required');
        }
        const data = await userService.findUserByEmail(email);

        return successResponse({
            res,
            message: 'User found successfully',
            status: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});



router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = await userService.getUserById(Number(id));

        return successResponse({
            res,
            message: 'User retrieved successfully',
            status: 200,
            data
        });

    } catch (error) {
        next(error);
    }
});



export default router;