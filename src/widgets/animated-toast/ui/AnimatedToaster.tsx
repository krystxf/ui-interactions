"use client";

import "./AnimatedToast.css";
import { Toaster, toast } from "sonner";
import type {
	ToastPosition,
	ToastVariantKey,
} from "../model/AnimatedToast.types";
import { AnimatedToast } from "./AnimatedToast";

/** Render once on the page that shows animated toasts */
export const AnimatedToaster = () => {
	return <Toaster toastOptions={{ unstyled: true }} />;
};

export const showAnimatedToast = ({
	variant,
	message,
	position = "top-center",
}: {
	variant: ToastVariantKey;
	message: string;
	position?: ToastPosition;
}) => {
	toast.custom(
		(id) => (
			<AnimatedToast
				message={message}
				position={position}
				toastId={id}
				variant={variant}
			/>
		),
		{
			// the toast dismisses itself once its exit animation ends
			duration: Number.POSITIVE_INFINITY,
			position,
			unstyled: true,
		},
	);
};
