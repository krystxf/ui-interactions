import type { KeyboardEvent, RefObject } from "react";
import { type Person, PersonAvatar } from "@/entities/person";
import { cn } from "@/shared/lib/utils";
import { CloseIcon } from "@/shared/ui/icons/CloseIcon";
import { TITLE } from "../config/AvatarList.const";

/**
 * The open list. It scrolls as a whole, so avatars that fly in from the
 * closed list are never cut off. The header sticks to its top. The title and
 * close button stay pinned to a corner of the box while it grows.
 */
export const AvatarListPanel = ({
	avatars,
	size,
	closeRef,
	onClose,
	onKeyDown,
	className,
	headerClassName,
}: {
	avatars: Person[];
	/** Diameter of each avatar in px */
	size: number;
	closeRef: RefObject<HTMLButtonElement | null>;
	onClose: () => void;
	onKeyDown: (event: KeyboardEvent) => void;
	className: string;
	/** Spans the full width, so rows hide under it */
	headerClassName: string;
}) => (
	<section
		aria-label={TITLE}
		className={cn("flex flex-col gap-2", className)}
		data-animate-scroll=""
		onKeyDown={onKeyDown}
		// the header gets a background only once rows slide under it
		onScroll={(event) =>
			event.currentTarget.toggleAttribute(
				"data-scrolled",
				event.currentTarget.scrollTop > 0,
			)
		}
	>
		<span
			className={cn(
				"avatar-list-header sticky top-0 z-10 flex items-center justify-between gap-6",
				headerClassName,
			)}
		>
			<span
				className="font-medium text-base text-gray-500"
				data-animate-pin=""
				data-flip-id="heading"
			>
				{TITLE}
			</span>
			<button
				aria-label={`Close ${TITLE}`}
				className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 outline-none transition-colors hover:bg-black/5 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-gray-300 active:bg-black/10"
				data-animate-pin=""
				data-flip-id="close"
				onClick={onClose}
				ref={closeRef}
				type="button"
			>
				<CloseIcon className="size-4" />
			</button>
		</span>
		{avatars.map((avatar, index) => (
			<span className="flex items-center gap-3" key={avatar.src ?? avatar.name}>
				<PersonAvatar
					className="ring-(--avatar-list-bg) ring-2"
					data-flip-id={`avatar-${index}`}
					person={avatar}
					size={size}
				/>
				<span
					className="cursor-pointer whitespace-nowrap font-medium text-gray-700 text-sm underline-offset-2 hover:underline"
					data-flip-id={`name-${index}`}
				>
					{avatar.name}
				</span>
			</span>
		))}
	</section>
);
