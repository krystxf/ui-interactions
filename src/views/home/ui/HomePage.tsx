import Link from "next/link";
import { routes } from "@/shared/config/routes";

export const HomePage = () => {
	return (
		<main className="flex flex-1 flex-col items-center justify-center gap-4">
			<h1 className="font-bold text-2xl text-gray-900">UI Interactions</h1>
			{routes.map(({ href, title }) => (
				<Link
					className="text-gray-500 underline transition-colors hover:text-gray-900"
					href={href}
					key={href}
				>
					{title}
				</Link>
			))}
		</main>
	);
};
