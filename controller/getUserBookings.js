import { meetReq } from "../config/db.js";

export const getUserBookings = async (req, res) => {
    const { email } = req.params;
    try {
        const bookings = await meetReq.find({ email: email }).sort({ date: -1 });
        res.status(200).json({
            success: true,
            data: bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching bookings"
        });
    }
};