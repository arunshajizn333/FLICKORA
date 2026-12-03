# Shimmer Components Rule

- Always place all shimmer / loading skeleton components inside `src/components/shimmers/`.
- Do not inline shimmer UI markup inside page or feature components; create a dedicated shimmer component in `src/components/shimmers/` and import it where needed.
- Match the existing dark shimmer styling (`bg-[#141518]`, `border-[#24262b]`, `bg-[#1a1c20]/70`, `bg-[#1e2430]`, `animate-pulse`).
