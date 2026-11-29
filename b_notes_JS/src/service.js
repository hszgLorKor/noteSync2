import axios from 'axios';

const cleanUrl = (url) => url?.endsWith('/') ? url.slice(0, -1) : url;

const FILES_DB = cleanUrl(process.env.FILES_DB_URL);
const SUBS_SERVICE = cleanUrl(process.env.SUBS_SERVICE_URL);
const SUBSCRIPTIONS = cleanUrl(process.env.SUBS_DB_URL);

export const saveNoteMetadata = async (noteData) => {
    const res = await axios.post(`${FILES_DB}/`, noteData);
    return res.data;
};

export const getAllNotes = async () => {
    const res = await axios.get(`${FILES_DB}/all`);
    return res.data;
};

export const notifySubscriptions = async (noteData) => {
    try {
        const subsresponse = await axios.get(
            `http://${SUBSCRIPTIONS}/author/${noteData.authorID}`,
        );
        await axios.post(`${SUBS_SERVICE}`, {
            type: `file upload from authorID: ${noteData.authorID}`,
            subscribers: subsresponse.data
        });
    } catch (err) {
        console.log(err);
        console.log("Subscription notice skipped");
    }
};
