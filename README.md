# korean-id-verify — 신분증 진위확인 (Korean ID card authenticity verification)

[![npm](https://img.shields.io/npm/v/korean-id-verify.svg)](https://www.npmjs.com/package/korean-id-verify) [![license](https://img.shields.io/npm/l/korean-id-verify.svg)](LICENSE)

**주민등록증·운전면허증·여권·외국인등록증 진위를 확인하는 Node.js 라이브러리.** Verify Korean resident ID, driver license, passport and alien registration card authenticity.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify) · [개발가이드](https://apick.app/dev_guide/identi_card1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-id-verify
```

```js
const { verifyResidentCard } = require('korean-id-verify');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await verifyResidentCard({ name: 'sample-name', rrn1: 'sample-rrn1', rrn2: 'sample-rrn2', date: 'sample-date' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await verifyResidentCard({ name: 'sample-name', rrn1: 'sample-rrn1', rrn2: 'sample-rrn2', date: 'sample-date' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**주민등록증 진위확인** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/identi_card/1/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","rrn1":"sample-rrn1","rrn2":"sample-rrn2","date":"sample-date"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/identi_card/1 \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","rrn1":"sample-rrn1","rrn2":"sample-rrn2","date":"sample-date"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [주민등록증 진위확인 개발가이드](https://apick.app/dev_guide/identi_card1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-id-verify` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-id-verify').verifyResidentCard({'name':'sample-name','rrn1':'sample-rrn1','rrn2':'sample-rrn2','date':'sample-date'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { verifyResidentCard } = require('korean-id-verify');

const result = await verifyResidentCard({ name: 'sample-name', rrn1: 'sample-rrn1', rrn2: 'sample-rrn2', date: 'sample-date' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `verifyResidentCard()` | 주민등록증 진위확인 | 40P |
| `verifyDriverLicense()` | 운전면허증 진위확인 | 40P |
| `verifyPassport()` | 여권 진위확인 | 40P |
| `verifyAlienCard()` | 외국인등록증 진위확인 | 40P |
| `verifyResidentCertificateText()` | 주민등록등본 진위 확인(텍스트) | 40P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `verifyResidentCard(input, options?)` — 주민등록증 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 주민등록증 앞면에 적힌 성명(그림 1번)입니다. 한글 이름을 공백 없이 보냅니다. 예: 홍길동 |
| `rrn1` | string | 필수 | 주민등록번호 앞 6자리(그림 2번)입니다. 하이픈 없이 숫자 6자리로 보냅니다. 예: 900101 |
| `rrn2` | string | 필수 | 주민등록번호 뒤 7자리(그림 3번)입니다. 하이픈 없이 숫자 7자리로 보냅니다. 문서 예시는 뒷자리를 가린 값입니다. |
| `date` | string | 필수 | 주민등록증 앞면 아래쪽의 발급일자(그림 4번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20230101. 점·하이픈·공백이 섞이면 입력 오류입니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 99721,
    "type": 1,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 4032,
    "pl_id": 103894
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `verifyDriverLicense(input, options?)` — 운전면허증 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `birth_y` | string | 필수 | 생년월일의 연도 4자리(그림 1번)입니다. 예: 1990 |
| `birth_m` | string | 필수 | 생년월일의 월 2자리(그림 2번)입니다. 한 자리 월은 앞에 0을 붙입니다. 예: 01 |
| `birth_d` | string | 필수 | 생년월일의 일 2자리(그림 3번)입니다. 한 자리 일은 앞에 0을 붙입니다. 예: 01 |
| `name` | string | 필수 | 면허증에 적힌 성명(그림 4번)입니다. 공백 없이 보냅니다. 예: 홍길동 |
| `licen_no0` | string | 필수 | 면허번호 첫째 구획 2자리(그림 5번)입니다. `11-22-333333-44`라면 11입니다. |
| `licen_no1` | string | 필수 | 면허번호 둘째 구획 2자리(그림 6번)입니다. `11-22-333333-44`라면 22입니다. |
| `licen_no2` | string | 필수 | 면허번호 셋째 구획 6자리(그림 7번)입니다. `11-22-333333-44`라면 333333입니다. |
| `licen_no3` | string | 필수 | 면허번호 넷째 구획 2자리(그림 8번)입니다. `11-22-333333-44`라면 44입니다. |
| `ghost_num` | string | 선택 | 면허증 앞면 오른쪽 작은 사진 아래의 암호일련번호(그림 9번, 영문·숫자 6자리)입니다. 보내면 암호일련번호 일치 여부까지 판정합니다. 생략·빈 값이면 면허번호와 인적사항만 판정합니다. 6자리가 아니면 입력 오류로 응답합니다. |
| `rrn1` | string | 선택 | 주민등록번호 앞 6자리입니다. 보내지 않아도 조회됩니다. 판정에 필요한 값은 생년월일·성명·면허번호입니다. |
| `rrn2` | string | 선택 | 주민등록번호 뒤 7자리입니다. 보내지 않아도 조회됩니다. 보낼 때는 하이픈 없이 숫자 7자리로 보냅니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 102325,
    "type": 2,
    "result": 1,
    "msg": "운전면허 정보가 일치합니다.",
    "ghost_match": 1,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 3038,
    "pl_id": 106496
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 조회 결과를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `verifyPassport(input, options?)` — 여권 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 여권의 한글 성명(그림 1번)입니다. 공백 없이 보냅니다. 예: 홍길동 |
| `pass_num` | string | 필수 | 여권번호(그림 2번)입니다. 영문자와 숫자를 붙여서 보내며, 소문자로 보내도 대문자로 바꿔 확인합니다. 예: M12345678 |
| `made_date` | string | 필수 | 발급일(그림 3번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20230101 |
| `exp_date` | string | 필수 | 기간만료일(그림 4번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20330101 |
| `birth_date` | string | 필수 | 생년월일(그림 5번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 19900101 |

응답 예시:

```json
{
  "data": {
    "ic_id": 103155,
    "type": 3,
    "result": 1,
    "msg": "[유효한 여권]여권정보가 일치 합니다.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 5042,
    "pl_id": 107408
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `verifyAlienCard(input, options?)` — 외국인등록증 진위확인

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `rrn` | string | 필수 | 외국인등록번호 13자리(그림 1번)입니다. 하이픈 없이 숫자 13자리로 보냅니다. 하이픈을 넣으면 14자가 되어 입력 오류입니다. |
| `made_date` | string | 필수 | 발급일자(그림 2번)입니다. 하이픈을 넣은 10자리(YYYY-MM-DD)로 보냅니다. 예: 2020-01-01. 다른 진위 확인 API와 달리 숫자 8자리가 아닙니다. |
| `card_sn` | string | 조건부 | 카드 뒷면의 일련번호 11자리(그림 3번)입니다. 2011-01-01 이후 발급된 등록증은 필수이고, 그 이전 발급분은 생략하거나 빈 문자열로 보냅니다. 값을 보낼 때는 반드시 11자리여야 합니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 121305,
    "type": 5,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 2020,
    "pl_id": 128605
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

### `verifyResidentCertificateText(input, options?)` — 주민등록등본 진위 확인(텍스트)

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `doc_num1` | string | 필수 | 문서확인번호 첫째 구획 4자리(그림 1번)입니다. `1234-5678-9012-3456`이라면 1234입니다. |
| `doc_num2` | string | 필수 | 문서확인번호 둘째 구획 4자리(그림 2번)입니다. 위 예라면 5678입니다. |
| `doc_num3` | string | 필수 | 문서확인번호 셋째 구획 4자리(그림 3번)입니다. 위 예라면 9012입니다. |
| `doc_num4` | string | 필수 | 문서확인번호 넷째 구획(그림 4번)입니다. 위 예라면 3456이며, 발급 문서에 따라 5자리(예: 91183)일 수 있습니다. |
| `type` | string | 필수 | 등본·초본을 발급받은 경로 구분입니다. 1: 온라인 발급본, 2: 그 밖의 경로로 발급한 서류. 1과 2 외의 값은 입력 오류입니다. |

응답 예시:

```json
{
  "data": {
    "ic_id": 120404,
    "type": 4,
    "result": 1,
    "msg": "",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 5024,
    "pl_id": 127620
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 408 | - | 처리 시간 초과로 실패했습니다. 잠시후 다시 시도해 주세요. |
| 424 | - | 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떤 신분증을 확인할 수 있나요?**

주민등록증, 운전면허증, 여권, 외국인등록증의 진위를 각각 확인합니다.

**개인정보는 저장되나요?**

이 라이브러리는 입력값을 에이픽 API 로 전달만 하며 자체 저장소를 두지 않습니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-account-holder | [npm](https://www.npmjs.com/package/korean-account-holder) | [GitHub](https://github.com/lead788/korean-account-holder) |
| korean-ocr | [npm](https://www.npmjs.com/package/korean-ocr) | [GitHub](https://github.com/lead788/korean-ocr) |

## 링크

- [개발가이드](https://apick.app/dev_guide/identi_card1?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-id-verify)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
