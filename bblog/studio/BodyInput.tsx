// The Body editor on a post: taller than the studio's default, with a one-click fix
// for pasted text that arrived as a single block.
import { set, type ArrayOfObjectsInputProps } from "sanity";
import { split, stuck } from "./split";

// The studio gives the editor a fixed height of 19em. This makes it most of the window instead.
// It can still be dragged taller or shorter from its bottom-right corner.
const css = `
  .body-input [data-testid='pt-editor'][data-fullscreen='false'] { height: 72vh; min-height: 24em; }
  .body-input-note { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem;
    padding: 0.625rem 0.75rem; border: 1px solid currentColor; border-radius: 3px; font: 400 0.8125rem/1.4 inherit; }
  .body-input-note button { font: inherit; font-weight: 600; padding: 0.375rem 0.75rem; cursor: pointer;
    color: inherit; background: none; border: 1px solid currentColor; border-radius: 3px; }
`;

export function BodyInput(props: ArrayOfObjectsInputProps) {
  const value = props.value as Parameters<typeof split>[0];
  const count = stuck(value);

  return (
    <div className="body-input">
      <style>{css}</style>
      {count > 0 && !props.readOnly && (
        <div className="body-input-note">
          <span>
            Some of this text is one long block, so a style such as Heading changes all of it at once.
          </span>
          <button type="button" onClick={() => props.onChange(set(split(value)))}>
            Split into paragraphs
          </button>
        </div>
      )}
      {props.renderDefault(props)}
    </div>
  );
}
