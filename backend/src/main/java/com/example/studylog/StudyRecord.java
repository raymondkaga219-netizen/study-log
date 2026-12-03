package com.example.studylog;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDate;
import java.util.UUID;

// 学習記録1件を表すエンティティです。DBの study_record テーブルの1行に対応します。
@Entity
public class StudyRecord {

    // 重ならないIDを、保存するときに自動で作ります。
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // date はSQLの言葉と同じなので、列名は study_date にします。
    @Column(name = "study_date", nullable = false)
    private LocalDate date;

    // 番号ではなく、REACT のような名前で保存します（あとで並び順を変えても壊れないため）。
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;

    @Column(nullable = false)
    private int minutes;

    @Column(nullable = false, length = 1000)
    private String memo;

    // JPAが使うコンストラクタです。
    protected StudyRecord() {
    }

    public StudyRecord(LocalDate date, Category category, int minutes, String memo) {
        this.date = date;
        this.category = category;
        this.minutes = minutes;
        this.memo = memo;
    }

    // ID以外の内容を入れ替えます。
    public void update(LocalDate date, Category category, int minutes, String memo) {
        this.date = date;
        this.category = category;
        this.minutes = minutes;
        this.memo = memo;
    }

    public UUID getId() {
        return id;
    }

    public LocalDate getDate() {
        return date;
    }

    public Category getCategory() {
        return category;
    }

    public int getMinutes() {
        return minutes;
    }

    public String getMemo() {
        return memo;
    }
}
