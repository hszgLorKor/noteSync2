import bcryptjs from "bcryptjs";

export default async function compareHashedString(password, hash) {
    return await bcryptjs.compare(password, hash);
}