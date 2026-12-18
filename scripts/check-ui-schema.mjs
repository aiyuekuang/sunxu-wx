import { createRequire } from 'node:module';
import { listSchema, formSchema } from '../examples/ui-schema.mjs';

const require = createRequire(import.meta.url);
const { validateListToolbarSchema, validateFormSchema } = require('../miniprogram_dist/index.js');
const errors = [...validateListToolbarSchema(listSchema), ...validateFormSchema(formSchema)];
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('UI schemas valid');
}
