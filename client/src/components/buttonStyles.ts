// The button look, shared by <Button>, <ButtonLink> and the delete
// confirmation so they can't drift apart: a rounded rectangle with bold white
// text, and no outline on the button or the text.
//
// It grows slightly under a mouse, and turns darker while clicked or tapped.
// The darker shade appears instantly and fades out, so a quick tap still shows.
const BASE =
  'cursor-pointer rounded-xl px-5 py-2 text-base font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [transition:scale_200ms,background-color_500ms] hover:scale-105 active:duration-0 motion-reduce:hover:scale-100'

export const BUTTON_CLASSES = `${BASE} bg-brand active:bg-brand-press`
export const DANGER_BUTTON_CLASSES = `${BASE} bg-danger-fill active:bg-danger-press`
