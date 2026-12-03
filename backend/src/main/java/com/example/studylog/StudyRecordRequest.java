package com.example.studylog;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

// 追加・更新のときに、画面から受け取る内容です。IDはサーバーが決めるので含めません。
// 画面でもチェックしていますが、APIは画面を通さずに呼べるので、ここでも必ずチェックします。
public record StudyRecordRequest(
        @NotNull(message = "日付を入力してください。")
        LocalDate date,

        @NotNull(message = "項目を選んでください。")
        Category category,

        // int だと、値がないときに 0 になり「未入力」を区別できないので、Integer にします。
        @NotNull(message = "時間を入力してください。")
        @Min(value = 1, message = "時間は1〜600の整数で入力してください。")
        @Max(value = 600, message = "時間は1〜600の整数で入力してください。")
        Integer minutes,

        @Size(max = 1000, message = "メモは1000文字以内で入力してください。")
        String memo
) {
    // recordのコンストラクタで、メモがないとき（null）は空文字にそろえます。
    public StudyRecordRequest {
        if (memo == null) {
            memo = "";
        }
    }
}
