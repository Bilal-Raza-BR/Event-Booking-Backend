import { meetReq } from "../config/db.js";

const deleteAllRequests = async (req, res) => {
    try {
        const result = await meetReq.deleteMany({});

        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "No requests found to delete."
            });
        }

        res.status(200).json({
            success: true,
            message: `${result.deletedCount} requests deleted successfully.`,
        });

    } catch (error) {
        console.error("Delete all requests error:", error);
        res.status(500).json({ success: false, message: "Server error during bulk deletion." });
    }
};

export default deleteAllRequests;