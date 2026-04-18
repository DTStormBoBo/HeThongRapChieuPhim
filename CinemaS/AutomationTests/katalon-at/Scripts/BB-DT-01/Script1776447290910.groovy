import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.testobject.RequestObject
import com.kms.katalon.core.testobject.ResponseObject
import com.kms.katalon.core.testobject.TestObjectProperty
import com.kms.katalon.core.testobject.impl.HttpTextBodyContent
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import groovy.json.JsonOutput
import groovy.json.JsonSlurper
import internal.GlobalVariable

List<String> getSetCookieHeaders(ResponseObject response) {
	Map<String, List<String>> headers = response.getHeaderFields()
	if (headers == null) return []

	for (Map.Entry<String, List<String>> entry : headers.entrySet()) {
		String key = entry.getKey()
		if (key != null && key.equalsIgnoreCase('Set-Cookie')) {
			return entry.getValue() ?: []
		}
	}
	return []
}

String buildCookieHeaderFromSetCookie(List<String> setCookies) {
	List<String> cookiePairs = setCookies
		.findAll { it != null && it.trim().length() > 0 }
		.collect { it.split(';')[0].trim() }   // chỉ lấy "name=value"
		.findAll { it.length() > 0 }

	return cookiePairs.join('; ')
}

/* ===================== 1) LOGIN lấy cookie động ===================== */

Map<String, Object> loginPayload = [
	email   : String.valueOf(GlobalVariable.loginEmail),
	password: String.valueOf(GlobalVariable.loginPassword)
]

RequestObject loginRequest = new RequestObject('BB-DT-01_Login')
loginRequest.setRestUrl("${GlobalVariable.baseUrl}/api/login")
loginRequest.setRestRequestMethod('POST')
loginRequest.setHttpHeaderProperties([
	new TestObjectProperty('Content-Type', ConditionType.EQUALS, 'application/json'),
	new TestObjectProperty('Accept', ConditionType.EQUALS, 'application/json')
])
loginRequest.setBodyContent(new HttpTextBodyContent(
	JsonOutput.toJson(loginPayload),
	'UTF-8',
	'application/json'
))

ResponseObject loginResponse = WS.sendRequest(loginRequest)
WS.verifyResponseStatusCode(loginResponse, 200)

List<String> setCookies = getSetCookieHeaders(loginResponse)
assert setCookies != null && setCookies.size() > 0 : 'Đăng nhập thành công nhưng không nhận được Set-Cookie.'

String cookieHeader = buildCookieHeaderFromSetCookie(setCookies)
assert cookieHeader != null && cookieHeader.trim().length() > 0 : 'Không build được Cookie header từ Set-Cookie.'

/* ===================== 2) Gọi ApplyPromotion cho BB-DT-01 ===================== */

Map<String, Object> applyPayload = [
	invoiceId: 'INVALID',
	code     : 'ABCD'
]

RequestObject applyRequest = new RequestObject('BB-DT-01_ApplyPromotion_InvalidInvoice')
applyRequest.setRestUrl("${GlobalVariable.baseUrl}/Payment/ApplyPromotion")
applyRequest.setRestRequestMethod('POST')
applyRequest.setHttpHeaderProperties([
	new TestObjectProperty('Content-Type', ConditionType.EQUALS, 'application/json'),
	new TestObjectProperty('Accept', ConditionType.EQUALS, 'application/json'),
	new TestObjectProperty('Cookie', ConditionType.EQUALS, cookieHeader)
])
applyRequest.setBodyContent(new HttpTextBodyContent(
	JsonOutput.toJson(applyPayload),
	'UTF-8',
	'application/json'
))

ResponseObject applyResponse = WS.sendRequest(applyRequest)
WS.verifyResponseStatusCode(applyResponse, 200)

Map<String, Object> result = new JsonSlurper().parseText(applyResponse.getResponseBodyContent()) as Map<String, Object>
assert result.success == false
assert String.valueOf(result.message).contains('Không tìm thấy hóa đơn.')
