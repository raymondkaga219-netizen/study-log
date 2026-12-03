package com.example.studylog;

import java.util.UUID;

// 指定されたIDの記録がないときの例外です。
public class RecordNotFoundException extends RuntimeException {

    public RecordNotFoundException(UUID id) {
        super("記録が見つかりません。id=" + id);
    }
}
