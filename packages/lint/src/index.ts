const noRawImgElementRule = {
  meta: {
    type: 'problem' as const,
    docs: {
      description: 'Banned raw <img> tag.',
    },
    schema: [],
  },
  create(context: any) {
    return {
      JSXOpeningElement(node: any) {
        if (
          node.name &&
          node.name.type === 'JSXIdentifier' &&
          node.name.name === 'img'
        ) {
          context.report({
            node,
            message:
              "Raw <img> tag found. Use <Image /> from 'manicjs/router' for automatic layout stability and SIMD image compression.",
          });
        }
      },
    };
  },
};

const noRawAnchorElementRule = {
  meta: {
    type: 'problem' as const,
    docs: {
      description: 'Banned raw <a> tag.',
    },
    schema: [],
  },
  create(context: any) {
    return {
      JSXOpeningElement(node: any) {
        if (
          node.name &&
          node.name.type === 'JSXIdentifier' &&
          node.name.name === 'a'
        ) {
          context.report({
            node,
            message:
              "Raw <a> tag found. Use <Link /> from 'manicjs/router' for client-side routing.",
          });
        }
      },
    };
  },
};

function isSvgValue(val: any): boolean {
  if (!val) return false;
  if (val.type === 'Literal' && typeof val.value === 'string') {
    return val.value.endsWith('.svg');
  }
  if (val.type === 'JSXExpressionContainer' && val.expression) {
    const expr = val.expression;
    if (expr.type === 'Literal' && typeof expr.value === 'string') {
      return expr.value.endsWith('.svg');
    }
  }
  return false;
}

const imageNeedsDimensionsRule = {
  meta: {
    type: 'problem' as const,
    docs: {
      description: 'Require width and height on <Image /> component.',
    },
    schema: [],
  },
  create(context: any) {
    return {
      JSXOpeningElement(node: any) {
        if (
          !node.name ||
          node.name.type !== 'JSXIdentifier' ||
          node.name.name !== 'Image'
        ) {
          return;
        }

        let hasWidth = false;
        let hasHeight = false;
        let isSvg = false;

        const attributes = node.attributes || [];
        for (const attr of attributes) {
          if (
            attr.type !== 'JSXAttribute' ||
            !attr.name ||
            attr.name.type !== 'JSXIdentifier'
          ) {
            continue;
          }

          const name = attr.name.name;
          if (name === 'width') {
            hasWidth = true;
          } else if (name === 'height') {
            hasHeight = true;
          } else if (name === 'src') {
            if (isSvgValue(attr.value)) {
              isSvg = true;
            }
          }
        }

        if (!hasWidth && !hasHeight && !isSvg) {
          context.report({
            node,
            message:
              '<Image /> tag missing both "width" and "height" attributes. Adding dimensions improves CLS performance.',
          });
        }
      },
    };
  },
};

const routesRequireDefaultExportRule = {
  meta: {
    type: 'problem' as const,
    docs: {
      description: 'Route files must have a default export.',
    },
    schema: [],
  },
  create(context: any) {
    const filename = context.filename || '';
    // Normalize path separators to avoid windows vs unix issues
    const normalized = filename.replace(/\\/g, '/');
    const isRouteFile =
      normalized.includes('app/routes/') && !/[\\/]~[^\\/]*$/.test(normalized);

    if (!isRouteFile) {
      return {};
    }

    let hasDefaultExport = false;

    return {
      ExportDefaultDeclaration() {
        hasDefaultExport = true;
      },
      ExportNamedDeclaration(node: any) {
        if (node.specifiers) {
          for (const spec of node.specifiers) {
            if (spec.exported && spec.exported.name === 'default') {
              hasDefaultExport = true;
            }
          }
        }
      },
      'Program:exit'(node: any) {
        if (!hasDefaultExport) {
          context.report({
            node,
            message:
              'Route files under app/routes/ must have a default export representing the page component.',
          });
        }
      },
    };
  },
};

const noSiblingRouteImportRule = {
  meta: {
    type: 'problem' as const,
    docs: {
      description: 'Avoid importing directly from sibling route files.',
    },
    schema: [],
  },
  create(context: any) {
    const filename = context.filename || '';
    const normalized = filename.replace(/\\/g, '/');

    return {
      ImportDeclaration(node: any) {
        if (!node.source || typeof node.source.value !== 'string') {
          return;
        }
        const importPath = node.source.value;
        const isRelative =
          importPath.startsWith('.') || importPath.startsWith('/');
        if (isRelative) {
          // If the import path itself refers to a route, or we are within a routes folder and importing a sibling that is a route file (does not contain ~)
          const isRouteImport =
            importPath.includes('routes/') ||
            (normalized.includes('app/routes/') &&
              !importPath.includes('/~') &&
              !importPath.includes('.~'));
          if (
            isRouteImport &&
            !/[\\/]~/.test(importPath) &&
            !importPath.endsWith('~')
          ) {
            context.report({
              node,
              message:
                'Do not import directly from another route file. Move shared components or utilities to a shared file (e.g. prefixed with "~" like "~components.tsx" or under "app/components/").',
            });
          }
        }
      },
    };
  },
};

export default {
  meta: {
    name: '@manicjs/lint',
    version: '1.1.0',
  },
  rules: {
    'no-raw-img-element': noRawImgElementRule,
    'no-raw-anchor-element': noRawAnchorElementRule,
    'image-needs-dimensions': imageNeedsDimensionsRule,
    'routes-require-default-export': routesRequireDefaultExportRule,
    'no-sibling-route-import': noSiblingRouteImportRule,
  },
};
