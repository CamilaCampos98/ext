const SHEET_NAME = 'Sonecas';
const FEEDINGS_SHEET_NAME = 'Mamadas';
const MEALS_SHEET_NAME = 'Alimentacao';
const WEEKLY_INGREDIENTS_SHEET_NAME = 'IngredientesSemana';
const MEAL_RULES_SHEET_NAME = 'RegrasCardapio';
const PUMPINGS_SHEET_NAME = 'Ordenhas';
const PUMPING_USES_SHEET_NAME = 'UsoEstoque';
const PUMPING_MERGES_SHEET_NAME = 'UnificacoesEstoque';
const PUMPING_DISCARDS_SHEET_NAME = 'DescartesEstoque';
const PUMPING_PLAN_SHEET_NAME = 'PlanoOrdenha';
const DIAPERS_SHEET_NAME = 'Fraldas';
const MEDICATION_PLANS_SHEET_NAME = 'Medicamentos';
const MEDICATION_DOSES_SHEET_NAME = 'DosesMedicamentos';
const MEDICATION_PLAN_HEADERS = ['Recebido em', 'ID', 'Nome', 'Quantidade prescrita', 'Observações', 'Agendamento', 'Horário', 'Início', 'Fim', 'Ativo', 'Atualizado em'];
const MEDICATION_DOSE_HEADERS = ['Recebido em', 'ID', 'ID medicamento', 'Nome', 'Quantidade informada', 'Administrado em'];
const TUMMY_TIMES_SHEET_NAME = 'TummyTime';
const SLEEP_DIARY_SHEET_NAME = 'DiarioSono';
const SLEEP_SIGNALS_SHEET_NAME = 'SinaisSono';
const SLEEP_SIGNALS_HEADERS = ['Recebido em', 'ID', 'Bebê', 'Horário', 'Sinais (JSON)', 'Outro sinal', 'Resposta'];
const ACTIVE_SESSION_SHEET_NAME = 'Ativo';
const SHARED_TOKEN = 'sonecas';
const SCRIPT_VERSION = 'medications-20261222-v1';
const ACTIVE_NAP_MAX_AGE_MS = 6 * 60 * 60 * 1000;
const ACTIVE_NIGHT_MAX_AGE_MS = 18 * 60 * 60 * 1000;
const ACTIVE_ROUTINE_MAX_AGE_MS = 8 * 60 * 60 * 1000;

const HEADERS = [
  'Recebido em',
  'ID',
  'Bebê',
  'Idade (meses)',
  'Início',
  'Fim',
  'Duração (min)',
  'Humor',
  'Último despertar',
  'Hora de dormir',
  'Sono 24h (min)',
  'Sonecas hoje',
  'Janela usada',
  'Próxima janela',
  'Sono noturno sugerido',
  'Observação',
  'Inicio do dia',
  'Tipo'
];

const FEEDING_HEADERS = [
  'Recebido em',
  'ID',
  'Bebê',
  'Idade (meses)',
  'Horário',
  'Tipo',
  'Peito',
  'Observação',
  'Inicio do dia',
  'Retirar outro peito'
];

const MEAL_HEADERS = ['Recebido em', 'ID', 'Bebê', 'Horário', 'Alimento', 'Bebeu água', 'Refeição'];
const WEEKLY_INGREDIENTS_HEADERS = ['Semana', 'Bebê', 'Proteínas', 'Grãos e tubérculos', 'Feijões e leguminosas', 'Legumes', 'Atualizado em', 'Frutas', 'Classificação intestinal', 'Vegetais verdes'];
const MEAL_RULES_HEADERS = ['Bebê', 'Regras (JSON)', 'Atualizado em'];

const PUMPING_HEADERS = [
  'Recebido em', 'ID', 'Bebê', 'Idade (meses)', 'Horário', 'Peito', 'Quantidade (ml)', 'Observação'
];

const PUMPING_USE_HEADERS = [
  'Recebido em', 'ID', 'Bebê', 'Horário do uso', 'Quantidade usada (ml)'
];

const PUMPING_MERGE_HEADERS = [
  'Recebido em', 'ID', 'Pote origem', 'Pote destino', 'Unificado em'
];

const PUMPING_DISCARD_HEADERS = [
  'Recebido em', 'ID', 'Descartado em', 'Ordenhas descartadas', 'Quantidade (ml)'
];

const PUMPING_PLAN_HEADERS = [
  'Chave', 'Ativa', 'Usar em', 'Horas a cobrir', 'Ml por mamada', 'Estoque inicial (ml)', 'Peito preferido', 'Iniciada em', 'Atualizada em'
];

const DIAPER_HEADERS = [
  'Recebido em',
  'ID',
  'Bebê',
  'Idade (meses)',
  'Horário',
  'Tipo',
  'Teve cocô',
  'Inicio do dia'
];

const TUMMY_TIME_HEADERS = [
  'Recebido em',
  'ID',
  'Bebê',
  'Idade (meses)',
  'Horário',
  'Duração (min)',
  'Inicio do dia'
];

const SLEEP_DIARY_HEADERS = [
  'Recebido em',
  'ID da soneca',
  'Bebê',
  'Idade (meses)',
  'Data',
  'Soneca nº',
  'Início',
  'Fim',
  'Duração (min)',
  'Onde terminou',
  'Humor ao acordar',
  'Tempo para dormir (min)',
  'Tipo de ajuda',
  'Mamada antes da soneca',
  'Usou chupeta',
  'Acordou quando caiu',
  'Tempo acordada antes da soneca',
  'Janela de sono usada'
];

const ACTIVE_SESSION_HEADERS = [
  'Chave',
  'ID',
  'Tipo',
  'Bebê',
  'Idade (meses)',
  'Início',
  'Acordou em',
  'Despertares',
  'Pausa soneca (min)',
  'Meta soneca (min)',
  'Atualizado em'
];

