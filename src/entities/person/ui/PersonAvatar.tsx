import Image from "next/image";
import type { ComponentProps } from "react";
import { Avatar, AvatarFallback } from "@/shared/ui/Avatar";
import type { Person } from "../model/Person.types";

/** A person's photo, or the first letter of their name */
export const PersonAvatar = ({
	person,
	size,
	style,
	...props
}: Omit<ComponentProps<typeof Avatar>, "size"> & {
	person: Person;
	/** Rendered diameter in px, in place of the shadcn size steps */
	size: number;
}) => (
	<Avatar {...props} style={{ width: size, height: size, ...style }}>
		<AvatarFallback
			className="font-medium text-white"
			style={{ background: person.color ?? "#5f6368", fontSize: size * 0.45 }}
		>
			{person.name.charAt(0).toUpperCase()}
		</AvatarFallback>
		{person.src && (
			// Not the shadcn AvatarImage: it mounts the <img> only after a load
			// event, so each open and close of a list would show the initial for
			// a frame or two. This photo covers the fallback from the first frame.
			<Image
				alt=""
				className="absolute inset-0 size-full rounded-full object-cover"
				draggable={false}
				height={Math.round(size)}
				onError={(event) => {
					event.currentTarget.hidden = true;
				}}
				src={person.src}
				width={Math.round(size)}
			/>
		)}
	</Avatar>
);
