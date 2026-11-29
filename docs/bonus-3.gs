// [카테고리: 텍스트 생성] 프롬프트 v2를 그대로 사용한 Gemini API 호출
// API_KEY는 환경 변수나 시크릿 매니저에서 가져옵니다.
// Google Apps Script에서는 PropertiesService를 사용하여 보관합니다.
function callLLM() {
  // API Key는 스크립트 속성에 저장되어 있다고 가정
  var apiKey = getApiKey();
  if (!apiKey) {
    Logger.log("API_KEY가 설정되지 않았습니다. 스크립트 속성에 API_KEY를 저장하세요.");
    return;
  }

  var url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
    apiKey;

  var prompt = [
    "1) 할 일의 중요도에 따라 우선순위를 매기고 시간표를 작성하세요",
    "2) 정보가 부족하면 최대 3개의 확인 질문을 먼저 하세요",
    "3) 다음 템플릿 형태로 최종 결과를 출력하세요",
    "",
    "[출력 형식]",
    "시작 시간 | 종료 시간 | 할 일 | 중요도 | 소요 시간",
    "---|---|---|---|---",
    "...",
    "",
    "[입력 데이터]",
    "사용 가능 시간: 09:00 ~ 18:00",
    "할 일:",
    "- 영어 공부: 중요도 높음, 소요 시간 60분",
    "- 운동: 중요도 높음, 소요 시간 60분",
    "- 편 펴기: 중요도 보통, 소요 시간 45분",
    "휴식 시간: 15분씩 2회",
  ].join("\n");

  var response = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    muteHttpExceptions: true,
  });

  Logger.log("HTTP 상태: " + response.getResponseCode());
  Logger.log(response.getContentText());
}

// API Key를 PropertiesService에서 가져오는 함수
// 사용법: 스크립트 편집기 > 왼쪽 사이드바 > 속성 > 스크립트 속성 > API_KEY 추가
function getApiKey() {
  var properties = PropertiesService.getScriptProperties();
  return properties.getProperty("API_KEY");
}

// API Key 설정 함수 (한 번만 실행)
// 주의: 실제 API 키를 여기에 입력하지 말고 PropertiesService에서 설정하세요
// function setApiKey() {
//   var apiKey = "여기에_API_KEY_입력";
//   PropertiesService.getScriptProperties().setProperty("API_KEY", apiKey);
//   Logger.log("API_KEY가 설정되었습니다.");
// }