type SendEmailParams = {
    to: string;
    subject: string;
    html: string;
};
export declare function sendEmail({ to, subject, html }: SendEmailParams): Promise<void>;
export {};
//# sourceMappingURL=mailer.d.ts.map