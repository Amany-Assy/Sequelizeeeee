import { error } from "node:console"

export const middlewareaerrorHandler=(err,req,res,next)=>{
    const status= err.cause?.status;
    res.status(status || 500).json({
        message:err.message || 'error',
        success:false,
        error:err,
        stack:err.stack

    })
}