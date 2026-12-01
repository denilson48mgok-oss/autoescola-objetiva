import clienteRaw from '../data/cliente.json';
import togglesRaw from '../data/toggles.json';
import {
  normalizeSiteData,
  resolveAsset as joinAsset,
  withBase as joinBase,
} from './normalize';

const normalized = normalizeSiteData(clienteRaw, togglesRaw, import.meta.env.BASE_URL);

export const { site, toggles, navItems, schemaOrg, niche } = normalized;

export const withBase = (path = ''): string => joinBase(import.meta.env.BASE_URL, path);

export const resolveAsset = (path?: string): string =>
  joinAsset(import.meta.env.BASE_URL, path);
