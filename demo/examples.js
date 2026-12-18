// Wires up the interactive examples on the Examples page. It doesn't register
// auro-button: the page that loads it does (demo/examples.html imports
// index.min.js), so the docs site can load this with its own copy of the
// component. Call initExamples() after the examples are in the page.
// demo/api.js does the same and also registers the component; it stays until
// the old docs site, which imports it, is retired.
import { roundedRightAlignExample } from "../apiExamples/right-align";
import { toggledTextExample } from "../apiExamples/toggled-text";

export function initExamples(initCount) {
  // biome-ignore lint: no-unused-vars
  initCount = initCount || 0;

  try {
    toggledTextExample();
    roundedRightAlignExample();
  } catch {
    if (initCount <= 20) {
      // setTimeout handles issue where content is sometimes loaded after the functions get called
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
