/** Feste Parameter (RECETTE §4) : Steuern, Abgaben, Quellen. Gelesen am `retrieved_at`. Keine Marktpreise. */
import raw from '../../data/params-2026.json';
export const P = raw;
const EB2026 = { eb_jaar: 2026, eb_stroom_eur_kwh: raw.nl.eb_stroom_eur_kwh, eb_gas_eur_m3: raw.nl.eb_gas_eur_m3, vermindering_eur: raw.nl.vermindering_eur };
const EB2027 = { eb_jaar: 2027, eb_stroom_eur_kwh: raw.nl.eb2027_ct.stroom1 / 100, eb_gas_eur_m3: raw.nl.eb2027_ct.gas1 / 100, vermindering_eur: raw.nl.eb2027_ct.vermindering_eur };
/** NL-energiebelasting van het lopende jaar : de tarieven 2027 gaan vanzelf in op 1 januari 2027 (Nederlandse tijd). */
export const zetEb = (nu = Date.now()) => Object.assign(raw.nl, nu >= Date.parse('2027-01-01T00:00:00+01:00') ? EB2027 : EB2026);
zetEb();
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export type Lang = 'de' | 'en' | 'nl';
export const sourceUrl = (key: SourceKey, _lang?: Lang): string => (raw.sources[key] as { url: string }).url;
export const PARAM_STAND = raw.retrieved_at;
