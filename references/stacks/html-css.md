# HTML and CSS

Start with useful markup in reading order. Reach for native links, buttons, disclosures, labels and forms before scripting custom controls. Scope local styles and use project tokens. Choose a breakpoint based on the content that wraps first.

## Example — compact filter row

The label remains visible when the input is filled. The submit action works with Enter.

```html
<form class="lookup" role="search" action="/orders">
  <label>Search orders <input name="q" type="search"></label>
  <button type="submit">Search</button>
</form>
```

```css
.lookup { display: flex; flex-wrap: wrap; gap: .75rem; align-items: end; }
.lookup label { display: grid; gap: .375rem; flex: 1 1 14rem; min-width: 0; }
.lookup input { box-sizing: border-box; width: 100%; min-width: 0; }
.lookup :focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
```

Substitute the project's working route and query key. For private searches, follow the app's privacy model instead of placing sensitive text in a URL.

## Verify

Check the form at 320 CSS px with the longest locale. Tab through the controls, submit via Enter, inspect focus contrast against the surrounding surface, clear the search and confirm the original results return. Confirm enhanced behaviour still preserves browser navigation.
