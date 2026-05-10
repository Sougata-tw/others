// routes.js
import express from 'express';

import apiKeyRoutes from './modules/apiKey/apikey.routes.js';
import authRoutes from './modules/auth/auth.routes.js';
import usageRoutes from './modules/usage/usage.routes.js';
import billingRoutes from './modules/billing/billing.routes.js';
import webhookRoutes from './modules/webhook/webhook.routes.js';
const router = express.Router();

router.use('/auth', authRoutes);

router.use('/apikeys', apiKeyRoutes);

router.use('/usage', usageRoutes);

router.use("/billing", billingRoutes);

router.use("/webhook", webhookRoutes);



export default router;
