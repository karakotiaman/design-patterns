import type { INotification } from "./NotificationInterface.js";
import { EmailNotification, SMSNotification, PushNotification } from "./NotificationTypes.js";

export class NotificationFactory {
    static createNotification(type: string, recipient: string): INotification {
        switch (type) {
            case 'email':
                return new EmailNotification(recipient);
            case 'sms':
                return new SMSNotification(recipient);
            case 'push':
                return new PushNotification(recipient);
            default:
                throw new Error('Unknown notification type');
        }
    }
}