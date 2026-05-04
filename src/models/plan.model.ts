import {db} from '../config/db';
export const getActivePlanByUser=async(userId:number)=>{
    const [rows]=await db.query(
        `select p.* from plans p join subscriptions s on s.planId=p.id where s.userId=? and s.isActive=true`,
        [userId]
    );
    return rows[0];
}