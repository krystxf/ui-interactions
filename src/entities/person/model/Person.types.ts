/** A person shown as a round photo, or as the first letter of their name */
export interface Person {
	name: string;
	/** Without a src, the avatar shows the first letter of the name */
	src?: string;
	/** Background of the initial avatar */
	color?: string;
}
