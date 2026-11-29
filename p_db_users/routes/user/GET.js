
export default async function userHandler(req, res, client, collection, db) {
    if (!req.params) {
        return res.status(404).send('Not Found');
    }
    const { email } = req.params;
    if (!email) {
        return res.status(401).send({message: 'Email is required'});
    }
    try {
        const user = await db.collection(collection).findOne({email: { $regex: email, $options: "i" }});
        if (user) {
            const username = user.username;
            return res.status(200).send({username: username});
        } else {
            return res.status(404).send({message: "user not found in the database"}); // or handle accordingly if user not found
        }
    }
    catch (err) {
        console.log(err);
        return res.status(500).send({message: "error retrieving data from database"});
    }
}