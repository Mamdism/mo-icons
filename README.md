<div align="center">

# Mo Icons

**1,735 animated icons for React. Solar line icons that move when you hover.**

![Animated icons preview](assets/preview.gif)

[Website](https://mouikit.xyz?utm_source=github&utm_medium=readme&utm_campaign=mo-icons) · [Full UI kits](https://mouikit.xyz/store?utm_source=github&utm_medium=readme&utm_campaign=mo-icons)

</div>

## Install

```sh
npm install github:Mamdism/mo-icons
```

Or copy single icons into your project with shadcn:

```sh
npx shadcn@latest add Mamdism/mo-icons/bell
```

## Use

```tsx
import { BellIcon, SettingsIcon } from '@mo-ui-kit/icons';
import '@mo-ui-kit/icons/styles.css';

<BellIcon />                    // rings on hover
<SettingsIcon trigger="loop" /> // keeps turning
<BellIcon active={hasNews} />   // you decide when
```

## Why these

- Each icon has its own movement: a bell rings, a lock closes, a chart grows.
- No animation library. Plain SVG and CSS.
- Set `size`, `strokeWidth`, `animation` and `trigger`.

## Want the whole interface?

These icons come from **Mo Ui Kit**: liquid glass UI kits for AI, CRM, shop and finance apps, in Figma and React. [See the kits →](https://mouikit.xyz?utm_source=github&utm_medium=readme&utm_campaign=mo-icons)

## Licence

Code: MIT. Icons: [Solar](https://www.figma.com/community/file/1166831539721848736) by 480 Design, CC BY 4.0, animated by Mo Ui Kit. See [LICENSE](LICENSE).
