export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VerifyResidentCardInput {
	/** 주민등록증 앞면에 적힌 성명(그림 1번)입니다. 한글 이름을 공백 없이 보냅니다. 예: 홍길동 */
	name: string;
	/** 주민등록번호 앞 6자리(그림 2번)입니다. 하이픈 없이 숫자 6자리로 보냅니다. 예: 900101 */
	rrn1: string;
	/** 주민등록번호 뒤 7자리(그림 3번)입니다. 하이픈 없이 숫자 7자리로 보냅니다. 문서 예시는 뒷자리를 가린 값입니다. */
	rrn2: string;
	/** 주민등록증 앞면 아래쪽의 발급일자(그림 4번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20230101. 점·하이픈·공백이 섞이면 입력 오류입니다. */
	date: string;
}
/** 주민등록증 진위확인 */
export function verifyResidentCard(input: VerifyResidentCardInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyDriverLicenseInput {
	/** 생년월일의 연도 4자리(그림 1번)입니다. 예: 1990 */
	birth_y: string;
	/** 생년월일의 월 2자리(그림 2번)입니다. 한 자리 월은 앞에 0을 붙입니다. 예: 01 */
	birth_m: string;
	/** 생년월일의 일 2자리(그림 3번)입니다. 한 자리 일은 앞에 0을 붙입니다. 예: 01 */
	birth_d: string;
	/** 면허증에 적힌 성명(그림 4번)입니다. 공백 없이 보냅니다. 예: 홍길동 */
	name: string;
	/** 면허번호 첫째 구획 2자리(그림 5번)입니다. `11-22-333333-44`라면 11입니다. */
	licen_no0: string;
	/** 면허번호 둘째 구획 2자리(그림 6번)입니다. `11-22-333333-44`라면 22입니다. */
	licen_no1: string;
	/** 면허번호 셋째 구획 6자리(그림 7번)입니다. `11-22-333333-44`라면 333333입니다. */
	licen_no2: string;
	/** 면허번호 넷째 구획 2자리(그림 8번)입니다. `11-22-333333-44`라면 44입니다. */
	licen_no3: string;
	/** 면허증 앞면 오른쪽 작은 사진 아래의 암호일련번호(그림 9번, 영문·숫자 6자리)입니다. 보내면 암호일련번호 일치 여부까지 판정합니다. 생략·빈 값이면 면허번호와 인적사항만 판정합니다. 6자리가 아니면 입력 오류로 응답합니다. */
	ghost_num?: string;
	/** 주민등록번호 앞 6자리입니다. 보내지 않아도 조회됩니다. 판정에 필요한 값은 생년월일·성명·면허번호입니다. */
	rrn1?: string;
	/** 주민등록번호 뒤 7자리입니다. 보내지 않아도 조회됩니다. 보낼 때는 하이픈 없이 숫자 7자리로 보냅니다. */
	rrn2?: string;
}
/** 운전면허증 진위확인 */
export function verifyDriverLicense(input: VerifyDriverLicenseInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyPassportInput {
	/** 여권의 한글 성명(그림 1번)입니다. 공백 없이 보냅니다. 예: 홍길동 */
	name: string;
	/** 여권번호(그림 2번)입니다. 영문자와 숫자를 붙여서 보내며, 소문자로 보내도 대문자로 바꿔 확인합니다. 예: M12345678 */
	pass_num: string;
	/** 발급일(그림 3번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20230101 */
	made_date: string;
	/** 기간만료일(그림 4번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 20330101 */
	exp_date: string;
	/** 생년월일(그림 5번)입니다. 숫자 8자리(YYYYMMDD)로 보냅니다. 예: 19900101 */
	birth_date: string;
}
/** 여권 진위확인 */
export function verifyPassport(input: VerifyPassportInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyAlienCardInput {
	/** 외국인등록번호 13자리(그림 1번)입니다. 하이픈 없이 숫자 13자리로 보냅니다. 하이픈을 넣으면 14자가 되어 입력 오류입니다. */
	rrn: string;
	/** 발급일자(그림 2번)입니다. 하이픈을 넣은 10자리(YYYY-MM-DD)로 보냅니다. 예: 2020-01-01. 다른 진위 확인 API와 달리 숫자 8자리가 아닙니다. */
	made_date: string;
	/** 카드 뒷면의 일련번호 11자리(그림 3번)입니다. 2011-01-01 이후 발급된 등록증은 필수이고, 그 이전 발급분은 생략하거나 빈 문자열로 보냅니다. 값을 보낼 때는 반드시 11자리여야 합니다. */
	card_sn?: string;
}
/** 외국인등록증 진위확인 */
export function verifyAlienCard(input: VerifyAlienCardInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyResidentCertificateTextInput {
	/** 문서확인번호 첫째 구획 4자리(그림 1번)입니다. `1234-5678-9012-3456`이라면 1234입니다. */
	doc_num1: string;
	/** 문서확인번호 둘째 구획 4자리(그림 2번)입니다. 위 예라면 5678입니다. */
	doc_num2: string;
	/** 문서확인번호 셋째 구획 4자리(그림 3번)입니다. 위 예라면 9012입니다. */
	doc_num3: string;
	/** 문서확인번호 넷째 구획(그림 4번)입니다. 위 예라면 3456이며, 발급 문서에 따라 5자리(예: 91183)일 수 있습니다. */
	doc_num4: string;
	/** 등본·초본을 발급받은 경로 구분입니다. 1: 온라인 발급본, 2: 그 밖의 경로로 발급한 서류. 1과 2 외의 값은 입력 오류입니다. */
	type: string;
}
/** 주민등록등본 진위 확인(텍스트) */
export function verifyResidentCertificateText(input: VerifyResidentCertificateTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	verifyResidentCard(input: VerifyResidentCardInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyDriverLicense(input: VerifyDriverLicenseInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyPassport(input: VerifyPassportInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyAlienCard(input: VerifyAlienCardInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyResidentCertificateText(input: VerifyResidentCertificateTextInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof verifyResidentCard;
export default main;
