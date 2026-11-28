import type { ToasterProps } from "sonner";

export type ToastPosition = ToasterProps["position"];

export type ToastVariantKey = "info" | "success" | "warning" | "error";

export interface ToastVariant {
	label: string;
	/** The web-haptics pattern that plays when the toast appears */
	haptic: string;
	bgColor: string;
	iconBgColor: string;
	iconColor: string;
	labelColor: string;
	textColor: string;
}

/** The parts of a toast that animate */
export interface ToastElements {
	container: HTMLElement;
	icon: HTMLElement;
	text: HTMLElement;
}
