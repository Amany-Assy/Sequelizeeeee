export const successResponse = ({
    res,
    message,
    status = 200,
    data
}) => {
    return res.status(status).json({
        success: true,
        message,
        data
    });
};