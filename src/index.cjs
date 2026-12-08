'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	verifyResidentCard: { path: "/rest/identi_card/1", method: "POST" },
	verifyDriverLicense: { path: "/rest/identi_card/2", method: "POST" },
	verifyPassport: { path: "/rest/identi_card/3", method: "POST" },
	verifyAlienCard: { path: "/rest/identi_card/5", method: "POST" },
	verifyResidentCertificateText: { path: "/rest/identi_card/4", method: "POST" },
};

/** 주민등록증 진위확인 */
function verifyResidentCard(input, options) {
	return request(OPS.verifyResidentCard, input, options);
}

/** 운전면허증 진위확인 */
function verifyDriverLicense(input, options) {
	return request(OPS.verifyDriverLicense, input, options);
}

/** 여권 진위확인 */
function verifyPassport(input, options) {
	return request(OPS.verifyPassport, input, options);
}

/** 외국인등록증 진위확인 */
function verifyAlienCard(input, options) {
	return request(OPS.verifyAlienCard, input, options);
}

/** 주민등록등본 진위 확인(텍스트) */
function verifyResidentCertificateText(input, options) {
	return request(OPS.verifyResidentCertificateText, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		verifyResidentCard: bind(verifyResidentCard),
		verifyDriverLicense: bind(verifyDriverLicense),
		verifyPassport: bind(verifyPassport),
		verifyAlienCard: bind(verifyAlienCard),
		verifyResidentCertificateText: bind(verifyResidentCertificateText),
	};
}

module.exports = verifyResidentCard;
module.exports.default = verifyResidentCard;
Object.assign(module.exports, { verifyResidentCard, verifyDriverLicense, verifyPassport, verifyAlienCard, verifyResidentCertificateText, createClient, ApickError });
