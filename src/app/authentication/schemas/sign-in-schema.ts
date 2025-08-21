import z from 'zod';

import { SignInZodEnum } from '../enums/sign-in-zod-enum';

export const signInFormSchema = z.object({
	email: z.email(SignInZodEnum.INVALID_EMAIL),
	password: z
		.string(SignInZodEnum.INVALID_PASSWORD)
		.min(8, SignInZodEnum.INVALID_PASSWORD_MIN),
});

export type SignInFormType = z.infer<typeof signInFormSchema>;
