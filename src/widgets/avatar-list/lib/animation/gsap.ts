import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { EASE_CURVE } from "../../config/AvatarList.const";

gsap.registerPlugin(Flip, CustomEase);

/** The curve every part of the list animates with */
export const ease = CustomEase.create("avatar-list", EASE_CURVE);

export { Flip, gsap };
