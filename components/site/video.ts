// Videos aren't in the artifact bundle yet; when one fails to load we show the original "not added yet" modal.
export const hasVid = (v: HTMLVideoElement | null) => !!v && v.readyState > 0 && v.networkState !== 3;
export const openVideoModal = () => window.dispatchEvent(new Event("fcl:video-modal"));
