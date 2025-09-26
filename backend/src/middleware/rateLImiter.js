import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        // Here we just kept it simple
        // in a real world example you have to use userId or Ip-address as the ratelimiter´s key
        const { success } = await ratelimit.limit("my-rate-limit")
        if (!success) {
            return res.status(429).json({
                message: "Too many requests, please try again later."
            })
        }

        next();
    
    } catch (error) {
            console.log("Ratelimit error", error);
            next(error)
    }
}

export default rateLimiter;