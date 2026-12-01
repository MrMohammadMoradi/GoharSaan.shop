import nextjsBuild from '@prisma/composer/nextjs';
import { compute } from '@prisma/composer-prisma-cloud';
import { dataContract, postgres } from '@prisma/composer-prisma-cloud/orm';
import contractJson from './src/prisma/contract.json' with { type: 'json' };

export const db = dataContract(contractJson);

export default compute({
  name: 'web',
  deps: { db: postgres(db) },
  build: nextjsBuild({ module: import.meta.url, appDir: '.' }),
});