function doGet(e) {
  const token = e && e.parameter ? e.parameter.token : '';

  if (SHARED_TOKEN && token && token !== SHARED_TOKEN) {
    return jsonResponse({ ok: false, error: 'Token inválido.' });
  }

  if (e && e.parameter && e.parameter.action === 'list') {
    return jsonResponse(listRows(getSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'listFeedings') {
    return jsonResponse(listFeedingRows(getFeedingSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'listMeals') {
    return jsonResponse(listMealRows(getMealSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'weeklyIngredients') {
    if (SHARED_TOKEN && token !== SHARED_TOKEN) return jsonResponse({ ok: false, error: 'Token inválido.' });
    return jsonResponse(getWeeklyIngredients(getWeeklyIngredientsSheet(), e.parameter.weekStart, e.parameter.babyName));
  }

  if (e && e.parameter && e.parameter.action === 'mealRules') {
    if (SHARED_TOKEN && token !== SHARED_TOKEN) return jsonResponse({ ok: false, error: 'Token inválido.' });
    return jsonResponse(getMealRules(getMealRulesSheet(), e.parameter.babyName));
  }

  if (e && e.parameter && e.parameter.action === 'listPumpings') {
    const response = listPumpingRows(getPumpingSheet());
    response.plan = getPumpingPlan(getPumpingPlanSheet());
    response.uses = listPumpingUseRows(getPumpingUseSheet()).records;
    response.merges = listPumpingMergeRows(getPumpingMergeSheet()).records;
    response.discards = listPumpingDiscardRows(getPumpingDiscardSheet()).records;
    return jsonResponse(response);
  }

  if (e && e.parameter && e.parameter.action === 'listDiapers') {
    return jsonResponse(listDiaperRows(getDiaperSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'listMedications') {
    if (SHARED_TOKEN && token !== SHARED_TOKEN) return jsonResponse({ ok: false, error: 'Token inválido.' });
    return jsonResponse(listMedications(getMedicationPlanSheet(), getMedicationDoseSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'listTummyTimes') {
    return jsonResponse(listTummyTimeRows(getTummyTimeSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'listSleepDiary') {
    return jsonResponse(listSleepDiaryRows(getSleepDiarySheet()));
  }

  if (e && e.parameter && e.parameter.action === 'listSleepSignals') {
    return jsonResponse(listSleepSignalRows(getSleepSignalSheet()));
  }

  if (e && e.parameter && e.parameter.action === 'getActiveSession') {
    return jsonResponse(getActiveSession(getActiveSessionSheet()));
  }

  return jsonResponse({
    ok: true,
    message: 'Endpoint da PWA de sonecas ativo.'
  });
}

function doPost(e) {
  try {
    const payload = parsePayload(e);

    if (SHARED_TOKEN && payload.token !== SHARED_TOKEN) {
      return jsonResponse({ ok: false, error: 'Token inválido.' });
    }

    const sheet = getSheet();

    if (payload.action === 'delete') {
      return jsonResponse(deleteNapRow(sheet, payload.id));
    }

    if (payload.action === 'deleteFeeding') {
      return jsonResponse(deleteRowById(getFeedingSheet(), payload.id));
    }

    if (payload.action === 'deleteMeal') {
      return jsonResponse(deleteRowById(getMealSheet(), payload.id));
    }

    if (payload.action === 'deletePumping') {
      return jsonResponse(deleteRowById(getPumpingSheet(), payload.id));
    }

    if (payload.action === 'deletePumpingUse') {
      return jsonResponse(deleteRowById(getPumpingUseSheet(), payload.id));
    }

    if (payload.action === 'deleteDiaper') {
      return jsonResponse(deleteRowById(getDiaperSheet(), payload.id));
    }

    if (payload.action === 'saveMedications') {
      return jsonResponse(saveMedications(getMedicationPlanSheet(), getMedicationDoseSheet(), payload));
    }

    if (payload.action === 'deleteTummyTime') {
      return jsonResponse(deleteRowById(getTummyTimeSheet(), payload.id));
    }

    if (payload.action === 'appendFeeding') {
      return jsonResponse(appendMissingFeedingRows(getFeedingSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendFeedings') {
      return jsonResponse(appendMissingFeedingRows(getFeedingSheet(), payload.records || []));
    }

    if (payload.action === 'appendMeal') {
      return jsonResponse(appendMissingMealRows(getMealSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendMeals') {
      return jsonResponse(appendMissingMealRows(getMealSheet(), payload.records || []));
    }

    if (payload.action === 'saveWeeklyIngredients') {
      return jsonResponse(saveWeeklyIngredients(getWeeklyIngredientsSheet(), payload));
    }

    if (payload.action === 'saveMealRules') {
      return jsonResponse(saveMealRules(getMealRulesSheet(), payload));
    }

    if (payload.action === 'appendPumping') {
      return jsonResponse(appendMissingPumpingRows(getPumpingSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendPumpings') {
      return jsonResponse(appendMissingPumpingRows(getPumpingSheet(), payload.records || []));
    }

    if (payload.action === 'appendPumpingUse') {
      return jsonResponse(appendMissingPumpingUseRows(getPumpingUseSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendPumpingUses') {
      return jsonResponse(appendMissingPumpingUseRows(getPumpingUseSheet(), payload.records || []));
    }

    if (payload.action === 'appendPumpingMerge') {
      return jsonResponse(appendMissingPumpingMergeRows(getPumpingMergeSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendPumpingMerges') {
      return jsonResponse(appendMissingPumpingMergeRows(getPumpingMergeSheet(), payload.records || []));
    }

    if (payload.action === 'appendPumpingDiscard') {
      return jsonResponse(appendMissingPumpingDiscardRows(getPumpingDiscardSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendPumpingDiscards') {
      return jsonResponse(appendMissingPumpingDiscardRows(getPumpingDiscardSheet(), payload.records || []));
    }

    if (payload.action === 'setPumpingPlan') {
      return jsonResponse(setPumpingPlan(getPumpingPlanSheet(), payload));
    }

    if (payload.action === 'appendDiaper') {
      return jsonResponse(appendMissingDiaperRows(getDiaperSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendDiapers') {
      return jsonResponse(appendMissingDiaperRows(getDiaperSheet(), payload.records || []));
    }

    if (payload.action === 'appendTummyTime') {
      return jsonResponse(appendMissingTummyTimeRows(getTummyTimeSheet(), [payload]));
    }

    if (payload.action === 'bulkAppendTummyTimes') {
      return jsonResponse(appendMissingTummyTimeRows(getTummyTimeSheet(), payload.records || []));
    }

    if (payload.action === 'upsertSleepDiary') {
      return jsonResponse(upsertSleepDiaryRows(getSleepDiarySheet(), [payload]));
    }

    if (payload.action === 'bulkUpsertSleepDiary') {
      return jsonResponse(upsertSleepDiaryRows(getSleepDiarySheet(), payload.records || []));
    }

    if (payload.action === 'bulkAppendSleepSignals') {
      return jsonResponse(appendMissingSleepSignalRows(getSleepSignalSheet(), payload.records || []));
    }

    if (payload.action === 'setActiveSession') {
      return jsonResponse(setActiveSession(getActiveSessionSheet(), payload));
    }

    if (payload.action === 'completeActiveSession') {
      const result = appendMissingRows(sheet, [payload]);
      if (result.ok) {
        result.activeSession = clearActiveSession(getActiveSessionSheet(), payload.id);
      }
      return jsonResponse(result);
    }

    if (payload.action === 'clearActiveSession') {
      return jsonResponse(clearActiveSession(getActiveSessionSheet(), payload.id));
    }

    if (payload.action === 'bulkAppend') {
      return jsonResponse(appendMissingRows(sheet, payload.records || []));
    }

    if (payload.action === 'upsertNap' || payload.action === 'bulkUpsertNaps') {
      return jsonResponse(upsertNapRows(sheet,
        payload.action === 'upsertNap' ? [payload] : (payload.records || [])));
    }

    return jsonResponse(appendMissingRows(sheet, [payload]));
  } catch (error) {
    return jsonResponse({
      ok: false,
      error: error.message
    });
  }
}

function parsePayload(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error('Requisição vazia.');
  }
  return JSON.parse(e.postData.contents);
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureHeaders(sheet);
  }

  return sheet;
}

function getFeedingSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(FEEDINGS_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(FEEDINGS_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(FEEDING_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, FEEDING_HEADERS);
  }

  return sheet;
}

function getMealSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(MEALS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(MEALS_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(MEAL_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, MEAL_HEADERS);
  }
  return sheet;
}

function getWeeklyIngredientsSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(WEEKLY_INGREDIENTS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(WEEKLY_INGREDIENTS_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(WEEKLY_INGREDIENTS_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, WEEKLY_INGREDIENTS_HEADERS);
  }
  return sheet;
}

function getMealRulesSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(MEAL_RULES_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(MEAL_RULES_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(MEAL_RULES_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, MEAL_RULES_HEADERS);
  }
  return sheet;
}

function mealRulesRow(sheet, babyName) {
  const count = sheet.getLastRow() - 1;
  if (count < 1) return { rowNumber: 0, values: null };
  const rows = sheet.getRange(2, 1, count, MEAL_RULES_HEADERS.length).getValues();
  const index = rows.findIndex((row) => String(row[0]).toLowerCase() === babyName.toLowerCase());
  return index < 0 ? { rowNumber: 0, values: null } : { rowNumber: index + 2, values: rows[index] };
}

function getMealRules(sheet, babyName) {
  const baby = String(babyName || '').trim() || 'Bebê';
  const found = mealRulesRow(sheet, baby);
  if (!found.values) return { ok: true, rules: null };
  try {
    return { ok: true, rules: { ...JSON.parse(String(found.values[1] || '{}')), updatedAt: String(found.values[2] || '') } };
  } catch (error) {
    return { ok: false, error: 'Regras salvas inválidas.' };
  }
}

function saveMealRules(sheet, payload) {
  const baby = String(payload.babyName || '').trim() || 'Bebê';
  if (baby.length > 80) return { ok: false, error: 'Nome inválido.' };
  const rules = payload.rules || {};
  const restrictedFoods = rules.restrictedFoods === undefined ? [] : rules.restrictedFoods;
  const types = ['morningSnack', 'lunch', 'afternoonSnack', 'dinner'];
  const groups = ['vegetables', 'proteins', 'greens', 'grains', 'beans', 'fruits'];
  if (!rules.activeTypes || !rules.counts || types.some((type) => typeof rules.activeTypes[type] !== 'boolean')
    || groups.some((group) => !Number.isInteger(rules.counts[group]) || rules.counts[group] < 0 || rules.counts[group] > 5)
    || typeof rules.rotateEffects !== 'boolean' || !['loosen', 'bind'].includes(rules.mondayEffect)
    || !Array.isArray(restrictedFoods) || restrictedFoods.length > 20
    || restrictedFoods.some((food) => typeof food !== 'string' || !food.trim() || food.length > 50)) {
    return { ok: false, error: 'Regras inválidas.' };
  }
  const stored = {
    activeTypes: Object.fromEntries(types.map((type) => [type, rules.activeTypes[type]])),
    counts: Object.fromEntries(groups.map((group) => [group, rules.counts[group]])),
    rotateEffects: rules.rotateEffects,
    mondayEffect: rules.mondayEffect,
    restrictedFoods: restrictedFoods.map((food) => food.trim())
  };
  const row = [baby, JSON.stringify(stored), new Date().toISOString()];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const found = mealRulesRow(sheet, baby);
    if (found.rowNumber) sheet.getRange(found.rowNumber, 1, 1, row.length).setValues([row]);
    else sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return getMealRules(sheet, baby);
}

function weeklyIngredientsRow(sheet, weekStart, babyName) {
  const count = sheet.getLastRow() - 1;
  if (count < 1) return { rowNumber: 0, values: null };
  const rows = sheet.getRange(2, 1, count, WEEKLY_INGREDIENTS_HEADERS.length).getValues();
  const index = rows.findIndex((row) => [weekStart, `W${weekStart}`].includes(String(row[0])) && String(row[1]).toLowerCase() === babyName.toLowerCase());
  return index < 0 ? { rowNumber: 0, values: null } : { rowNumber: index + 2, values: rows[index] };
}

function getWeeklyIngredients(sheet, weekStart, babyName) {
  const week = String(weekStart || '').trim();
  const baby = String(babyName || '').trim() || 'Bebê';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week)) return { ok: false, error: 'Semana inválida.' };
  const found = weeklyIngredientsRow(sheet, week, baby);
  if (!found.values) return { ok: true, plan: null };
  const row = found.values;
  return { ok: true, plan: {
    weekStart: week, babyName: baby,
    proteins: String(row[2] || '').split('\n').filter(Boolean),
    grains: String(row[3] || '').split('\n').filter(Boolean),
    beans: String(row[4] || '').split('\n').filter(Boolean),
    vegetables: String(row[5] || '').split('\n').filter(Boolean),
    updatedAt: String(row[6] || ''),
    fruits: String(row[7] || '').split('\n').filter(Boolean),
    effects: parseWeeklyIngredientEffects(row[8]),
    greens: String(row[9] || '').split('\n').filter(Boolean)
  } };
}

function parseWeeklyIngredientEffects(value) {
  try {
    const parsed = JSON.parse(String(value || '{}'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const effects = {};
    Object.keys(parsed).forEach((key) => {
      if (key.length <= 50 && ['bind', 'loosen', 'neutral'].includes(parsed[key])) effects[key] = parsed[key];
    });
    return effects;
  } catch (error) {
    return {};
  }
}

function saveWeeklyIngredients(sheet, payload) {
  const week = String(payload.weekStart || '').trim();
  const baby = String(payload.babyName || '').trim() || 'Bebê';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || baby.length > 80)
    return { ok: false, error: 'Semana ou nome inválido.' };
  const groups = ['proteins', 'grains', 'beans', 'vegetables', 'fruits', 'greens'].map((key) => {
    const items = Array.isArray(payload[key]) ? payload[key] : [];
    if (items.length > 20 || items.some((item) => typeof item !== 'string' || !item.trim() || item.trim().length > 50))
      throw new Error('Cada grupo aceita até 20 ingredientes de até 50 caracteres.');
    return items.map((item) => item.trim()).join('\n');
  });
  const effects = parseWeeklyIngredientEffects(JSON.stringify(payload.effects || {}));
  const updatedAt = new Date().toISOString();
  // O prefixo evita que o Sheets converta a chave da semana em data automaticamente.
  const row = [`W${week}`, baby, ...groups.slice(0, 4), updatedAt, groups[4], JSON.stringify(effects), groups[5]];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const found = weeklyIngredientsRow(sheet, week, baby);
    if (found.rowNumber) sheet.getRange(found.rowNumber, 1, 1, row.length).setValues([row]);
    else sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return getWeeklyIngredients(sheet, week, baby);
}

function getPumpingSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(PUMPINGS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(PUMPINGS_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PUMPING_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, PUMPING_HEADERS);
  }
  return sheet;
}

function getPumpingUseSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(PUMPING_USES_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(PUMPING_USES_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PUMPING_USE_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, PUMPING_USE_HEADERS);
  }
  return sheet;
}

function getPumpingMergeSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(PUMPING_MERGES_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(PUMPING_MERGES_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PUMPING_MERGE_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, PUMPING_MERGE_HEADERS);
  }
  return sheet;
}

function getPumpingDiscardSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(PUMPING_DISCARDS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(PUMPING_DISCARDS_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PUMPING_DISCARD_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, PUMPING_DISCARD_HEADERS);
  }
  return sheet;
}

function getPumpingPlanSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(PUMPING_PLAN_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(PUMPING_PLAN_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(PUMPING_PLAN_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, PUMPING_PLAN_HEADERS);
  }
  return sheet;
}

function getDiaperSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(DIAPERS_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(DIAPERS_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(DIAPER_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, DIAPER_HEADERS);
  }

  return sheet;
}

function getMedicationPlanSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(MEDICATION_PLANS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(MEDICATION_PLANS_SHEET_NAME);
  if (sheet.getLastRow() === 0) { sheet.appendRow(MEDICATION_PLAN_HEADERS); sheet.setFrozenRows(1); }
  else ensureSpecificHeaders(sheet, MEDICATION_PLAN_HEADERS);
  return sheet;
}

function getMedicationDoseSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(MEDICATION_DOSES_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(MEDICATION_DOSES_SHEET_NAME);
  if (sheet.getLastRow() === 0) { sheet.appendRow(MEDICATION_DOSE_HEADERS); sheet.setFrozenRows(1); }
  else ensureSpecificHeaders(sheet, MEDICATION_DOSE_HEADERS);
  return sheet;
}

function listMedications(planSheet, doseSheet) {
  const planValues = planSheet.getLastRow() < 2 ? [] : planSheet.getRange(2, 1, planSheet.getLastRow() - 1, MEDICATION_PLAN_HEADERS.length).getValues();
  const doseValues = doseSheet.getLastRow() < 2 ? [] : doseSheet.getRange(2, 1, doseSheet.getLastRow() - 1, MEDICATION_DOSE_HEADERS.length).getValues();
  return {
    ok: true,
    plans: planValues.filter((row) => row[1]).map((row) => ({
      id: String(row[1]), name: String(row[2] || ''), amount: String(row[3] || ''), note: String(row[4] || ''),
      scheduleType: String(row[5] || 'fixed'), time: toTimeString(row[6]),
      startDate: medicationDateString(row[7]), endDate: medicationDateString(row[8]),
      active: row[9] !== false && String(row[9]).toLowerCase() !== 'false', updatedAt: toIsoString(row[10])
    })),
    doses: doseValues.filter((row) => row[1]).map((row) => ({
      id: String(row[1]), planId: String(row[2] || ''), name: String(row[3] || ''), amount: String(row[4] || ''), at: toDateTimeString(row[5])
    }))
  };
}

function medicationDateString(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]') return Utilities.formatDate(value, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(value).slice(0, 10);
}

function saveMedications(planSheet, doseSheet, payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const planRows = getExistingIdRows(planSheet);
    const doseIds = getExistingIds(doseSheet);
    const savedPlans = [];
    const savedDoses = [];
    (payload.plans || []).forEach((plan) => {
      const id = String(plan.id || '');
      if (!id || !plan.name || !/^\d{4}-\d{2}-\d{2}$/.test(plan.startDate || '')) return;
      const row = [new Date(), id, String(plan.name), String(plan.amount || ''), String(plan.note || ''), plan.scheduleType === 'routine' ? 'routine' : 'fixed', String(plan.time || ''), String(plan.startDate), String(plan.endDate || ''), plan.active !== false, String(plan.updatedAt || '')];
      const position = planRows.get(id);
      if (position) {
        const currentUpdatedAt = toIsoString(planSheet.getRange(position, 11).getValue());
        if (currentUpdatedAt <= row[10]) planSheet.getRange(position, 1, 1, row.length).setValues([row]);
      } else {
        const nextRow = planSheet.getLastRow() + 1;
        planSheet.getRange(nextRow, 1, 1, row.length).setValues([row]);
        planRows.set(id, nextRow);
      }
      savedPlans.push(id);
    });
    (payload.doses || []).forEach((dose) => {
      const id = String(dose.id || '');
      if (!id || !dose.planId || !dose.at) return;
      if (!doseIds.has(id)) {
        doseSheet.appendRow([new Date(), id, String(dose.planId), String(dose.name || ''), String(dose.amount || ''), toDateTimeString(dose.at)]);
        doseIds.add(id);
      }
      savedDoses.push(id);
    });
    return { ok: true, savedPlans: savedPlans, savedDoses: savedDoses };
  } finally { lock.releaseLock(); }
}

function getTummyTimeSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(TUMMY_TIMES_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(TUMMY_TIMES_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(TUMMY_TIME_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, TUMMY_TIME_HEADERS);
  }

  return sheet;
}

function getSleepDiarySheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SLEEP_DIARY_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SLEEP_DIARY_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SLEEP_DIARY_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, SLEEP_DIARY_HEADERS);
  }

  return sheet;
}

function getSleepSignalSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SLEEP_SIGNALS_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SLEEP_SIGNALS_SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SLEEP_SIGNALS_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, SLEEP_SIGNALS_HEADERS);
  }
  return sheet;
}

function listSleepSignalRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, records: [] };
  const records = sheet.getRange(2, 1, lastRow - 1, SLEEP_SIGNALS_HEADERS.length).getValues()
    .filter((row) => row[1])
    .map((row) => {
      let signals = [];
      try { signals = JSON.parse(row[4] || '[]'); } catch (_) { signals = []; }
      return { id: String(row[1]), babyName: String(row[2] || ''), at: toIsoString(row[3]),
        signals: Array.isArray(signals) ? signals : [], other: String(row[5] || ''), response: String(row[6] || '') };
    });
  return { ok: true, records: records };
}

function appendMissingSleepSignalRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const inserted = [];
  const skipped = [];
  const rows = [];
  records.forEach((record) => {
    const id = String(record.id || '');
    if (!id || existingIds.has(id)) { skipped.push(id); return; }
    const at = new Date(record.at);
    if (isNaN(at.getTime())) { skipped.push(id); return; }
    existingIds.add(id);
    inserted.push(id);
    rows.push([new Date(), id, String(record.babyName || ''), at,
      JSON.stringify(Array.isArray(record.signals) ? record.signals : []), String(record.other || ''), String(record.response || '')]);
  });
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, SLEEP_SIGNALS_HEADERS.length).setValues(rows);
  return { ok: true, inserted: inserted, skipped: skipped };
}

function getActiveSessionSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(ACTIVE_SESSION_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(ACTIVE_SESSION_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(ACTIVE_SESSION_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    ensureSpecificHeaders(sheet, ACTIVE_SESSION_HEADERS);
  }

  return sheet;
}

function ensureHeaders(sheet) {
  ensureSpecificHeaders(sheet, HEADERS);
}

function ensureSpecificHeaders(sheet, headers) {
  const width = Math.max(sheet.getLastColumn(), headers.length);
  const currentHeaders = sheet.getRange(1, 1, 1, width).getValues()[0];

  headers.forEach((header, index) => {
    if (currentHeaders[index] !== header) {
      sheet.getRange(1, index + 1).setValue(header);
    }
  });
}

function deleteNapRow(sheet, id) {
  return deleteRowById(sheet, id);
}

function deleteRowById(sheet, id) {
  if (!id) {
    return { ok: false, error: 'ID ausente.' };
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return { ok: true, deleted: false };
  }

  const values = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  for (let index = 0; index < values.length; index += 1) {
    if (String(values[index][0]) === String(id)) {
      sheet.deleteRow(index + 2);
      return { ok: true, deleted: true };
    }
  }

  return { ok: true, deleted: false };
}

function appendMissingRows(sheet, records) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const existingIds = getExistingIds(sheet);
    const rows = [];
    const inserted = [];
    const skipped = [];

    records.forEach((record) => {
      const id = String(record.id || '');
      if (!id || existingIds.has(id)) {
        skipped.push(id);
        return;
      }

      existingIds.add(id);
      inserted.push(id);
      rows.push(toSheetRow(record));
    });

    if (rows.length) {
      sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
      SpreadsheetApp.flush();
    }

    return { ok: true, inserted: inserted, skipped: skipped };
  } finally {
    lock.releaseLock();
  }
}

function upsertNapRows(sheet, records) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const lastRow = sheet.getLastRow();
    const ids = lastRow < 2 ? [] : sheet.getRange(2, 2, lastRow - 1, 1).getValues();
    const rowNumbersById = new Map();
    ids.forEach((row, index) => {
      const id = String(row[0] || '');
      if (!id) return;
      if (!rowNumbersById.has(id)) rowNumbersById.set(id, []);
      rowNumbersById.get(id).push(index + 2);
    });

    const inserted = [];
    const updated = [];
    const skipped = [];
    records.forEach((record) => {
      const id = String(record.id || '');
      if (!id) {
        skipped.push(id);
        return;
      }
      const row = toSheetRow(record);
      const existing = rowNumbersById.get(id);
      if (existing?.length) {
        existing.forEach((rowNumber) => sheet.getRange(rowNumber, 1, 1, HEADERS.length).setValues([row]));
        updated.push(id);
      } else {
        const rowNumber = sheet.getLastRow() + 1;
        sheet.getRange(rowNumber, 1, 1, HEADERS.length).setValues([row]);
        rowNumbersById.set(id, [rowNumber]);
        inserted.push(id);
      }
    });
    return { ok: true, upsertSupported: true, inserted, updated, skipped };
  } finally {
    lock.releaseLock();
  }
}

function appendMissingFeedingRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];

  records.forEach((record) => {
    const id = String(record.id || '');
    if (!id || existingIds.has(id)) {
      skipped.push(id);
      return;
    }

    existingIds.add(id);
    inserted.push(id);
    rows.push(toFeedingSheetRow(record));
  });

  if (rows.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, FEEDING_HEADERS.length).setValues(rows);
  }

  return {
    ok: true,
    inserted: inserted,
    skipped: skipped
  };
}

function appendMissingDiaperRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];

  records.forEach((record) => {
    const id = String(record.id || '');
    if (!id || existingIds.has(id)) {
      skipped.push(id);
      return;
    }

    existingIds.add(id);
    inserted.push(id);
    rows.push(toDiaperSheetRow(record));
  });

  if (rows.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, DIAPER_HEADERS.length).setValues(rows);
  }

  return {
    ok: true,
    inserted: inserted,
    skipped: skipped
  };
}

function appendMissingTummyTimeRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];

  records.forEach((record) => {
    const id = String(record.id || '');
    if (!id || existingIds.has(id)) {
      skipped.push(id);
      return;
    }

    existingIds.add(id);
    inserted.push(id);
    rows.push(toTummyTimeSheetRow(record));
  });

  if (rows.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, TUMMY_TIME_HEADERS.length).setValues(rows);
  }

  return {
    ok: true,
    inserted: inserted,
    skipped: skipped
  };
}

function upsertSleepDiaryRows(sheet, records) {
  const existingRows = getExistingIdRows(sheet);
  const inserted = [];
  const updated = [];
  const skipped = [];

  records.forEach((record) => {
    const id = String(record.napId || record.id || '');
    if (!id) {
      skipped.push(id);
      return;
    }

    const row = toSleepDiarySheetRow(record);
    if (existingRows.has(id)) {
      sheet.getRange(existingRows.get(id), 1, 1, SLEEP_DIARY_HEADERS.length).setValues([row]);
      updated.push(id);
      return;
    }

    sheet.getRange(sheet.getLastRow() + 1, 1, 1, SLEEP_DIARY_HEADERS.length).setValues([row]);
    existingRows.set(id, sheet.getLastRow());
    inserted.push(id);
  });

  return {
    ok: true,
    inserted: inserted,
    updated: updated,
    skipped: skipped
  };
}

