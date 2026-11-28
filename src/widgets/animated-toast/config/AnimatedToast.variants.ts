import type {
	ToastVariant,
	ToastVariantKey,
} from "../model/AnimatedToast.types";

export const toastVariants: Record<ToastVariantKey, ToastVariant> = {
	info: {
		label: "Info",
		haptic: "selection",
		bgColor: "rgba(186, 230, 253, 0.3)",
		iconBgColor: "rgba(186, 230, 253, 0.6)",
		iconColor: "text-sky-700",
		labelColor: "text-sky-700/50",
		textColor: "text-sky-800/60",
	},
	success: {
		label: "Success",
		haptic: "success",
		bgColor: "rgba(167, 243, 208, 0.3)",
		iconBgColor: "rgba(167, 243, 208, 0.6)",
		iconColor: "text-emerald-700",
		labelColor: "text-emerald-700/50",
		textColor: "text-emerald-800/60",
	},
	warning: {
		label: "Warning",
		haptic: "warning",
		bgColor: "rgba(253, 230, 138, 0.3)",
		iconBgColor: "rgba(253, 230, 138, 0.6)",
		iconColor: "text-amber-700",
		labelColor: "text-amber-700/50",
		textColor: "text-amber-800/60",
	},
	error: {
		label: "Error",
		haptic: "error",
		bgColor: "rgba(254, 202, 202, 0.3)",
		iconBgColor: "rgba(254, 202, 202, 0.6)",
		iconColor: "text-red-700",
		labelColor: "text-red-700/50",
		textColor: "text-red-800/60",
	},
};
