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
		.collect { it.split(';')[0].trim() }
		.findAll { it.length() > 0 }
	return cookiePairs.join('; ')
}

assert GlobalVariable.baseUrl : 'Thiếu baseUrl trong Profile'
assert GlobalVariable.loginEmail : 'Thiếu loginEmail trong Profile'
assert GlobalVariable.loginPassword : 'Thiếu loginPassword trong Profile'
assert GlobalVariable.pendingInvoiceId : 'Thiếu pendingInvoiceId trong Profile'
assert GlobalVariable.invalidPromoCode : 'Thiếu invalidPromoCode trong Profile'

// 1) Login lấy cookie động
Map<String, Object> loginPayload = [
	email   : String.valueOf(GlobalVariable.loginEmail),
	password: String.valueOf(GlobalVariable.loginPassword)
]

RequestObject loginRequest = new RequestObject('BB-DT-04_Login')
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
assert setCookies.size() > 0 : 'Login thành công nhưng không có Set-Cookie.'
String cookieHeader = buildCookieHeaderFromSetCookie(setCookies)
assert cookieHeader : 'Không build được Cookie header.'

// 2) ApplyPromotion với promo không tồn tại
Map<String, Object> applyPayload = [
	invoiceId: String.valueOf(GlobalVariable.pendingInvoiceId),
	code     : String.valueOf(GlobalVariable.invalidPromoCode)
]

RequestObject applyRequest = new RequestObject('BB-DT-04_ApplyPromotion_InvalidPromo')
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
assert String.valueOf(result.message).contains('Mã khuyến mãi không tồn tại.')
