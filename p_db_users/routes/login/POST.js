
import compareHashedString from "../../utils/compareHashedString.js";

export default async function loginHandler(req, res, client, collection, db) {
    if (!req.body) {
        return res.status(400).send({ message: "Request body is missing" });
    }
    let { username, password } = req.body;
    if (!username) {
        return res.status(400).send({ message: "username is missing" });
    }
    username= username.toLowerCase()
    if (!password) {
        return res.status(400).send({ message: "password is missing" });
    }
    let hashedPassword;
    try {
        const user = await db.collection(collection).findOne({username: username });
        if (user) {
            hashedPassword = user.password;
        } else {
            return res.status(404).send({message: "user not found in the database"});
        }
        if (password && hashedPassword && await compareHashedString(password, hashedPassword)) {
            return res.status(200).json({message: "login success"});
        }
        else {
            return res.status(403).send({message: "Wrong password"});
        }
    }
    catch (err) {
        console.log(err)
        return res.status(500).send({message: "error while retrieving data from database"});
    }
}