function setActiveSession(sheet, payload) {
  if (!payload.id || !payload.type || !payload.start) {
    return { ok: false, activeSessionSupported: true, error: 'Sessão ativa incompleta.' };
  }

  const sessionType = payload.type === 'night' ? 'night' : payload.type === 'routine' ? 'routine' : 'nap';

  if (sessionType !== 'routine' && completedRecordExists(payload.id)) {
    const currentId = sheet.getLastRow() >= 2
      ? String(sheet.getRange(2, 2).getValue() || '')
      : '';
    if (currentId === String(payload.id)) {
      clearActiveSession(sheet, payload.id);
    }
    return {
      ok: true,
      activeSessionSupported: true,
      session: null,
      rejectedCompleted: true,
      id: String(payload.id)
    };
  }

  const storedKey = sheet.getLastRow() >= 2
    ? String(sheet.getRange(2, 1).getValue() || '')
    : '';
  const storedId = sheet.getLastRow() >= 2
    ? String(sheet.getRange(2, 2).getValue() || '')
    : '';
  if (storedKey === 'closed' && storedId === String(payload.id) && !payload.allowReopen) {
    return {
      ok: true,
      activeSessionSupported: true,
      session: null,
      rejectedClosed: true,
      id: String(payload.id)
    };
  }

  const currentRow = sheet.getLastRow() >= 2
    ? sheet.getRange(2, 1, 1, ACTIVE_SESSION_HEADERS.length).getValues()[0]
    : null;
  const currentSession = currentRow && String(currentRow[0] || '') === 'active'
    ? activeSessionRowToObject(currentRow)
    : null;
  const sameNightSession = currentSession
    && currentSession.id === String(payload.id)
    && currentSession.type === 'night'
    && payload.type === 'night';
  const awakenings = sameNightSession
    ? mergeAwakenings(currentSession.awakenings || [], payload.awakenings || [])
    : (payload.awakenings || []);
  const nightAwakeStart = validNightAwakeStart(payload.nightAwakeStart, awakenings);

  const row = [
    'active',
    String(payload.id),
    sessionType,
    payload.babyName || '',
    payload.babyAge || '',
    toDateTimeString(payload.start),
    nightAwakeStart,
    JSON.stringify(awakenings),
    sessionType === 'nap' ? activeNapAwakeMinutes(payload.napAwakeMinutes) : '',
    sessionType === 'nap' ? activeNapGoalDuration(payload.napGoalDuration) : '',
    new Date()
  ];

  if (sheet.getLastRow() < 2) {
    sheet.getRange(2, 1, 1, ACTIVE_SESSION_HEADERS.length).setValues([row]);
  } else {
    sheet.getRange(2, 1, 1, ACTIVE_SESSION_HEADERS.length).setValues([row]);
  }

  return { ok: true, activeSessionSupported: true, session: activeSessionRowToObject(row) };
}

