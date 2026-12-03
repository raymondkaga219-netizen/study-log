package com.example.studylog;

import com.fasterxml.jackson.annotation.JsonValue;

// 勉強の項目です。画面（types.ts の Category）と同じ4つです。
public enum Category {
    REACT("React"),
    SPRING_BOOT("Spring Boot"),
    PM_EXAM("PM試験"),
    OTHER("その他");

    private final String label;

    Category(String label) {
        this.label = label;
    }

    // JSONでは、REACT ではなく "React" のように、画面と同じ文字列でやり取りします。
    @JsonValue
    public String getLabel() {
        return label;
    }
}
