// The browser holds the old page still while the next one arrives, and after 4s it gives up on the fade with an
// error. This lets go sooner: a very late page simply opens without the fade, and the old one never freezes for long.
const LONGEST_HOLD = 2500;

if (typeof document !== "undefined" && document.startViewTransition && !document.startViewTransition.limited) {
  const start = document.startViewTransition.bind(document);

  document.startViewTransition = (update) => {
    const transition = start(() =>
      Promise.race([update?.(), new Promise((resolve) => setTimeout(resolve, LONGEST_HOLD))])
    );
    // A fade that is skipped (another link clicked, tab in the background) is not an error
    [transition.ready, transition.finished, transition.updateCallbackDone].forEach((step) => step.catch(() => {}));
    return transition;
  };
  document.startViewTransition.limited = true;
}
