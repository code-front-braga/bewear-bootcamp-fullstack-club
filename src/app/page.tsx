import { desc } from 'drizzle-orm';
import Image from 'next/image';

import CategorySelector from '@/components/shared/category-selector';
import Footer from '@/components/shared/footer';
import { Header } from '@/components/shared/header';
import ProductsList from '@/components/shared/products-list';
import { db } from '@/db';
import { productTable } from '@/db/schema';

const AppHome = async () => {
	const products = await db.query.productTable.findMany({
		with: {
			variants: true,
		},
	});

	const newlyCreatedProducts = await db.query.productTable.findMany({
		orderBy: [desc(productTable.createdAt)],
		with: {
			variants: true,
		},
	});

	const categories = await db.query.categoryTable.findMany({});

	return (
		<>
			<Header />
			<div className="space-y-6">
				<div className="px-5">
					<Image
						src="/banner-01.png"
						alt="Leve uma vida com estilo"
						height={0}
						width={0}
						sizes="100vw"
						className="h-auto w-full"
					/>
				</div>

				<ProductsList products={products} title="Mais vendidos" />

				<div className="px-5">
					<CategorySelector categories={categories} />
				</div>

				<div className="px-5">
					<Image
						src="/banner-02.png"
						alt="Leve uma vida com estilo"
						height={0}
						width={0}
						sizes="100vw"
						className="h-auto w-full"
					/>
				</div>

				<ProductsList products={newlyCreatedProducts} title="Novos produtos" />

				<Footer />
			</div>
		</>
	);
};

export default AppHome;
