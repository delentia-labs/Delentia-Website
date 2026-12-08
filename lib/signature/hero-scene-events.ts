// Shared by the hero scene and the page thread; a separate file so the thread does not pull in three.js.
// Fired once per page when the hero's signing story ends; the page thread starts drawing then.
export const HERO_SIGNED_EVENT = "sg:hero-signed"
// Fired whenever the hero lays its line out (load, resize): the page thread must start where it ends.
export const HERO_LAYOUT_EVENT = "sg:hero-layout"
