import axios from "axios";

export default async function addHandler(req, res, TOKEN_URL, LECTURES_DB_URL, NOTIFICATIONS_URL, SUBSCRIPTIONS) {
    try {
        // ===== BODY CHECK =====
        if (!req.body) {
            return res.status(400).send({ message: "Request body is missing" });
        }
        if (!req.body.lectureName) {
            return res.status(400).send({ message: "lectureName is missing" });
        }
        if (!req.body.date) {
            return res.status(400).send({ message: "date is missing" });
        }

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).send({ message: "Missing token" });
        }

        // ===== TOKEN CHECK (ADMIN) =====
        await axios.post(
            `http://${TOKEN_URL}/permissionLevel`,
            {
                allowedRoles: ["admin"],
                token: token
            }
        
        );

        // ===== CALL DB SERVICE =====
        const dbResponse = await axios.post(
            `http://${LECTURES_DB_URL}/add`,
            req.body
        );
         const subsresponse = await axios.get(
            `http://${SUBSCRIPTIONS}/lectures/all`,
        );




        // ===== NOTIFY SUBSCRIPTIONS =====
        await axios.post(
            `http://${NOTIFICATIONS_URL}`,
            {
                type: "lecture added",
                subscribers: subsresponse.data
        }
        );

        return res.status(200).send(
            {
                data: dbResponse.data.message
            }
        );

    } catch (error) {
        console.error(error.response?.data || error.message);

        if (error.response) {
            return res.status(error.response.status).send(error.response.data);
        }

        return res.status(500).send({ message: "Internal server error" });
    }
}