package com.example.studylog;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.time.LocalDate;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

// /api/records のテストです。ControllerからDB（メモリ上のH2）までを通して確かめます。
// MockMvcは、サーバーを起動せずに、リクエストを送ったのと同じ処理を行う仕組みです。
@SpringBootTest
class StudyRecordApiTests {

    private static final String URL = "/api/records";

    // 正しい入力です。各テストでは、この一部だけを変えて使います。
    private static final String VALID_JSON = """
            {"date":"2026-12-03","category":"Spring Boot","minutes":60,"memo":"メモ"}""";

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private StudyRecordRepository repository;

    private MockMvc mockMvc;

    // それぞれのテストの前に、DBを空にします（テストどうしが影響しないようにするため）。
    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(context).build();
        repository.deleteAll();
    }

    // ---- 一覧 ----

    @Test
    @DisplayName("一覧：記録がないときは空の配列を返す")
    void findAllEmpty() throws Exception {
        mockMvc.perform(get(URL))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }

    @Test
    @DisplayName("一覧：日付の新しい順に返す")
    void findAllSorted() throws Exception {
        saveRecord("2026-12-01");
        saveRecord("2026-12-03");
        saveRecord("2026-12-02");

        mockMvc.perform(get(URL))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].date").value("2026-12-03"))
                .andExpect(jsonPath("$[1].date").value("2026-12-02"))
                .andExpect(jsonPath("$[2].date").value("2026-12-01"));
    }

    // ---- 追加 ----

    @Test
    @DisplayName("追加：201と記録を返し、DBに保存する")
    void create() throws Exception {
        ResultActions result = postJson(VALID_JSON);

        // DBに1件だけ保存され、内容が送ったものと同じこと
        assertThat(repository.findAll()).hasSize(1);
        StudyRecord saved = repository.findAll().getFirst();
        assertThat(saved.getDate()).isEqualTo(LocalDate.of(2026, 12, 3));
        assertThat(saved.getCategory()).isEqualTo(Category.SPRING_BOOT);
        assertThat(saved.getMinutes()).isEqualTo(60);
        assertThat(saved.getMemo()).isEqualTo("メモ");

        // 返ってきた内容も同じこと
        result.andExpect(status().isCreated())
                .andExpect(header().string("Location", URL + "/" + saved.getId()))
                .andExpect(jsonPath("$.id").value(saved.getId().toString()))
                .andExpect(jsonPath("$.date").value("2026-12-03"))
                .andExpect(jsonPath("$.category").value("Spring Boot"))
                .andExpect(jsonPath("$.minutes").value(60))
                .andExpect(jsonPath("$.memo").value("メモ"));
    }

    // @ParameterizedTest は、値だけを変えて同じテストを繰り返します。
    @ParameterizedTest
    @ValueSource(ints = {1, 600})
    @DisplayName("追加：時間が1分と600分（境界値）は追加できる")
    void createMinutesBoundary(int minutes) throws Exception {
        postJson(VALID_JSON.replace("60", String.valueOf(minutes)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.minutes").value(minutes));
    }

    @ParameterizedTest
    @ValueSource(strings = {"React", "Spring Boot", "PM試験", "その他"})
    @DisplayName("追加：4つの項目は、すべて追加できる")
    void createEveryCategory(String category) throws Exception {
        postJson(VALID_JSON.replace("Spring Boot", category))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.category").value(category));
    }

    @Test
    @DisplayName("追加：メモがないときは空文字になる")
    void createWithoutMemo() throws Exception {
        postJson(VALID_JSON.replace(",\"memo\":\"メモ\"", ""))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.memo").value(""));
    }

    @Test
    @DisplayName("追加：メモは1000文字まで")
    void createMemoLength() throws Exception {
        postJson(VALID_JSON.replace("メモ", "あ".repeat(1000))).andExpect(status().isCreated());

        postJson(VALID_JSON.replace("メモ", "あ".repeat(1001)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.memo").value("メモは1000文字以内で入力してください。"));
    }

    // ---- 追加：入力エラー ----

    @ParameterizedTest
    @ValueSource(ints = {-1, 0, 601})
    @DisplayName("追加：時間が1〜600でないときは400")
    void createMinutesOutOfRange(int minutes) throws Exception {
        postJson(VALID_JSON.replace("60", String.valueOf(minutes)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.minutes").value("時間は1〜600の整数で入力してください。"));
        assertThat(repository.count()).isZero();
    }

    @Test
    @DisplayName("追加：必須の項目がないときは、すべてのエラーをまとめて返す")
    void createRequired() throws Exception {
        postJson("{}")
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("入力内容に誤りがあります。"))
                .andExpect(jsonPath("$.errors.length()").value(3))
                .andExpect(jsonPath("$.errors.date").value("日付を入力してください。"))
                .andExpect(jsonPath("$.errors.category").value("項目を選んでください。"))
                .andExpect(jsonPath("$.errors.minutes").value("時間を入力してください。"));
        assertThat(repository.count()).isZero();
    }

    @ParameterizedTest
    @ValueSource(strings = {
            "{こわれた",
            "{\"date\":\"2026-02-30\",\"category\":\"React\",\"minutes\":60}", // 存在しない日付
            "{\"date\":\"2026-12-03\",\"category\":\"Java\",\"minutes\":60}", // 知らない項目
            "{\"date\":\"2026-12-03\",\"category\":0,\"minutes\":60}", // 項目が数値
            "{\"date\":\"2026-12-03\",\"category\":\"React\",\"minutes\":1.5}" // 時間が小数
    })
    @DisplayName("追加：内容を読み取れないときは400")
    void createNotReadable(String json) throws Exception {
        postJson(json)
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("送信された内容を読み取れません。"));
        assertThat(repository.count()).isZero();
    }

    // ---- 更新 ----

    @Test
    @DisplayName("更新：指定した記録だけが変わる")
    void update() throws Exception {
        StudyRecord target = saveRecord("2026-12-01");
        StudyRecord other = saveRecord("2026-11-30");

        putJson(target.getId(), VALID_JSON)
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(target.getId().toString()))
                .andExpect(jsonPath("$.minutes").value(60));

        // DBから読み直して、保存されていることを確かめます。
        StudyRecord updated = repository.findById(target.getId()).orElseThrow();
        assertThat(updated.getDate()).isEqualTo(LocalDate.of(2026, 12, 3));
        assertThat(updated.getCategory()).isEqualTo(Category.SPRING_BOOT);
        assertThat(updated.getMinutes()).isEqualTo(60);
        assertThat(updated.getMemo()).isEqualTo("メモ");

        StudyRecord notUpdated = repository.findById(other.getId()).orElseThrow();
        assertThat(notUpdated.getDate()).isEqualTo(LocalDate.of(2026, 11, 30));
        assertThat(repository.count()).isEqualTo(2);
    }

    @Test
    @DisplayName("更新：入力エラーのときは400で、元のまま")
    void updateInvalid() throws Exception {
        StudyRecord target = saveRecord("2026-12-01");

        putJson(target.getId(), VALID_JSON.replace("60", "601"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.minutes").exists());

        assertThat(repository.findById(target.getId()).orElseThrow().getMinutes()).isEqualTo(10);
    }

    @Test
    @DisplayName("更新：記録がないときは404")
    void updateNotFound() throws Exception {
        putJson(UUID.randomUUID(), VALID_JSON).andExpect(status().isNotFound());
        assertThat(repository.count()).isZero();
    }

    // ---- 削除 ----

    @Test
    @DisplayName("削除：204を返し、指定した記録だけが消える")
    void deleteRecord() throws Exception {
        StudyRecord target = saveRecord("2026-12-01");
        StudyRecord other = saveRecord("2026-11-30");

        mockMvc.perform(delete(URL + "/" + target.getId())).andExpect(status().isNoContent());

        assertThat(repository.existsById(target.getId())).isFalse();
        assertThat(repository.existsById(other.getId())).isTrue();
    }

    @Test
    @DisplayName("削除：記録がないときは404")
    void deleteNotFound() throws Exception {
        mockMvc.perform(delete(URL + "/" + UUID.randomUUID())).andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("削除：IDの形が正しくないときは400")
    void deleteInvalidId() throws Exception {
        mockMvc.perform(delete(URL + "/abc"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("IDの形が正しくありません。"));
    }

    // ---- 共通の処理 ----

    private StudyRecord saveRecord(String date) {
        return repository.save(new StudyRecord(LocalDate.parse(date), Category.REACT, 10, "元のメモ"));
    }

    private ResultActions postJson(String json) throws Exception {
        return mockMvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON).content(json));
    }

    private ResultActions putJson(UUID id, String json) throws Exception {
        return mockMvc.perform(put(URL + "/" + id).contentType(MediaType.APPLICATION_JSON).content(json));
    }
}
