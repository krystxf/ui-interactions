import { BackLink } from "@/shared/ui/BackLink";

const WithBackLayout = ({
	children,
}: Readonly<{ children: React.ReactNode }>) => {
	return (
		<>
			<BackLink />
			{children}
		</>
	);
};

export default WithBackLayout;
