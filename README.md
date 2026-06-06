# `@manicjs/unocss`

Official Manic plugin for UnoCSS integration.

## Documentation

- Website: [manicjs.tech](https://www.manicjs.tech/)
- Plugin docs: [manicjs.tech/docs/framework/plugins/unocss](https://www.manicjs.tech/docs/framework/plugins/unocss)

## Install

```bash
bun add @manicjs/unocss
```

## Usage

```ts
import { defineConfig } from 'manicjs/config';
import { unocss } from '@manicjs/unocss';

export default defineConfig({
  plugins: [unocss()],
});
```

## License

GPL-3.0
