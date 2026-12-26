# Accessible component patterns

Prefer the native element. Use the custom version only when the native one cannot meet the need.

## Dialog

```html
<button type="button" id="open">Add card</button>
<dialog id="card" aria-labelledby="card-title">
  <h2 id="card-title">Add card</h2>
  <form method="dialog"><button>Close</button></form>
</dialog>
<script>
  document.querySelector('#open').addEventListener('click', () =>
    document.querySelector('#card').showModal());
</script>
```

`showModal()` makes the rest of the page inert, closes with Escape and returns focus to the opener. Check where the initial focus lands.

## Form field with an error

```html
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" required
       aria-invalid="true" aria-describedby="email-error">
<p id="email-error">Enter an address such as name@example.com.</p>
```

On submit, focus the first invalid field or an error summary that links to each field.

## Disclosure

```html
<button type="button" aria-expanded="false" aria-controls="filters">Filters</button>
<div id="filters" hidden>...</div>
```

Update `aria-expanded` and `hidden` together. A site navigation menu is a disclosure with links; do not give it `role="menu"`.

## Tabs

`tablist`, `tab` and `tabpanel` roles; `aria-selected` on the active tab; one tab in the Tab order and arrow keys between tabs. If that keyboard behavior is not implemented, use plain links or a disclosure.

## Status messages

```html
<div role="status" id="live"></div>
```

Render the empty region with the page and change its text later. Use `role="alert"` only for urgent messages.

## Route changes in single-page apps

Update `document.title`, move focus to the new `h1` (`tabindex="-1"`) and restore the scroll position on Back.

## Visually hidden text

```css
.visually-hidden {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
```

## Sources

- ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/patterns/
- WCAG 2.2 quick reference: https://www.w3.org/WAI/WCAG22/quickref/
