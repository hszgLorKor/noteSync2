import axios from "axios";

export default async function loginHandler(req, res, usersDB, tokenPort) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    if (!req.body.password) {
        return res.status(400).send({ message: "password is missing" });
    }
    const password = req.body.password;
    if (req.body.email || !req.body.username) {
        return res.status(404).send({ message: "Currently no login via email possible, please use your username" });
    }
    if (!req.body.username) {
        return res.status(400).send({ message: "username is missing" });
    }
    const username = req.body.username;

    try {
        const loginResponse = await axios.post(`http://${usersDB}/login`, {
            username: username,
            password: password
        }, {
            stepName : "loginUser"
        });
        console.log("User named: >" + username + "< has been logged in.");

        const userInformationResponse = await axios.post(`http://${usersDB}/user`, {
            username: username
        }, {
            stepName : "infoUser"
        });
        const permissionLevel = parseInt(userInformationResponse.data.userInformation.permissionLevel);
        let role;
        console.log(userInformationResponse.data.userInformation);
        if (permissionLevel === 1) {
            role = 'viewer';
        }
        if (permissionLevel === 2) {
            role = 'student';
        }
        if (permissionLevel === 3) {
            role = 'admin';
        }
        if (!role) {
            return res.status(500).send({ message: "Error reading user permission from the database." });
        }

        const tokenResponse = await axios.post(`http://${tokenPort}`, {
            username: username,
            role: role
        },{
            stepName: "requestToken"
        });

        res.cookie('token', tokenResponse.data.token, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            maxAge: 3600000
        });

        return res.status(200).send({
            message: "Login successful.",
        });

    } catch (error) {
        // handle error messages
        if (error.response) {
            const errorMessage = error.response.data?.message || "An unexpected error occurred on the server.";
            const failedStep = error.config?.stepName;

            if (failedStep === 'loginUser') {
                console.error("Error while logging user in:", error.response.data);
                return res.status(error.response.status).send({ message: `Login failed: ${errorMessage}` });
            }
            if (failedStep === 'infoUser') {
                console.error("Error while requesting userinformation:", error.response.data);
                return res.status(error.response.status).send({ message: `Requesting user information from the database failed, please try again later.` });
            }
            if (failedStep === 'requestToken') {
                console.error("Error while requesting token:", error.response.data);
                return res.status(error.response.status).send({ message: `Creating token failed: ${errorMessage}` });
            }
        }

        // handle no response
        if (error.request) {
            console.error("No response received from Axios call:", error.request);
            return res.status(500).send({ message: "Network error or database service is unavailable. Please try again later." });
        }

        // handle unkown/undocumented errors
        console.log(error);
        return res.status(500).send({message: "Unkown error occurred please try again later."});
    }
}
