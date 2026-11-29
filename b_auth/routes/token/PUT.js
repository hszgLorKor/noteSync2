import axios from 'axios';

export default async function tokenUpdateHandler(req, res, usersDB, tokenPort) {
    const token = req.cookies?.token; if (!token || token === 'null') return res.status(401).send({ message: 'No token' });
    try {
        const tokenResponse = await axios.put(`http://${tokenPort}`, { token: req.cookies.token });
        res.cookie('token', tokenResponse.data.token, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            maxAge: 3600000
        });
        return res.status(200).send({ message: "Token update successful" });
    } catch (error) {
        // axios error may include response with status and data
        const status = error.response?.status || 502;
        const data = error.response?.data || { message: 'Token service unavailable' };
        console.error('token service error:', error.message);
        return res.status(status).send(data);
    }
}
