import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { signInFormSchema, SignInFormType } from '../schemas/sign-in-schema';

const SignInForm = () => {
	const form = useForm<SignInFormType>({
		resolver: zodResolver(signInFormSchema),
		defaultValues: { email: '', password: '' },
	});

	return <h1></h1>;
};

export default SignInForm;
