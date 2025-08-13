import type { INotification } from "./NotificationInterface.js";

export class EmailNotification implements INotification {
    constructor (private email: string) {}
    send() {
        console.log(`Sending email to ${this.email}`);
    }
}

export class SMSNotification implements INotification {
    constructor (private phoneNumber: string) {}
    send() {
        console.log(`Sending SMS to ${this.phoneNumber}`);
    }
}

export class PushNotification implements INotification {
    constructor (private deviceToken: string) {}
    send() {
        console.log(`Sending push notification to device with token ${this.deviceToken}`);
    }
}