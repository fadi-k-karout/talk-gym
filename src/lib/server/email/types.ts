export type SendParams = {
	to: string;
	subject: string;
	html: string;
};

export type SendResult = { id: string } | null;

export interface EmailProvider {
	send(params: SendParams & { idempotencyKey?: string }): Promise<SendResult>;
}
