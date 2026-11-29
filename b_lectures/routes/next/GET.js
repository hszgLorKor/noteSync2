import axios from "axios";

export default async function nextHandler(req, res, TOKEN_URL, LECTURES_DB_URL) {
    try {
        const token = req.cookies.token;
        let count = parseInt(req.params.count) || 10;

        if (count < 1 || count > 100) {
            return res.status(400).send({
                message: "count must be between 1 and 100"
            });
        }
        await axios.post(
            `http://${TOKEN_URL}/permissionLevel`,
            {
                allowedRoles: ["student", "viewer", "admin"],
                token: token
            }
        );


        // ===== CALL DB =====
        const dbResponse = await axios.get(
            `http://${LECTURES_DB_URL}/next/${count}`
        );

        return res.status(200).send(dbResponse.data);

    } catch (error) {
        console.error(error.response?.data || error.message);

        if (error.response) {
            return res.status(error.response.status).send(error.response.data);
        }

        return res.status(500).send({ message: "Internal server error" });
    }
}