import express from 'express';
import {validateSubmitRequest} from '../middleware/validateSubmitRequest.js';
import {submitRequest} from '../controller/requestController.js';
import {approveRequest} from '../controller/approveRequest.js';
import {rejectRequest} from '../controller/rejectRequest.js';
import {adminLogin} from '../controller/adminLogin.js';
import deleteRequest from '../controller/deleteRequest.js'; // Changed to default import
import deleteAllRequests from '../controller/deleteAllRequests.js'; // Changed to default import
import {getAllAppointments} from '../controller/getAllAppointments.js';
import {getUserBookings} from '../controller/getUserBookings.js';

const router = express.Router();

// 🧾 User submits event request
router.post("/requstSubmit", validateSubmitRequest, submitRequest);

// 📋 Admin gets all requests
router.post('/admin-login', adminLogin);

// ✅ Admin approves request
router.put('/approve', approveRequest);

// ❌ Admin rejects request
router.put('/reject', rejectRequest);

// 🗑️ Admin deletes a single request
router.put('/delete-request', deleteRequest);

// 🗑️ Admin deletes all requests
router.delete('/delete-all-requests', deleteAllRequests);

// 📅 Get All Appointments
router.get("/appointments", getAllAppointments);

// 🔍 User checks their own status
router.get("/my-bookings/:email", getUserBookings);

export default router;