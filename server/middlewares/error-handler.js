const STATUS_MESSAGES = {
    400: 'BAD_REQUEST',
    404: 'NOT_FOUND',
    500: 'INTERNAL_SERVER_ERROR'
}

export const errorHandler = (err, req, res, next) => {
    console.error(err.stack)

    const statusCode = err.statusCode || 500
    const message = STATUS_MESSAGES[statusCode] || 'BAD_REQUEST'
    const errorMessage = err.errorMessage || null

    res.status(statusCode).json({
        code: statusCode,
        success: false,
        message,
        errorMessage
    })
}
