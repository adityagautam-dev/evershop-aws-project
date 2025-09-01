import { getConfig } from './packages/evershop/dist/lib/util/getConfig.js';

// Set the same environment variable the application uses
process.env.CORE_PATH = process.cwd() + '/packages/evershop';

console.log('--- Checking Live Storage Configuration ---');
const storageConfig = getConfig('system.storage');
console.log(storageConfig);
console.log('--- End of Test ---');
