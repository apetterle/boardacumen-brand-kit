Native select styled to match Input — fine rule, navy focus, chevron affordance.

```jsx
<Select label="Board size" options={["5–7 seats", "8–10 seats", "11+ seats"]} />
<Select options={[{ value: "q", label: "Quarterly" }]} />
```

Options accept plain strings or `{value,label}`. Sizes `sm|md|lg`.
