"use client";

import { type Person, PersonAvatar } from "@/entities/person";
import { TITLE } from "../config/AvatarList.const";
import { useAvatarList } from "../model/useAvatarList";
import { AvatarListBox } from "./AvatarListBox";
import { AvatarListPanel } from "./AvatarListPanel";
import "./AvatarList.css";

/** Center (x, y) and diameter (d) as % of the cluster, traced from Google Meet */
const SLOTS = [
	{ x: 37, y: 34.5, d: 43 },
	{ x: 73.5, y: 34.5, d: 21 },
	{ x: 36, y: 76, d: 26.5 },
	{ x: 71.5, y: 70, d: 35 },
];

const EXPANDED_RADIUS = 24;
const LIST_SIZE = 32;

export const AvatarCluster = ({
	avatars,
	size = 80,
}: {
	avatars: Person[];
	/** Diameter of the cluster in px */
	size?: number;
}) => {
	const padding = size * 0.12;
	const collapsedRadius = size / 2 + padding;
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

	return (
		<AvatarListBox
			boxRef={boxRef}
			containerRef={containerRef}
			expanded={expanded}
			radius={expanded ? EXPANDED_RADIUS : collapsedRadius}
			slotRef={slotRef}
		>
			{expanded ? (
				<AvatarListPanel
					avatars={avatars}
					className="px-6 pb-4"
					closeRef={closeRef}
					headerClassName="-mx-6 pt-4 pr-4 pb-1 pl-6"
					onClose={toggle}
					onKeyDown={onKeyDown}
					size={LIST_SIZE}
				/>
			) : (
				<button
					aria-expanded={false}
					aria-label={`Show ${TITLE}`}
					className="flex cursor-pointer items-center rounded-[inherit] text-left outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
					onClick={toggle}
					ref={triggerRef}
					style={{
						gap: size * 0.2,
						paddingBlock: padding,
						paddingLeft: padding,
						paddingRight: size * 0.4,
					}}
					type="button"
				>
					<span
						className="relative shrink-0 rounded-full bg-black/[0.03] ring-1 ring-black/5"
						data-flip-id="ring"
						style={{ width: size, height: size }}
					>
						{SLOTS.slice(0, avatars.length).map((slot, index) => {
							const avatar = avatars[index] as Person;
							return (
								<PersonAvatar
									className="absolute"
									data-flip-id={`avatar-${index}`}
									key={avatar.src ?? avatar.name}
									person={avatar}
									size={(slot.d / 100) * size}
									style={{
										left: `${slot.x - slot.d / 2}%`,
										top: `${slot.y - slot.d / 2}%`,
									}}
								/>
							);
						})}
					</span>
					<span
						className="shrink-0 text-gray-800 tabular-nums leading-none"
						data-flip-id="count"
						style={{ fontSize: size * 0.4 }}
					>
						{avatars.length}
					</span>
				</button>
			)}
		</AvatarListBox>
	);
};
