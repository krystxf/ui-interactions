"use client";

import { type Person, PersonAvatar } from "@/entities/person";
import { TITLE } from "../config/AvatarList.const";
import { useAvatarList } from "../model/useAvatarList";
import { AvatarListBox } from "./AvatarListBox";
import { AvatarListPanel } from "./AvatarListPanel";
import "./AvatarList.css";

export const AvatarList = ({
	avatars,
	max = 4,
	size = 32,
}: {
	avatars: Person[];
	/** How many avatars the closed list shows before the "+N" chip */
	max?: number;
	/** Diameter of each avatar in px */
	size?: number;
}) => {
	// p-2 padding, so the collapsed list is a pill
	const radius = size / 2 + 8;
	const {
		boxRef,
		closeRef,
		containerRef,
		expanded,
		onKeyDown,
		slotRef,
		toggle,
		triggerRef,
	} = useAvatarList(avatars.length);

	const overflow = avatars.length - max;

	return (
		<AvatarListBox
			boxRef={boxRef}
			containerRef={containerRef}
			expanded={expanded}
			radius={radius}
			slotRef={slotRef}
		>
			{expanded ? (
				<AvatarListPanel
					avatars={avatars}
					className="px-4 pb-2"
					closeRef={closeRef}
					headerClassName="-mx-4 pt-2 pr-2 pb-1 pl-4"
					onClose={toggle}
					onKeyDown={onKeyDown}
					size={size}
				/>
			) : (
				<button
					aria-expanded={false}
					aria-label={`Show ${TITLE}`}
					className="flex cursor-pointer items-center rounded-[inherit] p-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
					onClick={toggle}
					ref={triggerRef}
					type="button"
				>
					{avatars.slice(0, max).map((avatar, index) => (
						<PersonAvatar
							className="-ml-2 ring-(--avatar-list-bg) ring-2 first:ml-0"
							data-flip-id={`avatar-${index}`}
							key={avatar.src ?? avatar.name}
							person={avatar}
							size={size}
						/>
					))}
					{overflow > 0 && (
						<span
							className="relative -ml-2 flex shrink-0 items-center justify-center rounded-full bg-white font-medium text-gray-600 text-xs ring-(--avatar-list-bg) ring-2"
							data-flip-id="overflow"
							style={{ width: size, height: size }}
						>
							+{overflow}
						</span>
					)}
				</button>
			)}
		</AvatarListBox>
	);
};
