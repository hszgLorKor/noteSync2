export default async function logoutHandler(req, res) {
    res.clearCookie('token',  { // how does one invalidate a stateless token?? blacklist??
        httpOnly: true, // Prevent access by JavaScript
        secure: false,   // Ensures the cookie is only sent over HTTPS //TODO FIX IN LIVE VERSION
        sameSite: 'lax', // Protects against CSRF (set to 'Lax' or 'Strict' as needed) //TODO FIX IN LIVE VERSION
        maxAge: 3600000    // Optional: Set cookie expiration (in milliseconds)
    });
    return res.status(200).send({message: "Logout successful"});
}