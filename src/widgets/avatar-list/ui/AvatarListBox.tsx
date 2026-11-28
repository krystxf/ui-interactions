import type { ReactNode, RefObject } from "react";
import { cn } from "@/shared/lib/utils";

/**
 * The list keeps its final size right away. The background sits on its own
 * layer, so it can grow from the old size without stretching the content.
 * The slot keeps the collapsed height, so the open list floats over the page.
 */
export const AvatarListBox = ({
	boxRef,
	containerRef,
	slotRef,
	expanded,
	radius,
	children,
}: {
	boxRef: RefObject<HTMLDivElement | null>;
	containerRef: RefObject<HTMLDivElement | null>;
	slotRef: RefObject<HTMLDivElement | null>;
	expanded: boolean;
	radius: number;
	children: ReactNode;
}) => {
	return (
		<div className="w-fit" ref={slotRef}>
			<div
				className={cn(
					"avatar-list relative isolate w-fit",
					// above the content it floats over
					expanded && "z-10",
				)}
				data-expanded={expanded}
				ref={containerRef}
				style={{ borderRadius: radius }}
			>
				<div
					className="absolute inset-0 -z-10 border border-(--avatar-list-border) bg-(--avatar-list-bg)"
					ref={boxRef}
					style={{ borderRadius: radius }}
				/>
				{children}
			</div>
		</div>
	);
};
