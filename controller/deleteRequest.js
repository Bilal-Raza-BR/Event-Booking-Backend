import { meetReq } from "../config/db.js";

const deleteRequest = async (req, res) => {
    const { id } = req.body;

    try {
        const deletedRequest = await meetReq.findByIdAndDelete(id);

        if (!deletedRequest) {
            return res.status(404).json({
                success: false,
                message: "Request not found!"
            });
        }

        res.status(200).json({
            success: true,
            message: "Request deleted successfully",
            data: deletedRequest
        });

    } catch (error) {
        console.error("Deletion error:", error);
        res.status(500).json({
            success: false,
            message: "Server error during deletion"
        });
    }
};

export default deleteRequest;