package com.example.studylog;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

// DBの読み書きを担当します。実装はSpring Data JPAが自動で作ります。
public interface StudyRecordRepository extends JpaRepository<StudyRecord, UUID> {

    // メソッド名から「日付の新しい順に全件」のSQLが作られます。
    List<StudyRecord> findAllByOrderByDateDesc();
}
