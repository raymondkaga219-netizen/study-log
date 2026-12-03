package com.example.studylog;

import java.util.Map;

// エラーのときに返す内容です。errors には「項目名 → メッセージ」が入ります。
public record ErrorResponse(String message, Map<String, String> errors) {
}
