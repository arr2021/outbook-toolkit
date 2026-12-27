import defaultLiterals from './en.json';
import af from './af.json';
import ar from './ar.json';
import bg from './bg.json';
import bn from './bn.json';
import ca from './ca.json';
import cs from './cs.json';
import da from './da.json';
import de from './de.json';
import el from './el.json';
import es from './es.json';
import eu from './eu.json';
import fa from './fa.json';
import fi from './fi.json';
import fr from './fr.json';
import gl from './gl.json';
import ha from './ha.json';
import hi from './hi.json';
import hu from './hu.json';
import id from './id.json';
import it from './it.json';
import ja from './ja.json';
import km from './km.json';
import ko from './ko.json';
import lo from './lo.json';
import ms from './ms.json';
import nl from './nl.json';
import no from './no.json';
import pl from './pl.json';
import pt from './pt.json';
import ro from './ro.json';
import ru from './ru.json';
import sk from './sk.json';
import sv from './sv.json';
import sw from './sw.json';
import th from './th.json';
import tl from './tl.json';
import tr from './tr.json';
import uk from './uk.json';
import vi from './vi.json';
import zh from './zh.json';
import zu from './zu.json';

const literals = {
  af,
  ar,
  bg,
  bn,
  ca,
  cs,
  da,
  de,
  el,
  en: defaultLiterals,
  es,
  eu,
  fa,
  fi,
  fr,
  gl,
  ha,
  hi,
  hu,
  id,
  it,
  ja,
  km,
  ko,
  lo,
  ms,
  nl,
  no,
  pl,
  pt,
  ro,
  ru,
  sk,
  sv,
  sw,
  th,
  tl,
  tr,
  uk,
  vi,
  zh,
  zu
};

/**
 * @param {string} lang - ISO language code (e.g. "fr", "de").
 * @returns {Object} The language object, English if unknown.
 */
export function getLiterals(lang) {
  const key = String(lang).trim().toLowerCase();
  return literals[key] || defaultLiterals;
}

/**
 * @param {string} lang - ISO language code (e.g. "fr", "de").
 * @returns {Promise<Object>} Resolved with the language object.
 */
export async function loadLiterals(lang) {
  return getLiterals(lang);
}
