import './globals.css';

import { Toaster } from '@/components/ui/sonner';
import ReactQueryProvider from '@/providers/react-query';

import { inter } from './fonts';

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${inter.className} antialiased`}>
				<ReactQueryProvider>{children}</ReactQueryProvider>
				<Toaster position="top-center" />
			</body>
		</html>
	);
}
