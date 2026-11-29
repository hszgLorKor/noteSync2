import bcryptjs from 'bcryptjs';

export default async function hashString(string) {
    const saltRounds = 10;
    return await bcryptjs.hash(string, saltRounds);
}