import { request, response } from 'express';
import { createUsage, getTotalUsageByUser } from '../models/usage.model';
import { getActivePlanByUser } from '../models/plan.model';

export const addUsage = async (req = request, res = response) => {
    try {
        const { userId, action, usedUnits } = req.body;
        if (!userId || !usedUnits) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        await createUsage(userId, action, usedUnits);
        res.status(201).json({ message: 'Usage record created successfully' });
    }
    catch (error: any) {
        res.status(500).json({
            message: "internal server error",
            error: error.message
        })

    }
}

export const getCurrentUsage = async (req = request, res = response) => {
    try {
        const userId = Number(req.params.id);
        const plan = await getActivePlanByUser(userId);
        const totalUsed = await getTotalUsageByUser(userId);
        if (!plan) {
            return res.status(404).json({ error: 'No active plan found for user' });
        }
        res.json({
            totalUsed,
            remainingUnits: plan.monthlyLimit - totalUsed,
            plan
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}


export const getBillingSummary = async (req = request, res = response) => {
    try {
        const userId = Number(req.params.id);
        const plan = await getActivePlanByUser(userId);
        const totalUsed = await getTotalUsageByUser(userId);
        if (!plan) {
            return res.status(404).json({ error: 'No active plan found for user' });
        }

        let extraUnits = 0;
        let extraCharges = 0;
        const total=Number(totalUsed);
        const quota=Number(plan.monthlyQuota);
        const rate=Number(plan.extraChargePerUnit);
        if (total > quota) {
            extraUnits = total - quota;
            extraCharges = extraUnits * rate;
        }
        console.log(total,quota,rate,extraUnits,extraCharges);
        console.log(plan);
        res.json({
            totalUsed,
            quota: plan.monthlyLimit,
            extraUnits,
            extraCharges: Number(extraCharges.toFixed(2)),
        });

    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}