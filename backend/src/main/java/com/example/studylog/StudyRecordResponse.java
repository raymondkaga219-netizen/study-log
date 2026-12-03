package com.example.studylog;

import java.time.LocalDate;
import java.util.UUID;

// 画面に返す内容です。画面の StudyRecord（types.ts）と同じ形です。
public record StudyRecordResponse(UUID id, LocalDate date, Category category, int minutes, String memo) {

    // エンティティから、返す形に変換します。
    public static StudyRecordResponse from(StudyRecord record) {
        return new StudyRecordResponse(
                record.getId(), record.getDate(), record.getCategory(), record.getMinutes(), record.getMemo());
    }
}
