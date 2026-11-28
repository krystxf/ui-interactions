"use client";

import { SquigglyBadge } from "@/shared/ui/SquigglyBadge";
import { ICON_SPIN } from "../config/AnimatedToast.const";
import { toastVariants } from "../config/AnimatedToast.variants";
import type {
	ToastPosition,
	ToastVariantKey,
} from "../model/AnimatedToast.types";
import { useAnimatedToast } from "../model/useAnimatedToast";

export const AnimatedToast = ({
	toastId,
	variant,
	message,
	position,
}: {
	toastId: string | number;
	variant: ToastVariantKey;
	message: string;
	position?: ToastPosition;
}) => {
	const theme = toastVariants[variant];
	const { containerRef, iconRef, textRef } = useAnimatedToast({
		toastId,
		theme,
		position,
	});

	return (
		<div
			className="flex items-center overflow-hidden rounded-[1.75rem] border border-white/10 p-1.5 font-bold shadow-sm backdrop-blur-sm"
			ref={containerRef}
		>
			<div
				className="flex size-10 shrink-0 items-center justify-center rounded-full"
				ref={iconRef}
			>
				<SquigglyBadge
					animate
					className={`size-8 ${theme.iconColor}`}
					variant={variant}
					{...ICON_SPIN}
				/>
			</div>
			<span
				className="flex items-center overflow-hidden whitespace-nowrap"
				ref={textRef}
			>
				<span className="flex flex-col leading-tight">
					<span className={`text-sm ${theme.labelColor}`}>{theme.label}</span>
					<span className={theme.textColor}>{message}</span>
				</span>
			</span>
		</div>
	);
};
