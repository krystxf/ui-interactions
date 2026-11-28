import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Animated Toasts",
	description:
		"Animated toast notifications built on top of Sonner with GSAP animations",
};

export { ToastPage as default } from "@/views/toast";
