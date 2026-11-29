import axios from 'axios';

const cleanUrl = (url) => url?.endsWith('/') ? url.slice(0, -1) : url;

const SUBS_DB = cleanUrl(process.env.SUBS_DB_URL || 'http://db_subscriptions:11200');
const USERS_DB = cleanUrl(process.env.USERS_DB_URL || 'http://db_users:11300');

export const addSubscription = async (userId, type, targetId) => {
    // Keys matched to p_db_subscriptions: 'userid' and 'authorid' (lowercase)
    const payload = { userID: parseInt(userId) };
    const path = type === 'lecture' ? `${SUBS_DB}/lectures` : `${SUBS_DB}/author`;

    if (type === 'lecture') {
        // Note: The README only shows 'userid' for /lectures POST.
        // We include targetId just in case your manager uses it.
        payload.lectureid = parseInt(targetId);
    }

    if (type === 'author') {
        payload.authorID = parseInt(targetId);
    }

    const res = await axios.post(path, payload);
    return res.data;
};

export const subscribeToAuthorByName = async (userId, authorName) => {


    return await addSubscription(userId, 'author', authorName);
};

export const removeSubscription = async (userId, type, targetId) => {
    if (type === 'lecture') {
        // Matches DELETE /lectures/:id
        const res = await axios.delete(`${SUBS_DB}/lectures/${userId}`, );
        return res.data;
    }

    if (type === 'author') {
        // Matches PUT /author
        const res = await axios.delete(`${SUBS_DB}/author/${userId}/${targetId}`, );
        return res.data;
    }
};

export const unsubscribeAuthorByName = async (userId, authorName) => {
    const authorLookup = await axios.post(`${USERS_DB}/user`, { username: authorName });
    const info = authorLookup.data.userInformation || authorLookup.data;
    return await removeSubscription(userId, 'author', info.id);
};

export const findSubscribers = async (authorId, lectureId) => {
    try {
        const res = await axios.get(`${SUBS_DB}/lectures/all`); // Checking lecture subs
        const lectureSubs = res.data;

        const resAuthor = await axios.get(`${SUBS_DB}/authors/all`); // Checking author subs
        const authorSubs = resAuthor.data;

        const all = [...lectureSubs, ...authorSubs];

        return all.filter(sub =>
        (sub.authorid === parseInt(authorId)) ||
        (sub.lectureid === parseInt(lectureId))
        );
    } catch (err) {
        return [];
    }
};
