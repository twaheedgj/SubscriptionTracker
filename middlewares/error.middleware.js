const errMiddleware = (err, req, res, next) => {
   try {
        let error={...err}
        error.message=err.message;
        console.error(err);
        if(err.name=== "CastError"){
            error.statusCode=400;
            error.message=`Resource not found. Invalid: ${err.path}`;
        }
        if(err.code===11000){
            error.statusCode=409;
            error.message=`Duplicate field value entered: ${JSON.stringify(err.keyValue)}`;
        }
        if(err.name === "ValidationError"){
            error.statusCode=400;
            error.message=Object.values(err.errors).map(val => val.message).join("\n ");
        }
        if (err.name === "JsonWebTokenError") {
            error.statusCode = 401;
            error.message = "Invalid token, please log in again";
        }
        if (err.name === "TokenExpiredError") {
            error.statusCode = 401;
            error.message = "Token expired, please log in again";
        }
        res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Server Error"
        });
   } catch(error){
    next(error);
   }
};

export default errMiddleware;