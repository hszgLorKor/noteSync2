import jwt from 'jsonwebtoken';

export default function decodeToken(token, secret) {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        console.log(error);
        if (error.name === 'TokenExpiredError') {
            return {error: 'expired'}
        }
        return { error: 'invalid', detail: error.message };
    }
}