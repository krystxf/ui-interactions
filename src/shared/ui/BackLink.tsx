import Link from "next/link";
import { ArrowLeftIcon } from "./icons/ArrowLeftIcon";

/** Leads back to the home page from the top left corner */
export const BackLink = () => (
	<Link
		className="absolute top-6 left-6 z-50 flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-gray-600"
		href="/"
	>
		<ArrowLeftIcon className="size-4" />
		Back
	</Link>
);
