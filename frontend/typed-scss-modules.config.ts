export const config = {
  exportType: 'default',
  nameFormat: 'none',
  implementation: 'sass',
  includePaths: ['src/components'],
  additionalData: `@use "src/styles/variables.scss" as *;`,
  ignore: ['**/variables.scss', '**/variables/**'],
  logLevel: 'error',
};
