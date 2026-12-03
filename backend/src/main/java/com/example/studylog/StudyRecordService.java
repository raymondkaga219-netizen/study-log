package com.example.studylog;

import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// 記録の一覧・追加・更新・削除の処理です。
@Service
@Transactional
public class StudyRecordService {

    private final StudyRecordRepository repository;

    // コンストラクタで受け取ると、Springが自動で渡してくれます（依存性の注入）。
    public StudyRecordService(StudyRecordRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<StudyRecordResponse> findAll() {
        return repository.findAllByOrderByDateDesc().stream().map(StudyRecordResponse::from).toList();
    }

    public StudyRecordResponse create(StudyRecordRequest request) {
        StudyRecord record =
                new StudyRecord(request.date(), request.category(), request.minutes(), request.memo());
        return StudyRecordResponse.from(repository.save(record));
    }

    public StudyRecordResponse update(UUID id, StudyRecordRequest request) {
        StudyRecord record = findRecord(id);
        // トランザクションの中で取得したエンティティは、書き換えると自動でUPDATEされるので、saveは不要です。
        record.update(request.date(), request.category(), request.minutes(), request.memo());
        return StudyRecordResponse.from(record);
    }

    public void delete(UUID id) {
        repository.delete(findRecord(id));
    }

    private StudyRecord findRecord(UUID id) {
        return repository.findById(id).orElseThrow(() -> new RecordNotFoundException(id));
    }
}
