/**
 * App-wide config: brand values (app.brand.ts) + keys (.env).
 * Core modules read config from here rather than importing app.brand.ts directly.
 */
import { brand } from '@brand';

export { env } from './env';
export { brand };

export const features = brand.features;
export const links = brand.links;
