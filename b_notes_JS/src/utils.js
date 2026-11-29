// Cookie helper
export const setTokenCookie = (res, token) => {
    res.cookie('token', token, {
        httpOnly: true,
        secure: false,   // TODO: Fix in production
        sameSite: 'lax', // TODO: Fix in production
        maxAge: 3600000  // 1 hour
    });
};