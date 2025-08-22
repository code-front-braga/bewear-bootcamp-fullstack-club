import z from 'zod';

import { SignUpZodEnum } from '../enums/sign-up-zod-enum';

export const signUpFormSchema = z
	.object({
		name: z
			.string(SignUpZodEnum.INVALID_NAME)
			.trim()
			.min(1, SignUpZodEnum.REQUIRED_NAME),
		email: z.email(SignUpZodEnum.INVALID_EMAIL),
		password: z
			.string(SignUpZodEnum.INVALID_PASSWORD)
			.min(8, SignUpZodEnum.INVALID_PASSWORD_MIN),
		passwordConfirmation: z
			.string(SignUpZodEnum.INVALID_PASSWORD)
			.min(8, SignUpZodEnum.INVALID_PASSWORD_MIN),
	})
	.refine(
		data => {
			return data.password === data.passwordConfirmation;
		},
		{
			error: SignUpZodEnum.INVALID_PASSWORD_CONFIRMATION,
			path: ['passwordConfirmation'],
		},
	);

export type SignUpFormType = z.infer<typeof signUpFormSchema>;
