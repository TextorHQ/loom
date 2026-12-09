---
title: Message
summary: A sentence that says what just happened, right where it happened. Colour repeats the word and never replaces it.
group: Feedback
status: stable
used-by: mordant
---
# Message

A sentence that says what just happened, right where it happened. Colour repeats the word and never replaces it.

## Use it for

- Saying an action worked: "Kept." "Token copied."
- Saying an action failed and what to do: "Could not reach the server. Check that it is running, then try again."

## Don't use it for

- Errors in one field. Put them in the [field](field.md).
- News that is not about what a person just did.

## Anatomy

1. A sentence, 15 px, by the button or form it is about.
2. `.message-ok` in `ok`. `.message-bad` in `bad`, weight 600.
3. It holds its space when empty, so the page does not jump.

## Rules

1. Write what happened, then what to do. No "Oops", no "Success!".
2. No exclamation marks, no emoji.
3. Do not make a message vanish on a timer. It stays until the next action.

## Web

```html
<p class="message message-ok" role="status">Kept. It is now on your thread.</p>
<p class="message message-bad" role="alert">Could not reach the server. Check that it is running, then try again.</p>
```

## iOS

Use `.sensoryFeedback` for success and show failures inline as `Text` in `.red` from the asset `LoomBad`.

## Android

Use a `Snackbar` for success with no timer shorter than the platform's long duration. Show failures inline.

## Accessibility

- Success uses `role="status"`; failure uses `role="alert"`, so screen readers announce them.
