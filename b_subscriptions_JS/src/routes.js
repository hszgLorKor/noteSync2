import express from 'express';
import { checkPermissions } from './middleware.js';
import * as subService from './service.js';

const router = express.Router();
const start = Date.now();

router.post('/lectures', async (req, res) => {
    const user = await checkPermissions(req, res, ['admin', 'student']);
    if (!user || res.headersSent) return;

    try {
        await subService.addSubscription(user.id, 'lecture', req.body.lectureId || 0);
        res.status(200).json({ message: "subscribed" });
    } catch (err) {
        console.error("Subscription Error:", err.message);
        res.status(err.response?.status || 400).json({
            message: "Subscription failed",
            details: err.response?.data || err.message
        });
    }
});

router.post('/author/name', async (req, res) => {
    const user = await checkPermissions(req, res, ['admin', 'student']);
    if (!user || res.headersSent) return;

    try {
        await subService.subscribeToAuthorByName(user.id, req.body.authorname);
        res.status(200).json({ message: "subscribed" });
    } catch (err) {
        console.error("Subscription Error:", err.message);
        res.status(err.response?.status || 400).json({
            message: "Subscription failed",
            details: err.response?.data || err.message
        });
    }
});

router.delete('/lectures', async (req, res) => {
    const user = await checkPermissions(req, res, ['admin', 'student']);
    if (!user || res.headersSent) return;

    try {
        await subService.removeSubscription(user.id, 'lecture', req.body.lectureId);
        res.status(200).json({ message: "unsubscribed to lectures" });
    } catch (err) {
        res.status(400).json({ message: "you weren't subscribed" });
    }
});

router.delete('/author/:name', async (req, res) => {
    const user = await checkPermissions(req, res, ['admin', 'student']);
    if (!user || res.headersSent) return;

    try {
        await subService.unsubscribeAuthorByName(user.id, req.params.name);
        res.status(200).json({ message: "unsubscribed to author" });
    } catch (err) {
        res.status(400).json({ message: "you weren't subscribed" });
    }
});


router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message:'subscriptions is healthy.', uptime: uptime});
    } catch (error) {
        console.error('subscriptions health check failed:', error);
        return res.status(500).send('subscriptions is unhealthy');
    }
});

export default router;
