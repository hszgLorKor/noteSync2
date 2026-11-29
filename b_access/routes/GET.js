
import axios from "axios";

export default async function accessHandler(req, res, tokenPort) {
    if (!req.params) {
        return res.status(404).send('Not Found');
    }
    const { page } = req.params;
    if (!page) {
        return res.status(401).send({message: 'Accessing page is required'});
    }
    const token = req.cookies?.token;
    if (!token) {
        return res.status(400).send({ message: "Token is missing" });
    }
    let allowedRoles;
    if (page === "dashboard") {
        allowedRoles = ["admin", "student", "viewer"];
        return await permissionCheck(req, res, tokenPort, token, allowedRoles)
    }
    if (page === "admin") {
        allowedRoles = ["admin"];
        return await permissionCheck(req, res, tokenPort, token, allowedRoles)
    }
    if (page === "profile") {
        allowedRoles = ["admin", "student", "viewer"];
        return await permissionCheck(req, res, tokenPort, token, allowedRoles)
    }
    return res.status(404).send({message: 'Not Found'});
}

async function permissionCheck(req, res, tokenPort, token, allowedRoles) {

    try {
        const response = await axios.post(`${tokenPort}/permissionLevel`, {
            token: token,
            allowedRoles: allowedRoles
        });

        return res.status(200).send({message: "access allowed"});
    } catch (error) {
        if (error.response) {
            return res.status(403).send({
                message: error.response.data?.message || "An unexpected error occurred on the server."
            });
        }
        if (error.request) {
            console.error("No response received from Axios call:", error.request);
            return res.status(500).send({
                message: "Network error or database service is unavailable. Please try again later."
            });
        }
        return res.status(500).send({message : "unkown error occurred on the server."});
    }
}