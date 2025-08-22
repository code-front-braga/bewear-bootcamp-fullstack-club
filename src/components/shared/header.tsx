'use client';

import Image from 'next/image';
import Link from 'next/link';

import { PathEnums } from '@/app/authentication/enums/path-enums';
import { authClient } from '@/lib/auth-client';

import { Cart } from './cart';
import HeaderSheet from './header-sheet';

export const Header = () => {
	const { data: session } = authClient.useSession();
	const name = session?.user.name || '';
	const email = session?.user.email || '';
	const image = session?.user.image || '';

	return (
		<header className="flex items-center justify-between p-5">
			<Link href={PathEnums.APP_HOME}>
				<Image src="/logo.svg" alt="BEWEAR" width={100} height={26.14} />
			</Link>

			<div className="flex items-center gap-3">
				<HeaderSheet
					session={session ? { user: { name, email, image } } : null}
				/>
				<Cart />
			</div>
		</header>
	);
};