function getActiveSession(sheet) {
  if (sheet.getLastRow() < 2) {
    return { ok: true, activeSessionSupported: true, session: null };
  }

  const row = sheet.getRange(2, 1, 1, ACTIVE_SESSION_HEADERS.length).getValues()[0];
  if (String(row[0] || '') !== 'active' || !row[1] || !row[5]) {
    return { ok: true, activeSessionSupported: true, session: null };
  }

  const session = activeSessionRowToObject(row);
  const completedAt = session.type === 'routine' ? null : completedRecordTimestamp(session.id);
  const activeUpdatedAt = new Date(session.updatedAt || '');
  const completedAfterActive = completedAt
    && (Number.isNaN(activeUpdatedAt.getTime()) || completedAt >= activeUpdatedAt);
  if (completedAfterActive) {
    clearActiveSession(sheet, session.id);
    return { ok: true, activeSessionSupported: true, session: null, clearedCompleted: true };
  }

  if (isStaleActiveSession(session)) {
    clearActiveSession(sheet, session.id);
    return { ok: true, activeSessionSupported: true, session: null, clearedStale: true };
  }

  return { ok: true, activeSessionSupported: true, session: session };
}

function clearActiveSession(sheet, id) {
  if (sheet.getLastRow() < 2) {
    return { ok: true, activeSessionSupported: true, cleared: false };
  }

  const currentId = String(sheet.getRange(2, 2).getValue() || '');
  if (id && currentId && String(id) !== currentId) {
    return { ok: true, activeSessionSupported: true, cleared: false, currentId: currentId };
  }

  const closedId = String(id || currentId || '');
  const row = new Array(ACTIVE_SESSION_HEADERS.length).fill('');
  row[0] = 'closed';
  row[1] = closedId;
  row[10] = new Date();
  sheet.getRange(2, 1, 1, ACTIVE_SESSION_HEADERS.length).setValues([row]);
  return { ok: true, activeSessionSupported: true, cleared: true };
}

function appendMissingMealRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];
  records.forEach((record) => {
    const id = String(record.id || '');
    if (!id || existingIds.has(id)) {
      skipped.push(id);
      return;
    }
    existingIds.add(id);
    inserted.push(id);
    const mealType = ['morningSnack', 'lunch', 'afternoonSnack', 'dinner'].includes(record.mealType) ? record.mealType : '';
    rows.push([new Date(), id, record.babyName || '', toDateTimeString(record.at), record.food || '', Boolean(record.water), mealType]);
  });
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, MEAL_HEADERS.length).setValues(rows);
  return { ok: true, inserted, skipped };
}

function appendMissingPumpingRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];
  records.forEach(function(record) {
    const id = String(record.id || '');
    if (!id || existingIds.has(id)) { skipped.push(id); return; }
    existingIds.add(id);
    inserted.push(id);
    rows.push(toPumpingSheetRow(record));
  });
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, PUMPING_HEADERS.length).setValues(rows);
  return { ok: true, inserted: inserted, skipped: skipped };
}

function appendMissingPumpingUseRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];
  records.forEach(function(record) {
    const id = String(record.id || '');
    const amount = Math.round(Number(record.amountMl) || 0);
    if (!id || amount < 1) { skipped.push(id); return; }
    if (existingIds.has(id)) { skipped.push(id); return; }
    existingIds.add(id);
    inserted.push(id);
    rows.push([new Date(), id, record.babyName || '', toDateTimeString(record.at), amount]);
  });
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, PUMPING_USE_HEADERS.length).setValues(rows);
  return { ok: true, inserted: inserted, skipped: skipped };
}

function appendMissingPumpingMergeRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];
  records.forEach(function(record) {
    const id = String(record.id || '');
    const sourceId = String(record.sourceId || '');
    const targetId = String(record.targetId || '');
    if (!id || !sourceId || !targetId || sourceId === targetId) { skipped.push(id); return; }
    if (existingIds.has(id)) { skipped.push(id); return; }
    existingIds.add(id);
    inserted.push(id);
    rows.push([new Date(), id, sourceId, targetId, toDateTimeString(record.at)]);
  });
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, PUMPING_MERGE_HEADERS.length).setValues(rows);
  return { ok: true, inserted: inserted, skipped: skipped };
}

function appendMissingPumpingDiscardRows(sheet, records) {
  const existingIds = getExistingIds(sheet);
  const rows = [];
  const inserted = [];
  const skipped = [];
  records.forEach(function(record) {
    const id = String(record.id || '');
    const sourceIds = Array.isArray(record.sourceIds) ? record.sourceIds.map(String).filter(Boolean) : [];
    const amount = Math.round(Number(record.amountMl) || 0);
    if (!id || !sourceIds.length || amount < 1) { skipped.push(id); return; }
    if (existingIds.has(id)) { skipped.push(id); return; }
    existingIds.add(id);
    inserted.push(id);
    rows.push([new Date(), id, toDateTimeString(record.at), JSON.stringify(sourceIds), amount]);
  });
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, PUMPING_DISCARD_HEADERS.length).setValues(rows);
  return { ok: true, inserted: inserted, skipped: skipped };
}

function setPumpingPlan(sheet, payload) {
  const row = [
    'current', payload.active ? 'Sim' : 'Não', toDateTimeString(payload.targetAt), Number(payload.coverageHours || 8),
    Number(payload.mlPerFeeding || 150), Number(payload.initialStoredMl || 0), payload.preferredSide || 'left',
    toDateTimeString(payload.startedAt), new Date()
  ];
  sheet.getRange(2, 1, 1, PUMPING_PLAN_HEADERS.length).setValues([row]);
  return { ok: true, plan: getPumpingPlan(sheet) };
}

function getPumpingPlan(sheet) {
  if (sheet.getLastRow() < 2) return null;
  const row = sheet.getRange(2, 1, 1, PUMPING_PLAN_HEADERS.length).getValues()[0];
  if (String(row[0] || '') !== 'current') return null;
  return {
    active: String(row[1] || '').toLowerCase() === 'sim' || row[1] === true,
    targetAt: toDateTimeString(row[2]), coverageHours: Number(row[3] || 8), mlPerFeeding: Number(row[4] || 150),
    initialStoredMl: Number(row[5] || 0), preferredSide: row[6] || 'left', startedAt: toDateTimeString(row[7]), updatedAt: toIsoString(row[8])
  };
}

function activeSessionRowToObject(row) {
  return {
    id: String(row[1] || ''),
    type: row[2] === 'night' ? 'night' : row[2] === 'routine' ? 'routine' : 'nap',
    babyName: row[3] || '',
    babyAge: row[4] || '',
    start: toDateTimeString(row[5]),
    nightAwakeStart: toDateTimeString(row[6]),
    awakenings: parseAwakenings(row[7]),
    napAwakeMinutes: activeNapAwakeMinutes(row[8]),
    napGoalDuration: activeNapGoalDuration(row[9]),
    updatedAt: toIsoString(row[10] || row[9] || row[8])
  };
}

function activeNapAwakeMinutes(value) {
  if (Object.prototype.toString.call(value) === '[object Date]') return 0;
  const minutes = Math.max(0, Math.round(Number(value) || 0));
  return Math.min(minutes, 240);
}

function parseAwakenings(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  const text = String(value);
  try {
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return parseAwakeningsLoose(text);
  }
}

function mergeAwakenings() {
  const byRange = {};
  Array.prototype.slice.call(arguments).forEach(function(group) {
    parseAwakenings(group).forEach(function(item) {
      const start = toDateTimeString(item.start);
      const end = toDateTimeString(item.end);
      if (!start || !end || new Date(end) <= new Date(start)) return;
      byRange[start + '|' + end] = { start: start, end: end };
    });
  });

  return Object.keys(byRange)
    .sort()
    .map(function(key) { return byRange[key]; });
}

function validNightAwakeStart(value, awakenings) {
  const start = toDateTimeString(value);
  if (!start) return '';
  const latestEnd = latestAwakeningEnd(awakenings);
  if (latestEnd && new Date(start) <= new Date(latestEnd)) return '';
  return start;
}

function latestAwakeningEnd(awakenings) {
  return parseAwakenings(awakenings)
    .map(function(item) { return toDateTimeString(item.end); })
    .filter(function(value) { return value && !Number.isNaN(new Date(value).getTime()); })
    .sort()
    .pop() || '';
}

