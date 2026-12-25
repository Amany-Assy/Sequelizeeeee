

import express from 'express';
import { userController, postsController, commentsController } from './modules/index.js';
import { middlewareaerrorHandler } from './middleware/error.middleware.js';
import './DB/models/index.js';






export const app= express();

app.use(express.json());

app.use('/users', userController);

app.use('/posts', postsController);
app.use('/comments', commentsController);

app.use(middlewareaerrorHandler);





export default app;

