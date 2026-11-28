"use client";

import { Button, ListBox, Select } from "@heroui/react";
import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import { SquigglyBadge } from "@/shared/ui/SquigglyBadge";
import {
	AnimatedToaster,
	showAnimatedToast,
	type ToastVariantKey,
} from "@/widgets/animated-toast";

const positions = [
	"top-left",
	"top-center",
	"top-right",
	"bottom-left",
	"bottom-center",
	"bottom-right",
] as const;

type Position = (typeof positions)[number];

const examples = [
	{
		variant: "info",
		color: "bg-sky-100 text-sky-700",
		message: "Your changes have been saved",
	},
	{
		variant: "success",
		color: "bg-emerald-100 text-emerald-700",
		message: "Operation completed successfully",
	},
	{
		variant: "warning",
		color: "bg-amber-100 text-amber-700",
		message: "Please review before continuing",
	},
	{
		variant: "error",
		color: "bg-red-100 text-red-700",
		message: "Something went wrong",
	},
] satisfies {
	variant: ToastVariantKey;
	color: string;
	message: string;
}[];

const ToastButton = ({
	example: { variant, color, message },
	position,
}: {
	example: (typeof examples)[number];
	position: Position;
}) => {
	const [hovered, setHovered] = useState(false);

	return (
		<Button
			className={cn(
				"w-full py-6 text-lg transition-all sm:w-auto sm:py-2 sm:text-sm",
				color,
			)}
			onHoverChange={setHovered}
			onPress={() => showAnimatedToast({ variant, message, position })}
			variant="secondary"
		>
			<SquigglyBadge animate={hovered} className="size-6" variant={variant} />
			{variant}
		</Button>
	);
};

export const ToastPage = () => {
	const [position, setPosition] = useState<Position>("top-center");

	return (
		<div className="flex flex-1 flex-col items-center justify-center gap-4 px-8">
			<div className="flex flex-col items-center gap-1 text-center">
				<h1 className="text-2xl font-bold text-gray-900">Animated Toasts</h1>
				<p className="text-sm text-gray-500">
					Built on top of Sonner with GSAP animations
				</p>
			</div>
			<Select
				className="w-48"
				onSelectionChange={(key) => setPosition(key as Position)}
				placeholder="Select position"
				selectedKey={position}
			>
				<Select.Trigger>
					<Select.Value />
					<Select.Indicator />
				</Select.Trigger>
				<Select.Popover>
					<ListBox>
						{positions.map((option) => (
							<ListBox.Item id={option} key={option} textValue={option}>
								{option}
							</ListBox.Item>
						))}
					</ListBox>
				</Select.Popover>
			</Select>
			<div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
				{examples.map((example) => (
					<ToastButton
						example={example}
						key={example.variant}
						position={position}
					/>
				))}
			</div>
			<AnimatedToaster />
		</div>
	);
};
