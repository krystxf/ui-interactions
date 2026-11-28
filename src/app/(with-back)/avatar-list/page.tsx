import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Avatar List",
	description: "Overlapping stack of user avatars",
};

export { AvatarListPage as default } from "@/views/avatar-list";
