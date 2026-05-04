/**
 * 친한약사 이벤트 당첨자 정보 입력 폼 — 통합 Apps Script
 *
 * 차이점 (event-prompt.md 원본 대비):
 *   - 시트 헤더에 '공구ID' 컬럼 추가 (총 9컬럼)
 *   - handleSubmit 이 data.gpId 도 저장
 *   - doGet 이 ?gp=공구ID 파라미터 받으면 해당 공구만 필터해서 반환
 *
 * 모든 공구의 응답이 한 시트에 누적됩니다.
 * admin.html 은 ?gp=공구ID URL 파라미터로 공구별 응답을 분리 조회합니다.
 */

const SHEET_NAME = '당첨자 명단';

// 최초 1회 실행: 시트 생성 + 헤더 + 열 너비 설정
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['제출번호','제출일시','공구ID','제품명','인스타그램','수령인','배송주소','전화번호','주문번호']);
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, 9, 120);
    sheet.setColumnWidth(4, 200); // 제품명
    sheet.setColumnWidth(7, 280); // 배송주소
  }
}

// GET — 전체 또는 특정 공구의 데이터 반환
// ?gp=공구ID 파라미터가 있으면 그 공구만 필터링
function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) return ok([]);
    const vals = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
    let records = vals.map(r => ({
      id:          String(r[0]),
      submittedAt: r[1] instanceof Date ? r[1].toISOString() : String(r[1]),
      gpId:        String(r[2] || ''),
      product:     String(r[3] || ''),
      instagram:   String(r[4] || ''),
      recipient:   String(r[5] || ''),
      address:     String(r[6] || ''),
      phone:       String(r[7] || ''),
      orderNumber: String(r[8] || ''),
    }));
    const gpFilter = e && e.parameter && e.parameter.gp ? String(e.parameter.gp) : '';
    if (gpFilter) records = records.filter(r => r.gpId === gpFilter);
    return ok(records);
  } catch (err) {
    return fail(err.message);
  }
}

// POST — action 별 처리
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    switch (body.action) {
      case 'delete':   return handleDelete(body.id);
      case 'clearAll': return handleClearAll(body.gpId);
      default:         return handleSubmit(body);
    }
  } catch (err) {
    return fail(err.message);
  }
}

function handleSubmit(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const newId = String(sheet.getLastRow()); // 헤더=1행, 첫 데이터 ID=1
  sheet.appendRow([
    newId,
    data.submittedAt,
    data.gpId || '',
    data.product,
    data.instagram,
    data.recipient,
    data.address,
    data.phone,
    data.orderNumber
  ]);
  return ok({ id: newId });
}

function handleDelete(id) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const vals = sheet.getDataRange().getValues();
  for (let i = 1; i < vals.length; i++) {
    if (String(vals[i][0]) === String(id)) {
      sheet.deleteRow(i + 1);
      return ok({});
    }
  }
  return fail('ID not found: ' + id);
}

// gpId 가 주어지면 해당 공구의 응답만 삭제, 없으면 전체 삭제
function handleClearAll(gpId) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return ok({});
  if (!gpId) {
    sheet.deleteRows(2, lastRow - 1);
    return ok({});
  }
  // 특정 공구의 행만 삭제 (뒤에서부터)
  const vals = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
  for (let i = vals.length - 1; i >= 0; i--) {
    if (String(vals[i][2]) === String(gpId)) {
      sheet.deleteRow(i + 2);
    }
  }
  return ok({});
}

function ok(data)  { return ContentService.createTextOutput(JSON.stringify({ success: true, data })).setMimeType(ContentService.MimeType.JSON); }
function fail(msg) { return ContentService.createTextOutput(JSON.stringify({ success: false, error: msg })).setMimeType(ContentService.MimeType.JSON); }
