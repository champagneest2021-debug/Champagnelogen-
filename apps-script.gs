/* Champagnelogen – modtager indtastninger fra hjemmesiden og gemmer dem i et Google-regneark.
   Kør funktionen "opsaet" én gang. Udrul derefter som webapp: Udfør som "Mig", adgang "Alle". */

const ARK = 'Indtastninger';
const KOLONNER = ['tidspunkt', 'status', 'saeson', 'moede', 'hus', 'cuvee', 'aargang', 'type',
  'medbragt_af', 'landsby', 'point_i_alt', 'antal_smagere', 'maks_pr_smager', 'vinder', 'note', 'indtastet_af'];

function ark_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('REGNEARK_ID');
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Champagnelogen – indtastninger');
    props.setProperty('REGNEARK_ID', ss.getId());
    const sh = ss.getSheets()[0];
    sh.setName(ARK);
    sh.getRange(1, 1, 1, KOLONNER.length).setValues([KOLONNER]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('B:P').setNumberFormat('@');
  }
  return ss.getSheetByName(ARK);
}

function opsaet() {
  const sh = ark_();
  Logger.log('Regnearket ligger her: ' + sh.getParent().getUrl());
}

function svar_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const vals = ark_().getDataRange().getDisplayValues();
  const hoved = vals.shift() || [];
  const rows = vals.filter(r => r.some(c => c !== '')).map(r => {
    const o = {};
    hoved.forEach((k, i) => { if (k !== 'tidspunkt') o[k] = r[i]; });
    return o;
  });
  return svar_({ ok: true, rows: rows });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (!d.hus) return svar_({ ok: false, fejl: 'Hus mangler' });
    d.status = d.status === 'forslag' ? 'forslag' : 'smagt';
    const raekke = KOLONNER.map(k => k === 'tidspunkt' ? new Date() : String(d[k] == null ? '' : d[k]).slice(0, 500));
    ark_().appendRow(raekke);
    return svar_({ ok: true });
  } catch (err) {
    return svar_({ ok: false, fejl: String(err) });
  } finally {
    lock.releaseLock();
  }
}
