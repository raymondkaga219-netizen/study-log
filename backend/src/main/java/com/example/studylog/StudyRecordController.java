package com.example.studylog;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

// /api/records へのリクエストを受け取ります。処理はServiceに任せます。
@RestController
@RequestMapping("/api/records")
public class StudyRecordController {

    private final StudyRecordService service;

    public StudyRecordController(StudyRecordService service) {
        this.service = service;
    }

    // 一覧：200 OK
    @GetMapping
    public List<StudyRecordResponse> findAll() {
        return service.findAll();
    }

    // 追加：201 Created。Locationヘッダーで、作った記録のURLも返します。
    // @Valid を付けると、StudyRecordRequest の入力チェックが行われます。
    @PostMapping
    public ResponseEntity<StudyRecordResponse> create(@Valid @RequestBody StudyRecordRequest request) {
        StudyRecordResponse created = service.create(request);
        return ResponseEntity.created(URI.create("/api/records/" + created.id())).body(created);
    }

    // 更新：200 OK
    @PutMapping("/{id}")
    public StudyRecordResponse update(@PathVariable UUID id, @Valid @RequestBody StudyRecordRequest request) {
        return service.update(id, request);
    }

    // 削除：204 No Content（返す内容なし）
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        service.delete(id);
    }
}
