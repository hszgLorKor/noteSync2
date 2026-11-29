import axios from "axios";

export default async function editHandler(req, res, TOKEN_URL, LECTURES_DB_URL, NOTIFICATIONS_URL, SUBSCRIPTIONS) {
    try {
        if (!req.body) {
            return res.status(400).send({ message: "Request body missing" });
        }

        if (!req.body.id) {
            return res.status(400).send({ message: "id is required" });
        }

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).send({ message: "Missing token" });
        }

        // ===== ADMIN CHECK =====
        await axios.post(
            `http://${TOKEN_URL}/permissionLevel`,
            {
                allowedRoles: ["admin"],
                token: token
            }
        );



        // ===== CALL DB EDIT =====
        const dbResponse = await axios.put(
            `http://${LECTURES_DB_URL}/edit`,
            req.body
        );
        const subsresponse = await axios.get(
            `http://${SUBSCRIPTIONS}/lectures/all`
        );
       
        


        // ===== NOTIFY SUBSCRIPTIONS =====
        await axios.post(
            `http://${NOTIFICATIONS_URL}`,
            {
                type: "lecture edited",
                subscribers: subsresponse.data
        }
        );
        return res.status(200).send(
            {
                lecture: dbResponse.data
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