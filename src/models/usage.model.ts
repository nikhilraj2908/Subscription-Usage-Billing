import {db} from '../config/db';

export const createUsage = async (userId:number, action:string, usedUnits:number) => {
    const [result] = await db.query(
        `INSERT INTO usageRecords (userId, action, usedUnits) VALUES (?, ?, ?)`,
        [userId, action, usedUnits]
    );
    return result;
}
export  const getTotalUsageByUser = async (userId:number) => {
    const [rows] = await db.query(
        `select sum(usedUnits) as totalUsed from usageRecords where userId=? and MONTH(createdAt)=MONTH(CURRENT_DATE()) and YEAR(createdAt)=YEAR(CURRENT_DATE())`,
        [userId]
    
    );
    console.log("rows",rows);
    return Number(rows[0].totalUsed) || 0;
}