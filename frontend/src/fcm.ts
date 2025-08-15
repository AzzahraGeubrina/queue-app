import {getToken, messaging} from "./firebase";

const vapidKey = "BD_yzxjkQmtJbzdzCUvdxUCvWiJ09cWvjunNPYinsTGdAz1JxoOTbyom_W5GRVH-sMZFquCltP39PhspUjmhKos"; // dari Firebase Console

export async function requestFcmToken(): Promise<string | null> {
    try {
        return await getToken(messaging, {vapidKey});
    } catch (err) {
        console.error("Error getting FCM token", err);
        return null;
    }
}