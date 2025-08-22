'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { authClient } from '@/lib/auth-client';

import { PathEnums } from '../../../enums/path-enums';
import { signUpFormSchema, SignUpFormType } from '../schemas/sign-up-schema';

const SignUpForm = () => {
	const form = useForm<SignUpFormType>({
		resolver: zodResolver(signUpFormSchema),
		defaultValues: {
			name: '',
			email: '',
			password: '',
			passwordConfirmation: '',
		},
	});

	const router = useRouter();

	const handleSignUpSubmit = async (data: SignUpFormType) => {
		await authClient.signUp.email({
			name: data.name,
			email: data.email,
			password: data.password,

			fetchOptions: {
				onSuccess: () => {
					router.push(PathEnums.APP_HOME);
				},
				onError: error => {
					if (error.error.code === 'USER_ALREADY_EXISTS') {
						toast.error('E-mail já cadastrado.');
						return form.setError('email', {
							message: 'E-mail já cadastrado.',
						});
					}
					toast.error(error.error.message);
				},
			},
		});
	};

	return (
		<>
			<Card className="w-full">
				<CardHeader>
					<CardTitle>Criar conta</CardTitle>
					<CardDescription>Crie uma conta para continuar.</CardDescription>
				</CardHeader>

				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(handleSignUpSubmit)}
						className="space-y-8"
					>
						<CardContent className="grid w-full gap-6">
							<FormField
								control={form.control}
								name="name"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Nome</FormLabel>
										<FormControl>
											<Input placeholder="Digite seu nome" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="email"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Email</FormLabel>
										<FormControl>
											<Input placeholder="Digite seu email" {...field} />
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="password"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Senha</FormLabel>
										<FormControl>
											<Input
												placeholder="Digite sua senha"
												type="password"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="passwordConfirmation"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Confirmar senha</FormLabel>
										<FormControl>
											<Input
												placeholder="Digite a sua senha novamente"
												type="password"
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</CardContent>
						<CardFooter>
							<Button type="submit">Criar conta</Button>
						</CardFooter>
					</form>
				</Form>
			</Card>
		</>
	);
};

export default SignUpForm;
