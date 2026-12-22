# TDB Guest House Booking

Use Node 22.13+ and npm. Run `npm ci`, then `npm run dev`. Verify with `npm test`, `npm run lint` and `npm run build`.

React, strict TypeScript, Vite and Tailwind CSS. The in-memory API resets on reload. Set VITE_FAILURE_RATE=0 in .env.local for reliable manual testing or 1 for failures and restart Vite. Default 0.2, latency 200–1500 ms. Nights start today in IST. The fourth night is sold out. Use fictional ten-digit numbers only.

## Submission

- [P1 Room list and booking](https://github.com/DeepuDevadas97/tdb-guesthouse-frontend/pull/1)
- [P2 Shareable filters](https://github.com/DeepuDevadas97/tdb-guesthouse-frontend/pull/2)
- [P3 Safe submit](https://github.com/DeepuDevadas97/tdb-guesthouse-frontend/pull/3)
- [P4 My bookings and cancellation](https://github.com/DeepuDevadas97/tdb-guesthouse-frontend/pull/4)
- [P5 Accessibility and Malayalam](https://github.com/DeepuDevadas97/tdb-guesthouse-frontend/pull/5)

## Keyboard walkthrough

Tab past the language and My bookings buttons. Choose a guest house and night with arrows and Enter. Wait for availability. Tab to the radio group and use Space or arrows to select a room. Tab through name, phone and count. Press Enter on Book. Listen for confirmation and check focus moves there. On failure, listen for the alert and retry with the retained values. Switch language with Enter and reload to verify persistence. All booking times use IST.
