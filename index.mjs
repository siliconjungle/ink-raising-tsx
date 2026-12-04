import {parseScript, emitTransformedScript} from '@ink/web-syntax';
import {emitSemanticInk as javascript} from '@ink/raising-javascript';
import {validateUnit} from '@ink/web-ir';
export const raise = (source, options = {}) => parseScript(source, {...options, dialect: 'tsx'});
export function emitSemanticInk(unit, options = {}) {
  validateUnit(unit,new Set(['tsx']));
  return emitTransformedScript(unit,javascript,options);
}
