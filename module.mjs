import { appRoot } from '@prisma/composer';
import { postgres } from '@prisma/composer-prisma-cloud/orm';
import service, { db } from './service.mjs';

export default appRoot('goharssan', ({ provision }) => {
  const database = provision(
    postgres({ name: 'db', contract: db, config: './prisma.config.ts' }),
  );
  provision(service, { deps: { db: database } });
});