function parseAwakeningsLoose(text) {
  const awakenings = [];
  const pattern = /"start"\s*:\s*"([^"]+)"\s*,\s*"end"\s*:\s*"?([^"}\]]+)/g;
  let match;

  while ((match = pattern.exec(String(text || ''))) !== null) {
    const start = toDateTimeString(match[1]);
    const end = toDateTimeString(match[2]);
    if (start && end && new Date(end) > new Date(start)) {
      awakenings.push({ start: start, end: end });
    }
  }

  return awakenings;
}

function isStaleActiveSession(session) {
  const startedAt = new Date(session && session.start);
  if (Number.isNaN(startedAt.getTime())) return true;
  const age = Date.now() - startedAt.getTime();
  if (session.type === 'night') return age > ACTIVE_NIGHT_MAX_AGE_MS;
  if (session.type === 'routine') return age > ACTIVE_ROUTINE_MAX_AGE_MS;
  return age > ACTIVE_NAP_MAX_AGE_MS;
}

function completedRecordExists(id) {
  return Boolean(completedRecordTimestamp(id));
}

function activeNapGoalDuration(value) {
  if (Object.prototype.toString.call(value) === '[object Date]') return 0;
  const minutes = Math.round(Number(value) || 0);
  return minutes > 0 ? Math.min(Math.max(minutes, 10), 240) : 0;
}

function completedRecordTimestamp(id) {
  if (!id) return false;
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;

  const values = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  let latest = null;
  values.forEach(function(row) {
    if (String(row[1] || '') !== String(id)) return;
    const receivedAt = new Date(row[0]);
    if (!Number.isNaN(receivedAt.getTime()) && (!latest || receivedAt > latest)) latest = receivedAt;
  });
  return latest;
}

function getExistingIds(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return new Set();

  const values = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  return new Set(values.map((row) => String(row[0])).filter(Boolean));
}

function getExistingIdRows(sheet) {
  const lastRow = sheet.getLastRow();
  const rows = new Map();
  if (lastRow < 2) return rows;

  const values = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  values.forEach((row, index) => {
    const id = String(row[0] || '');
    if (id) rows.set(id, index + 2);
  });
  return rows;
}

function toSheetRow(payload) {
  return [
    new Date(),
    payload.id || '',
    payload.babyName || '',
    payload.babyAge || '',
    toDateTimeString(payload.start),
    toDateTimeString(payload.end),
    payload.duration || '',
    payload.mood || '',
    toTimeString(payload.lastWake),
    toTimeString(payload.bedtime),
    payload.sleep24 || '',
    payload.napCount || '',
    payload.wakeWindow || '',
    payload.nextWindow || '',
    payload.nightSuggestion || '',
    payload.note || '',
    toTimeString(payload.dayStart),
    payload.type || 'nap'
  ];
}

function toFeedingSheetRow(payload) {
  return [
    new Date(),
    payload.id || '',
    payload.babyName || '',
    payload.babyAge || '',
    toDateTimeString(payload.at),
    payload.typeLabel || payload.type || '',
    payload.sideLabel || payload.side || '',
    payload.note || '',
    toTimeString(payload.dayStart),
    Boolean(payload.pumpOtherSide)
  ];
}

function toPumpingSheetRow(payload) {
  return [new Date(), payload.id || '', payload.babyName || '', payload.babyAge || '', toDateTimeString(payload.at), pumpingSideLabel(payload.side), Math.max(1, Math.round(Number(payload.amountMl) || 0)), payload.note || ''];
}

function toDiaperSheetRow(payload) {
  return [
    new Date(),
    payload.id || '',
    payload.babyName || '',
    payload.babyAge || '',
    toDateTimeString(payload.at),
    payload.typeLabel || diaperTypeLabel(payload.type),
    payload.hasPoop || (diaperHasPoop(payload.type) ? 'Sim' : 'Não'),
    toTimeString(payload.dayStart)
  ];
}

function toTummyTimeSheetRow(payload) {
  return [
    new Date(),
    payload.id || '',
    payload.babyName || '',
    payload.babyAge || '',
    toDateTimeString(payload.at),
    Math.max(1, Math.round(Number(payload.duration) || 0)),
    toTimeString(payload.dayStart)
  ];
}

function toSleepDiarySheetRow(payload) {
  return [
    new Date(),
    payload.napId || payload.id || '',
    payload.babyName || '',
    payload.babyAge || '',
    payload.date || '',
    payload.napNumber || '',
    toDateTimeString(payload.start),
    toDateTimeString(payload.end),
    payload.duration || '',
    payload.sleepEndPlaceLabel || sleepEndPlaceLabel(payload.sleepEndPlace),
    payload.wakeMoodLabel || wakeMoodLabel(payload.wakeMood),
    payload.sleepLatency || '',
    payload.helpTypesLabel || helpTypesLabel(payload.helpTypes),
    payload.feedingBeforeNap || '',
    payload.pacifierLabel || yesNoLabel(payload.pacifier),
    payload.pacifierWakeLabel || yesNoLabel(payload.pacifierWake),
    payload.wakeWindowUsedLabel || payload.wakeWindowUsed || '',
    payload.wakeWindowUsedLabel || payload.wakeWindowUsed || ''
  ];
}

function listRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return { ok: true, records: [] };
  }

  const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  const records = values
    .filter((row) => row[1])
    .map((row) => ({
      receivedAt: toIsoString(row[0]),
      id: String(row[1]),
      babyName: row[2] || '',
      babyAge: row[3] || '',
      start: toDateTimeString(row[4]),
      end: toDateTimeString(row[5]),
      duration: Number(row[6] || 0),
      mood: row[7] || '',
      lastWake: toTimeString(row[8]),
      bedtime: toTimeString(row[9]),
      sleep24: row[10] || '',
      napCount: row[11] || '',
      wakeWindow: row[12] || '',
      nextWindow: row[13] || '',
      nightSuggestion: row[14] || '',
      note: row[15] || '',
      dayStart: toTimeString(row[16]),
      type: row[17] || 'nap'
    }));

  return { ok: true, records: records };
}

function listFeedingRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return { ok: true, records: [] };
  }

  const values = sheet.getRange(2, 1, lastRow - 1, FEEDING_HEADERS.length).getValues();
  const records = values
    .filter((row) => row[1])
    .map((row) => ({
      receivedAt: toIsoString(row[0]),
      id: String(row[1]),
      babyName: row[2] || '',
      babyAge: row[3] || '',
      at: toDateTimeString(row[4]),
      type: feedingTypeKey(row[5]),
      side: feedingSideKey(row[6]),
      note: row[7] || '',
      dayStart: toTimeString(row[8]),
      pumpOtherSide: row[9] === true || String(row[9] || '').toLowerCase() === 'sim' || String(row[9] || '').toLowerCase() === 'true'
    }));

  return { ok: true, records: records };
}

function listMealRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, records: [] };
  const values = sheet.getRange(2, 1, lastRow - 1, MEAL_HEADERS.length).getValues();
  return { ok: true, records: values.filter((row) => row[1]).map((row) => ({
    id: String(row[1]),
    babyName: row[2] || '',
    at: toDateTimeString(row[3]),
    food: row[4] || '',
    water: row[5] === true || String(row[5] || '').toLowerCase() === 'sim',
    mealType: row[6] || ''
  })) };
}

function listPumpingRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, records: [] };
  const values = sheet.getRange(2, 1, lastRow - 1, PUMPING_HEADERS.length).getValues();
  const records = values.filter(function(row) { return row[1]; }).map(function(row) {
    return { receivedAt: toIsoString(row[0]), id: String(row[1]), babyName: row[2] || '', babyAge: row[3] || '', at: toDateTimeString(row[4]), side: pumpingSideKey(row[5]), amountMl: Number(row[6] || 0), note: row[7] || '' };
  });
  return { ok: true, records: records };
}

function listPumpingUseRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, records: [] };
  const values = sheet.getRange(2, 1, lastRow - 1, PUMPING_USE_HEADERS.length).getValues();
  const records = values.filter(function(row) { return row[1]; }).map(function(row) {
    return { receivedAt: toIsoString(row[0]), id: String(row[1]), babyName: row[2] || '', at: toDateTimeString(row[3]), amountMl: Number(row[4] || 0) };
  });
  return { ok: true, records: records };
}

function listPumpingMergeRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, records: [] };
  const values = sheet.getRange(2, 1, lastRow - 1, PUMPING_MERGE_HEADERS.length).getValues();
  const records = values.filter(function(row) { return row[1]; }).map(function(row) {
    return { receivedAt: toIsoString(row[0]), id: String(row[1]), sourceId: String(row[2]), targetId: String(row[3]), at: toDateTimeString(row[4]) };
  });
  return { ok: true, records: records };
}

function listPumpingDiscardRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { ok: true, records: [] };
  const values = sheet.getRange(2, 1, lastRow - 1, PUMPING_DISCARD_HEADERS.length).getValues();
  const records = values.filter(function(row) { return row[1]; }).map(function(row) {
    let sourceIds = [];
    try { sourceIds = JSON.parse(String(row[3] || '[]')); } catch (error) { sourceIds = []; }
    return { receivedAt: toIsoString(row[0]), id: String(row[1]), at: toDateTimeString(row[2]), sourceIds: sourceIds, amountMl: Number(row[4] || 0) };
  });
  return { ok: true, records: records };
}

function listDiaperRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return { ok: true, records: [] };
  }

  const values = sheet.getRange(2, 1, lastRow - 1, DIAPER_HEADERS.length).getValues();
  const records = values
    .filter((row) => row[1])
    .map((row) => ({
      receivedAt: toIsoString(row[0]),
      id: String(row[1]),
      babyName: row[2] || '',
      babyAge: row[3] || '',
      at: toDateTimeString(row[4]),
      type: diaperTypeKey(row[5]),
      hasPoop: row[6] || '',
      dayStart: toTimeString(row[7])
    }));

  return { ok: true, records: records };
}

function listTummyTimeRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return { ok: true, records: [] };
  }

  const values = sheet.getRange(2, 1, lastRow - 1, TUMMY_TIME_HEADERS.length).getValues();
  const records = values
    .filter((row) => row[1])
    .map((row) => ({
      receivedAt: toIsoString(row[0]),
      id: String(row[1]),
      babyName: row[2] || '',
      babyAge: row[3] || '',
      at: toDateTimeString(row[4]),
      duration: Number(row[5] || 0),
      dayStart: toTimeString(row[6])
    }));

  return { ok: true, records: records };
}

function listSleepDiaryRows(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return { ok: true, records: [] };
  }

  const values = sheet.getRange(2, 1, lastRow - 1, SLEEP_DIARY_HEADERS.length).getValues();
  const records = values
    .filter((row) => row[1])
    .map((row) => ({
      receivedAt: toIsoString(row[0]),
      napId: String(row[1]),
      babyName: row[2] || '',
      babyAge: row[3] || '',
      date: row[4] || '',
      napNumber: row[5] || '',
      start: toDateTimeString(row[6]),
      end: toDateTimeString(row[7]),
      duration: Number(row[8] || 0),
      sleepEndPlace: sleepEndPlaceKey(row[9]),
      wakeMood: wakeMoodKey(row[10]),
      sleepLatency: Number(row[11] || 0) > 0 ? row[11] : '',
      helpTypes: helpTypesKey(row[12]),
      feedingBeforeNap: row[13] || '',
      pacifier: yesNoKey(row[14]) || yesNoKey(row[11]),
      pacifierWake: yesNoKey(row[15]) || yesNoKey(row[12]),
      wakeWindowUsed: row[16] || row[17] || row[13] || ''
    }));

  return { ok: true, records: records };
}

function yesNoKey(value) {
  const text = String(value || '').toLowerCase();
  if (text === 'sim' || text === 'yes') return 'yes';
  if (text === 'não' || text === 'nao' || text === 'no') return 'no';
  return '';
}

function yesNoLabel(value) {
  if (value === 'yes') return 'Sim';
  if (value === 'no') return 'Não';
  return '';
}

function sleepEndPlaceKey(value) {
  const text = String(value || '').toLowerCase();
  if (text === 'berço (com ajuda)' || text === 'berco (com ajuda)' || text === 'crib-help') return 'crib-help';
  if (text === 'berço (sozinha)' || text === 'berco (sozinha)' || text === 'crib-alone') return 'crib-alone';
  if (text === 'berço' || text === 'berco' || text === 'crib' || text === 'sim' || text === 'yes') return 'crib-help';
  if (text === 'colo' || text === 'lap' || text === 'não' || text === 'nao' || text === 'no') return 'lap';
  return '';
}

function sleepEndPlaceLabel(value) {
  if (value === 'crib' || value === 'crib-help') return 'Berço (com ajuda)';
  if (value === 'crib-alone') return 'Berço (sozinha)';
  if (value === 'lap') return 'Colo';
  return '';
}

function wakeMoodKey(value) {
  const text = String(value || '').toLowerCase();
  if (text === 'feliz' || text === 'happy') return 'happy';
  if (text === 'calma' || text === 'calm') return 'calm';
  if (text === 'irritada' || text === 'upset') return 'upset';
  if (text === 'chorando' || text === 'crying') return 'crying';
  return '';
}

function wakeMoodLabel(value) {
  if (value === 'happy') return 'Feliz';
  if (value === 'calm') return 'Calma';
  if (value === 'upset') return 'Irritada';
  if (value === 'crying') return 'Chorando';
  return '';
}

function helpTypesKey(value) {
  if (Array.isArray(value)) return value.join(', ');
  return String(value || '');
}

function helpTypesLabel(value) {
  if (Array.isArray(value)) {
    const labels = {
      lap: 'colo',
      rocking: 'balanço',
      'chest-hand': 'mão no peito',
      pacifier: 'chupeta',
      voice: 'voz',
      shush: 'shhhh'
    };
    return value.map((item) => labels[item] || item).filter(Boolean).join(', ');
  }
  return String(value || '');
}

function feedingTypeKey(value) {
  const text = String(value || '').toLowerCase();
  if (text.indexOf('fórmula') >= 0 || text.indexOf('formula') >= 0) return 'formula';
  if (text.indexOf('mamadeira') >= 0) return 'bottle';
  return 'breast';
}

function feedingSideKey(value) {
  const text = String(value || '').toLowerCase();
  if (text.indexOf('direito') >= 0) return 'right';
  if (text.indexOf('ambos') >= 0) return 'both';
  if (text.indexOf('esquerdo') >= 0) return 'left';
  return '';
}

function pumpingSideKey(value) {
  const text = String(value || '').toLowerCase();
  if (text.indexOf('direito') >= 0 || text === 'right') return 'right';
  if (text.indexOf('ambos') >= 0 || text === 'both') return 'both';
  return 'left';
}

function pumpingSideLabel(value) {
  const side = pumpingSideKey(value);
  if (side === 'right') return 'Direito';
  if (side === 'both') return 'Ambos';
  return 'Esquerdo';
}

function diaperTypeKey(value) {
  const text = String(value || '').toLowerCase();
  const hasPee = text.indexOf('xixi') >= 0 || text.indexOf('pee') >= 0;
  const hasBomb = text.indexOf('bomba') >= 0 || text.indexOf('bomb') >= 0;
  const hasPoop = text.indexOf('cocô') >= 0 || text.indexOf('coco') >= 0 || text.indexOf('poop') >= 0;
  if (text.indexOf('both') >= 0 || (hasPee && hasPoop)) return 'both';
  if (hasBomb && hasPoop) return 'poop-bomb';
  if (hasPoop) return 'poop';
  return 'pee';
}

function diaperTypeLabel(value) {
  const type = diaperTypeKey(value);
  if (type === 'both') return 'Xixi e cocô';
  if (type === 'poop-bomb') return 'Cocô bomba';
  if (type === 'poop') return 'Cocô';
  return 'Xixi';
}

function diaperHasPoop(value) {
  const type = diaperTypeKey(value);
  return type === 'poop' || type === 'poop-bomb' || type === 'both';
}

function toIsoString(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return value.toISOString();
  }
  return String(value);
}

function toDateTimeString(value) {
  if (!value) return '';

  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd'T'HH:mm:ss");
  }

  const text = String(value);
  const parsed = new Date(text);
  if (!Number.isNaN(parsed.getTime()) && /Z|[+-]\d{2}:?\d{2}$/.test(text)) {
    return Utilities.formatDate(parsed, Session.getScriptTimeZone(), "yyyy-MM-dd'T'HH:mm:ss");
  }

  const localMatch = text.match(/(\d{4}-\d{2}-\d{2})[T ](\d{2}):(\d{2})/);
  if (localMatch) return localMatch[1] + 'T' + localMatch[2] + ':' + localMatch[3] + ':00';

  return text;
}

function toTimeString(value) {
  if (!value) return '';

  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), 'HH:mm');
  }

  const text = String(value);
  if (/^1899-12-(30|31)/.test(text)) return '';

  const isoTime = text.match(/T(\d{2}):(\d{2})/);
  if (isoTime) return isoTime[1] + ':' + isoTime[2];

  const plainTime = text.match(/(\d{1,2}):(\d{2})/);
  if (plainTime) {
    return String(Number(plainTime[1])).padStart(2, '0') + ':' + plainTime[2];
  }

  return text;
}

function jsonResponse(data) {
  const response = Object.assign({}, data, { scriptVersion: SCRIPT_VERSION });
  return ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}
