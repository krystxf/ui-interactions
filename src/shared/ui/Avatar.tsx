"use client";

// From the shadcn registry (base-nova style): `shadcn add avatar`. Only the
// parts this repo uses, with the project's cn and const components.
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cn } from "@/shared/lib/utils";

export const Avatar = ({
	className,
	size = "default",
	...props
}: AvatarPrimitive.Root.Props & {
	size?: "default" | "sm" | "lg";
}) => (
	<AvatarPrimitive.Root
		className={cn(
			"group/avatar after:border-border relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten",
			className,
		)}
		data-size={size}
		data-slot="avatar"
		{...props}
	/>
);

export const AvatarFallback = ({
	className,
	...props
}: AvatarPrimitive.Fallback.Props) => (
	<AvatarPrimitive.Fallback
		className={cn(
			"bg-muted text-muted-foreground flex size-full items-center justify-center rounded-full text-sm group-data-[size=sm]/avatar:text-xs",
			className,
		)}
		data-slot="avatar-fallback"
		{...props}
	/>
);
