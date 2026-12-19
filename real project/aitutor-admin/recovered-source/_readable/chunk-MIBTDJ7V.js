import { a as n } from "./chunk-PTT3WOP2.js";
import { Q as M, Vc as T } from "./chunk-5S4GQOVQ.js";
import { D as N, M as y, Yd as o, aa as D, ae as I, da as O, ga as S, la as b, qa as v, r as m, x as a } from "./chunk-PUA2KXK5.js";
import { a as p, b as g, d as B } from "./chunk-UD2GZIDF.js";
var L = class l {
  constructor(e) {
    this.http = e;
  }
  programBase = n.programServiceBaseUrl ?? n.baseUrl;
  assessmentBase = n.assessmentServiceBaseUrl ?? n.baseUrl;
  programStageMetaStorageKey = "abg.admin.program-stage-meta.v2";
  getPrograms(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.programBase}${n.curriculum.programs}`, { params: r });
  }
  getProgramsByEducationStage(e, t = 0, r = 10) {
    let s = new o().set("educationStageId", e).set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.programs}`, { params: s });
  }
  getProgramById(e) {
    return this.http.get(`${this.programBase}${n.curriculum.programs}/${e}`);
  }
  createProgram(e) {
    return this.http.post(`${this.programBase}${n.curriculum.programs}`, e);
  }
  updateProgram(e, t) {
    return this.http.put(`${this.programBase}${n.curriculum.programs}/${e}`, t);
  }
  deleteProgram(e) {
    return this.http.delete(`${this.programBase}${n.curriculum.programs}/${e}`);
  }
  getProgramStagesByProgram(e, t = 0, r = 10) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.programs}/${e}/stages`, { params: s }).pipe(a((i) => this.withProgramStageMeta(i)));
  }
  getProgramStages(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.programBase}${n.curriculum.programStages}`, { params: r }).pipe(a((s) => this.withProgramStageMeta(s)));
  }
  getProgramStagesByProgramId(e, t = 0, r = 10) {
    let s = new o().set("programId", e).set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.programStages}`, { params: s }).pipe(a((i) => this.withProgramStageMeta(i)));
  }
  getProgramStageById(e) {
    return this.http.get(`${this.programBase}${n.curriculum.programStages}/${e}`).pipe(a((t) => this.withProgramStageMeta(t)));
  }
  createProgramStage(e) {
    return this.http.post(`${this.programBase}${n.curriculum.programStages}`, this.toProgramStageApiPayload(e)).pipe(S((t) => {
      let r = this.extractProgramStageId(t);
      r && this.saveProgramStageMeta(r, e);
    }), a((t) => this.withProgramStageMeta(t)));
  }
  updateProgramStage(e, t) {
    return this.http.put(`${this.programBase}${n.curriculum.programStages}/${e}`, this.toProgramStageApiPayload(t)).pipe(S(() => this.saveProgramStageMeta(e, t)), a((r) => this.withProgramStageMeta(r)));
  }
  deleteProgramStage(e) {
    return this.http.delete(`${this.programBase}${n.curriculum.programStages}/${e}`).pipe(S(() => this.deleteProgramStageMeta(e)));
  }
  getSubjectsByProgramStage(e, t = 0, r = 10) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.programStages}/${e}/subjects`, { params: s });
  }
  getSubjects(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.programBase}${n.curriculum.subjects}`, { params: r });
  }
  getSubjectsByStage(e, t = 0, r = 10) {
    let s = new o().set("programStageId", e).set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.subjects}`, { params: s });
  }
  getSubjectById(e) {
    return this.http.get(`${this.programBase}${n.curriculum.subjects}/${e}`);
  }
  createSubject(e) {
    return this.http.post(`${this.programBase}${n.curriculum.subjects}`, e);
  }
  updateSubject(e, t) {
    return this.http.put(`${this.programBase}${n.curriculum.subjects}/${e}`, t);
  }
  deleteSubject(e) {
    return this.http.delete(`${this.programBase}${n.curriculum.subjects}/${e}`);
  }
  getSubjectGuidanceMaterials(e) {
    return this.http.get(`${this.programBase}${n.curriculum.subjects}/${e}/guidance-materials`);
  }
  uploadSubjectGuidanceMaterials(e, t) {
    let r = new FormData();
    return t.forEach((s) => r.append("files", s)), this.http.post(`${this.programBase}${n.curriculum.subjects}/${e}/guidance-materials/upload`, r);
  }
  deleteSubjectGuidanceMaterial(e, t) {
    return this.http.delete(`${this.programBase}${n.curriculum.subjects}/${e}/guidance-materials/${t}`);
  }
  getTopicsBySubject(e, t = 0, r = 10) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.subjects}/${e}/topics`, { params: s });
  }
  getTopics(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.programBase}${n.curriculum.topics}`, { params: r });
  }
  getTopicsBySubjectId(e, t = 0, r = 10) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.subjects}/${e}/topics`, { params: s });
  }
  getTopicById(e) {
    return this.http.get(`${this.programBase}${n.curriculum.topics}/${e}`);
  }
  getTopicsByIds(e) {
    return this.http.post(`${this.programBase}${n.curriculum.topics}/batch-by-ids`, { ids: e });
  }
  createTopic(e) {
    return this.http.post(`${this.programBase}${n.curriculum.topics}`, e);
  }
  updateTopic(e, t) {
    return this.http.put(`${this.programBase}${n.curriculum.topics}/${e}`, t);
  }
  deleteTopic(e) {
    return this.http.delete(`${this.programBase}${n.curriculum.topics}/${e}`);
  }
  getLearningObjectivesByTopic(e, t = 0, r = 10) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.topics}/${e}/learning-objectives`, { params: s });
  }
  getLessons(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.programBase}${n.curriculum.lessons}`, { params: r });
  }
  getLessonsByTopic(e) {
    return this.http.get(`${this.programBase}${n.curriculum.topics}/${e}/lessons`);
  }
  getLessonsBySubject(e) {
    return this.http.get(`${this.programBase}${n.curriculum.subjects}/${e}/lessons`);
  }
  getLessonById(e) {
    return this.http.get(`${this.programBase}${n.curriculum.lessons}/${e}`);
  }
  getLessonsByIds(e) {
    return this.http.post(`${this.programBase}${n.curriculum.lessons}/batch-by-ids`, { ids: e });
  }
  getLessonNextOrderIndex(e) {
    return this.http.get(`${this.programBase}${n.curriculum.lessons}/next-order-index`, { params: new o().set("topicId", e) });
  }
  createLesson(e) {
    return this.http.post(`${this.programBase}${n.curriculum.lessons}`, e);
  }
  updateLesson(e, t) {
    return this.http.put(`${this.programBase}${n.curriculum.lessons}/${e}`, t);
  }
  deleteLesson(e) {
    return this.http.delete(`${this.programBase}${n.curriculum.lessons}/${e}`);
  }
  getLessonResources(e) {
    return this.http.get(`${this.programBase}${n.curriculum.lessons}/${e}/resources`);
  }
  uploadLessonResource(e, t, r, s, i, c, d, $, f, h, E) {
    let A = new FormData();
    return Array.isArray(t) ? (t.forEach((G) => A.append("files", G)), t.length > 0 && A.append("file", t[0])) : A.append("file", t), r && A.append("nativeFile", r), A.append("titleEn", s), A.append("titleNative", i), A.append("description", c), A.append("resourceType", d), A.append("isPrimary", String($)), A.append("orderIndex", String(f)), A.append("downloadable", String(h)), A.append("isVisibleToLearners", String(E)), this.http.post(`${this.programBase}${n.curriculum.lessons}/${e}/resources/upload`, A);
  }
  deleteLessonResource(e, t) {
    return this.http.delete(`${this.programBase}${n.curriculum.lessons}/${e}/resources/${t}`);
  }
  updateResource(e, t) {
    return this.http.put(`${this.programBase}/program/api/resources/${e}`, t);
  }
  getSubjectCurriculum(e) {
    return this.http.get(`${this.programBase}${n.curriculum.subjects}/${e}/curriculum`);
  }
  getLearningObjectives(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.programBase}${n.curriculum.learningObjectives}`, { params: r });
  }
  getLearningObjectivesByTopicId(e, t = 0, r = 10) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.programBase}${n.curriculum.topics}/${e}/learning-objectives`, { params: s });
  }
  getLearningObjectiveById(e) {
    return this.http.get(`${this.programBase}${n.curriculum.learningObjectives}/${e}`);
  }
  createLearningObjective(e) {
    return this.http.post(`${this.programBase}${n.curriculum.learningObjectives}`, e);
  }
  updateLearningObjective(e, t) {
    return this.http.put(`${this.programBase}${n.curriculum.learningObjectives}/${e}`, t);
  }
  deleteLearningObjective(e) {
    return this.http.delete(`${this.programBase}${n.curriculum.learningObjectives}/${e}`);
  }
  getTopicResources(e) {
    return this.http.get(`${this.programBase}${n.curriculum.topics}/${e}/resources`);
  }
  uploadTopicResource(e, t, r, s, i, c, d, $, f = false) {
    let h = new FormData();
    return h.append("file", t), r && h.append("nativeFile", r), h.append("titleEn", s), h.append("titleNative", i), h.append("description", c), h.append("isPrimary", String(f)), h.append("downloadable", String(d)), h.append("isVisibleToLearners", String($)), this.http.post(`${this.programBase}${n.curriculum.topics}/${e}/resources`, h);
  }
  deleteTopicResource(e, t) {
    return this.http.delete(`${this.programBase}${n.curriculum.topics}/${e}/resources/${t}`);
  }
  getGameContentAll() {
    return this.http.get(this.assessmentUrl(`${n.gameContent.base}/all`));
  }
  getGameContentByTopic(e, t) {
    let r = this.assessmentUrl(`${n.gameContent.base}/topic/${e}`);
    return t && (r += `?gameType=${t}`), this.http.get(r);
  }
  getGameContentBySubject(e) {
    return this.http.get(this.assessmentUrl(`${n.gameContent.base}/subject/${e}`));
  }
  getGameContentById(e) {
    return this.http.get(this.assessmentUrl(`${n.gameContent.base}/${e}`));
  }
  createGameContent(e) {
    return this.http.post(this.assessmentUrl(`${n.gameContent.base}/save`), e);
  }
  updateGameContent(e, t) {
    return this.http.put(this.assessmentUrl(`${n.gameContent.base}/${e}`), t);
  }
  deleteGameContent(e) {
    return this.http.delete(this.assessmentUrl(`${n.gameContent.base}/delete/${e}`));
  }
  assessmentUrl(e) {
    let t = this.assessmentBase.replace(/\/$/, ""), r = e.startsWith("/") ? e : `/${e}`, s = t.endsWith("/assessment") && r.startsWith("/assessment/") ? r.replace(/^\/assessment/, "") : r;
    return `${t}${s}`;
  }
  toProgramStageApiPayload(e) {
    let c = e, { mandatoryInternship: t, isMandatoryInternship: r, internshipDomains: s } = c, i = B(c, ["mandatoryInternship", "isMandatoryInternship", "internshipDomains"]);
    return g(p({}, i), { isMandatoryInternship: typeof t == "boolean" ? t : !!r, internshipDomains: Array.isArray(s) ? s.map((d) => ({ domainCode: typeof d?.domainCode == "string" ? d.domainCode.trim() : "" })).filter((d) => !!d.domainCode) : [] });
  }
  withProgramStageMeta(e) {
    if (!e) return e;
    let t = this.getProgramStageMetaMap(), r = (i) => this.applyProgramStageMeta(i, t), s = e;
    return Array.isArray(s) ? s.map((i) => r(i)) : Array.isArray(s?.data?.content) ? g(p({}, s), { data: g(p({}, s.data), { content: s.data.content.map((i) => r(i)) }) }) : Array.isArray(s?.data) ? g(p({}, s), { data: s.data.map((i) => r(i)) }) : Array.isArray(s?.content) ? g(p({}, s), { content: s.content.map((i) => r(i)) }) : this.isProgramStageLike(s?.data) ? g(p({}, s), { data: r(s.data) }) : this.isProgramStageLike(s) ? r(s) : e;
  }
  applyProgramStageMeta(e, t) {
    if (!e || typeof e != "object") return e;
    let r = e.id ? this.normalizeId(e.id) : null, s = r ? t[r] : void 0, c = typeof e.isMandatoryInternship == "boolean" || typeof e.mandatoryInternship == "boolean" ? typeof e.mandatoryInternship == "boolean" ? e.mandatoryInternship : !!e.isMandatoryInternship : s?.mandatoryInternship ?? false, d = Array.isArray(e.internshipDomains) ? e.internshipDomains : s?.internshipDomains ?? [];
    return g(p({}, e), { mandatoryInternship: c, isMandatoryInternship: c, internshipDomains: d });
  }
  saveProgramStageMeta(e, t) {
    let r = this.normalizeId(e);
    if (!r) return;
    let s = this.getProgramStageMetaMap();
    s[r] = { mandatoryInternship: !!(t.mandatoryInternship ?? t.isMandatoryInternship), internshipDomains: Array.isArray(t.internshipDomains) ? t.internshipDomains.map((i) => ({ id: typeof i?.id == "string" ? i.id : void 0, domainCode: typeof i?.domainCode == "string" ? i.domainCode.trim() : "", createdAt: typeof i?.createdAt == "string" ? i.createdAt : void 0, updatedAt: typeof i?.updatedAt == "string" ? i.updatedAt : void 0 })).filter((i) => !!i.domainCode) : [] }, this.setProgramStageMetaMap(s);
  }
  deleteProgramStageMeta(e) {
    let t = this.normalizeId(e);
    if (!t) return;
    let r = this.getProgramStageMetaMap();
    r[t] && (delete r[t], this.setProgramStageMetaMap(r));
  }
  extractProgramStageId(e) {
    let t = e?.data ?? e;
    return !t || typeof t != "object" || Array.isArray(t) ? null : this.normalizeId(t.id);
  }
  isProgramStageLike(e) {
    return !e || typeof e != "object" || Array.isArray(e) ? false : "id" in e && "stageCode" in e && "programId" in e || "nameEn" in e && "nameNative" in e && "orderIndex" in e;
  }
  normalizeId(e) {
    if (typeof e != "string") return null;
    let t = e.trim();
    return t || null;
  }
  getProgramStageMetaMap() {
    try {
      let e = localStorage.getItem(this.programStageMetaStorageKey);
      if (!e) return {};
      let t = JSON.parse(e);
      return !t || typeof t != "object" || Array.isArray(t) ? {} : t;
    } catch {
      return {};
    }
  }
  setProgramStageMetaMap(e) {
    try {
      localStorage.setItem(this.programStageMetaStorageKey, JSON.stringify(e));
    } catch {
    }
  }
  static \u0275fac = function(t) {
    return new (t || l)(v(I));
  };
  static \u0275prov = b({ token: l, factory: l.\u0275fac, providedIn: "root" });
};
function u(l8, e, t) {
  let r = (l8 || "").replace(/\/+$/, ""), s = e.startsWith("/") ? e : `/${e}`, i = t.startsWith("/") ? t : `/${t}`;
  return r.endsWith(i) && s.startsWith(`${i}/`) ? `${r}${s.slice(i.length)}` : `${r}${s}`;
}
var P = class l2 {
  constructor(e) {
    this.http = e;
  }
  courseBase = n.courseApiBaseUrl ?? n.courseServiceBaseUrl ?? n.baseUrl;
  coursesBase = u(this.courseBase, "/course/api/v1/courses", "/course");
  getAllCourses() {
    return this.http.get(`${this.coursesBase}/all`).pipe(a((e) => this.normalizeCourseResponse(e)));
  }
  getCourseById(e) {
    return this.http.get(`${this.coursesBase}/${e}`).pipe(a((t) => this.normalizeCourseResponse(t)));
  }
  getAllClasses() {
    return this.http.get(u(this.courseBase, n.courseManagement.classes, "/course"));
  }
  createCourse(e) {
    return this.http.post(`${this.coursesBase}/save`, this.toCourseApiPayload(e)).pipe(a((t) => this.normalizeCourseResponse(t)));
  }
  updateCourse(e, t) {
    return this.http.put(`${this.coursesBase}/update/${e}`, this.toCourseApiPayload(t)).pipe(a((r) => this.normalizeCourseResponse(r)));
  }
  detachClass(e) {
    return this.http.put(`${this.coursesBase}/${e}/detach-class`, null).pipe(a((t) => this.normalizeCourseResponse(t)));
  }
  deleteCourse(e) {
    return this.http.delete(`${this.coursesBase}/delete/${e}`);
  }
  publishCourse(e) {
    return this.http.post(`${this.coursesBase}/${e}/publish`, null).pipe(a((t) => this.normalizeCourseResponse(t)));
  }
  getCoursesByClassId(e) {
    return this.http.get(`${u(this.courseBase, n.courseManagement.coursesByClass, "/course")}/${e}`).pipe(a((t) => this.normalizeCourseResponse(t)));
  }
  getCoursesByClassSameSchoolProgramStage(e) {
    return this.http.get(`${u(this.courseBase, n.courseManagement.coursesByClass, "/course")}/${e}/same-school-program-stage`).pipe(a((t) => this.normalizeCourseResponse(t)));
  }
  getCoursesByCohortId(e) {
    return this.getCoursesByClassId(e);
  }
  getEnrollmentStatusByClassAndLearner(e, t) {
    return this.http.get(`${this.coursesBase}/class/${e}/learner/${t}/enrollment-status`).pipe(a((r) => r?.data ?? []));
  }
  getEnrolledLearnerIdsByCourse(e) {
    let t = e?.trim();
    return t ? this.http.get(`${this.coursesBase}/${t}/enrolled-learners`).pipe(a((r) => r?.data ?? [])) : m([]);
  }
  enrollLearnerInCourse(e, t) {
    return this.http.post(`${this.coursesBase}/${e}/enroll/${t}`, null);
  }
  unenrollLearnerFromCourse(e, t) {
    return this.http.post(`${this.coursesBase}/${e}/unenroll/${t}`, null);
  }
  getCourseMaterials(e) {
    return this.http.get(`${u(this.courseBase, n.courseManagement.courseMaterialsByCourse, "/course")}/${e}`);
  }
  getConferenceByCourse(e) {
    return this.http.get(`${u(this.courseBase, "/course/api/v1/conferences", "/course")}/course/${e}`).pipe(a((t) => t?.data ?? null));
  }
  getConferenceOccurrences(e, t = 0, r = 20) {
    return this.http.get(`${u(this.courseBase, "/course/api/v1/conference-occurrences", "/course")}/conference/${e}?page=${t}&size=${r}`).pipe(a((s) => s?.data ?? { content: [], number: t, totalPages: 0 }));
  }
  uploadCourseMaterial(e, t, r) {
    let s = new FormData();
    return s.append("file", t), s.append("nativeFile", r), s.append("courseId", e.courseId), s.append("lessonId", e.lessonId), s.append("titleEn", e.titleEn), s.append("titleNative", e.titleNative ?? ""), s.append("description", e.description ?? ""), s.append("downloadable", String(e.downloadable)), s.append("visibleToLearners", String(e.visibleToLearners)), e.orderIndex != null && s.append("orderIndex", String(e.orderIndex)), e.topicId && s.append("topicId", e.topicId), e.courseResourceId && s.append("courseResourceId", e.courseResourceId), s.append("uploadedBy", e.uploadedBy ?? "Admin"), this.http.post(u(this.courseBase, n.courseManagement.courseMaterialsSave, "/course"), s);
  }
  deleteCourseMaterial(e) {
    return this.http.delete(`${u(this.courseBase, n.courseManagement.courseMaterialsDelete, "/course")}/${e}`);
  }
  updateCourseMaterial(e, t) {
    return this.http.put(`${this.coursesBase.replace("/courses", "/course-materials")}/update/${e}`, t);
  }
  toCourseApiPayload(e) {
    let t = this.resolveRequirementType(e.requirementType) ?? "MANDATORY", r = g(p({}, e), { termId: e.termId ?? null, requirementType: t, startDate: this.normalizeDate(e.startDate) ?? e.startDate, expiryDate: this.normalizeDate(e.expiryDate) ?? e.expiryDate, canEnrollUntil: this.normalizeDate(e.canEnrollUntil) });
    return r.cohortId ? r : g(p({}, r), { cohortId: null });
  }
  normalizeCourseResponse(e) {
    if (!e) return e;
    let t = (s) => this.normalizeCourseShape(s), r = e;
    return Array.isArray(r) ? r.map((s) => t(s)) : Array.isArray(r?.data?.content) ? g(p({}, r), { data: g(p({}, r.data), { content: r.data.content.map((s) => t(s)) }) }) : Array.isArray(r?.data) ? g(p({}, r), { data: r.data.map((s) => t(s)) }) : Array.isArray(r?.content) ? g(p({}, r), { content: r.content.map((s) => t(s)) }) : this.isCourseLike(r?.data) ? g(p({}, r), { data: t(r.data) }) : this.isCourseLike(r) ? t(r) : e;
  }
  normalizeCourseShape(e) {
    if (!e || typeof e != "object") return e;
    let t = e, r = this.resolveRequirementType(e.requirementType ?? e.courseRequirement ?? t?.requirement ?? t?.courseRequirementType ?? null) ?? "MANDATORY", s = this.normalizeDate(e.startDate), i = this.normalizeDate(e.expiryDate), c = this.normalizeDate(e.canEnrollUntil), d = !!i, $ = (t?.prerequisite ?? e.prerequisite ?? null)?.toString().trim() || null, f = (t?.prerequisiteNative ?? e.prerequisiteNative ?? $ ?? null)?.toString().trim() || null, h = (t?.courseDescription ?? e.courseDescription ?? null)?.toString().trim() || null, E = (t?.courseDescriptionNative ?? e.courseDescriptionNative ?? h ?? null)?.toString().trim() || null;
    return g(p({}, e), { requirementType: r, startDate: s, hasExpiryDate: d, expiryDate: i, canEnrollUntil: c, courseRequirement: r, courseDescription: h, courseDescriptionNative: E, prerequisite: $, prerequisiteNative: f });
  }
  isCourseLike(e) {
    return !e || typeof e != "object" || Array.isArray(e) ? false : "id" in e && "subjectId" in e && "instructorId" in e || "courseNameEn" in e && "courseNameNative" in e;
  }
  normalizeDate(e) {
    if (typeof e != "string") return null;
    let t = e.trim();
    return t ? t.length >= 10 ? t.slice(0, 10) : t : null;
  }
  resolveRequirementType(e) {
    if (typeof e != "string") return null;
    let t = e.trim().toUpperCase();
    return t === "OPTIONAL" ? "OPTIONAL" : t === "MANDATORY" ? "MANDATORY" : null;
  }
  static \u0275fac = function(t) {
    return new (t || l2)(v(I));
  };
  static \u0275prov = b({ token: l2, factory: l2.\u0275fac, providedIn: "root" });
};
var x = class l3 {
  constructor(e) {
    this.http = e;
  }
  instructorBase = u(n.instructorServiceBaseUrl ?? n.baseUrl, n.instructorManagement.instructors, "/instructor");
  courseBase = u(n.courseApiBaseUrl ?? n.courseServiceBaseUrl ?? n.baseUrl, n.classManagement.classInstructors, "/course");
  getInstructors(e = 0, t = 20) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(this.instructorBase, { params: r });
  }
  getInstructorById(e) {
    return this.http.get(`${this.instructorBase}/${e}`);
  }
  createInstructor(e) {
    return this.http.post(this.instructorBase, e);
  }
  updateInstructor(e, t) {
    return this.http.patch(`${this.instructorBase}/${e}`, t);
  }
  deleteInstructor(e) {
    return this.http.delete(`${this.instructorBase}/${e}`);
  }
  getEligibleClassInstructors(e, t) {
    let r = new o().set("schoolId", e).set("programId", t);
    return this.http.get(`${this.courseBase}/eligible`, { params: r });
  }
  static \u0275fac = function(t) {
    return new (t || l3)(v(I));
  };
  static \u0275prov = b({ token: l3, factory: l3.\u0275fac, providedIn: "root" });
};
var w = class l4 {
  constructor(e) {
    this.http = e;
  }
  courseBase = n.courseApiBaseUrl ?? n.courseServiceBaseUrl ?? n.baseUrl;
  ep = n.cohortManagement?.cohorts ?? "/course/api/v1/cohorts";
  cohortLearnersEp = "/course/api/v1/cohort-learners";
  get cohortsUrl() {
    return u(this.courseBase, this.ep, "/course");
  }
  cohortsListUrl(e = 0, t = 2e3, r = {}) {
    let s = new o().set("page", String(e)).set("size", String(t));
    return r.schoolId && (s = s.set("schoolId", r.schoolId)), r.programId && (s = s.set("programId", r.programId)), r.programStageId && (s = s.set("programStageId", r.programStageId)), r.academicYearId && (s = s.set("academicYearId", r.academicYearId)), `${this.cohortsUrl}?${s.toString()}`;
  }
  getCohorts(e = 0, t = 2e3, r = {}) {
    return this.http.get(this.cohortsListUrl(e, t, r));
  }
  getCohortById(e) {
    return this.http.get(`${this.cohortsUrl}/${e}`);
  }
  createCohort(e) {
    return this.http.post(this.cohortsUrl, e);
  }
  updateCohort(e, t) {
    return this.http.put(`${this.cohortsUrl}/${e}`, t);
  }
  deleteCohort(e) {
    return this.http.delete(`${this.cohortsUrl}/${e}`);
  }
  getCohortLearnersByCohortId(e) {
    return this.http.get(`${u(this.courseBase, this.cohortLearnersEp, "/course")}/cohort/${e}`);
  }
  getAllCohortLearners(e = 0, t = 20) {
    return this.http.get(`${u(this.courseBase, this.cohortLearnersEp, "/course")}/cohort/all?page=${e}&size=${t}`);
  }
  getCohortLearnersByCohortIdAndStatus(e, t) {
    return this.http.get(`${u(this.courseBase, this.cohortLearnersEp, "/course")}/cohort/${e}/filter?status=${encodeURIComponent(t)}`);
  }
  batchEnrollCohortLearners(e, t) {
    return this.http.post(`${u(this.courseBase, this.cohortLearnersEp, "/course")}/batch-enroll`, { cohortId: e, learnerIds: t });
  }
  batchRemoveCohortLearners(e, t) {
    return this.http.delete(`${u(this.courseBase, this.cohortLearnersEp, "/course")}/batch-remove`, { body: { cohortId: e, learnerIds: t } });
  }
  deleteCohortLearner(e) {
    return this.http.delete(`${u(this.courseBase, this.cohortLearnersEp, "/course")}/${e}`);
  }
  static \u0275fac = function(t) {
    return new (t || l4)(v(I));
  };
  static \u0275prov = b({ token: l4, factory: l4.\u0275fac, providedIn: "root" });
};
var j = class l5 {
  constructor(e) {
    this.dialog = e;
  }
  openDialog(e) {
    return this.dialog.open(T, { panelClass: "abg-confirm-dialog-panel", backdropClass: "abg-confirm-dialog-backdrop", minWidth: "30rem", maxWidth: "min(32rem, calc(100vw - 2rem))", autoFocus: false, restoreFocus: false, data: { title: e.title, content: e.content } });
  }
  static \u0275fac = function(t) {
    return new (t || l5)(v(M));
  };
  static \u0275prov = b({ token: l5, factory: l5.\u0275fac, providedIn: "root" });
};
var k = class l6 {
  constructor(e) {
    this.http = e;
  }
  examDefinitions$;
  allCourses$;
  courseByIdCache = /* @__PURE__ */ new Map();
  assessmentResultsCache = /* @__PURE__ */ new Map();
  assessmentBase = u(n.assessmentServiceBaseUrl ?? n.baseUrl, "/assessment/api/v1", "/assessment");
  courseBase = u(n.courseApiBaseUrl ?? n.courseServiceBaseUrl ?? n.baseUrl, "/course/api/v1/courses", "/course");
  instructorBase = u(n.instructorServiceBaseUrl ?? n.baseUrl, "/instructor/api", "/instructor");
  getExamDefinitions() {
    return this.examDefinitions$ || (this.examDefinitions$ = N({ assessments: this.http.get(`${this.assessmentBase}/assessments/all`).pipe(a((e) => this.unwrap(e) ?? []), a((e) => e.map((t) => this.normalizeAssessment(t))), a((e) => e.filter((t) => ["EXAM", "QUIZ", "ASSIGNMENT"].includes(t.type) && ["COMPLETED", "PUBLISHED"].includes((t.status ?? "").toUpperCase())))), courses: this.getAllCourses().pipe(y(() => m([]))) }).pipe(a(({ assessments: e, courses: t }) => {
      let r = /* @__PURE__ */ new Map();
      return t.forEach((s) => {
        let i = (s.id ?? "").trim();
        i && r.set(i, s);
      }), e.map((s) => {
        let i = r.get((s.courseId ?? "").trim()) ?? null;
        return { assessment: this.enrichAssessmentWithCourse(s, i), course: i };
      });
    }), D(1))), this.examDefinitions$;
  }
  getExamCases() {
    return this.getExamDefinitions().pipe(O((e) => {
      if (e.length === 0) return m([]);
      let t = e.map((r) => N({ assessment: m(r.assessment), course: m(r.course), results: this.getAssessmentResults(r.assessment.id).pipe(y(() => m([]))) }));
      return N(t).pipe(a((r) => r.flatMap((s) => s.results.map((i) => ({ assessment: s.assessment, course: s.course, result: i })))));
    }));
  }
  getExamCasesForAssessment(e) {
    let t = e.trim();
    return t ? this.getExamSummaries().pipe(a((r) => r.find((s) => s.assessment.id === t) ?? null), O((r) => r ? this.getAssessmentResults(t).pipe(y(() => m([])), a((s) => s.map((i) => ({ assessment: r.assessment, course: r.course, result: i })))) : m([]))) : m([]);
  }
  getExamSummaries() {
    return this.http.get(`${this.assessmentBase}/assessments/admin/list-summary`).pipe(a((e) => this.unwrap(e) ?? []), a((e) => e.map((t) => {
      let r = this.normalizeAssessment(t.assessment), s = { id: r.courseId, courseNameEn: r.courseName ?? null, courseNameNative: r.courseNameNative ?? null, programId: t.programId ?? null, programNameEn: t.programNameEn ?? null, programNameNative: t.programNameNative ?? null, programmeStageId: t.programmeStageId ?? null, programmeStageNameEn: t.programmeStageNameEn ?? null, programmeStageNameNative: t.programmeStageNameNative ?? null, subjectId: t.subjectId ?? null, subjectNameEn: t.subjectNameEn ?? null, subjectNameNative: t.subjectNameNative ?? null, instructorId: r.instructorId ?? null };
      return { assessment: r, course: s, totalCases: t.totalCases ?? 0, submittedCases: t.submittedCases ?? 0, waitingApprovalCases: t.waitingApprovalCases ?? 0, completedCases: t.completedCases ?? 0, readyToReleaseCases: t.readyToReleaseCases ?? 0, needsDecisionCases: t.needsDecisionCases ?? 0, releasedCases: t.releasedCases ?? 0, pendingCases: t.pendingCases ?? 0, latestSubmittedAt: t.latestSubmittedAt ?? null };
    })));
  }
  getEligibleMarkers(e, t) {
    return !e || !t ? m([]) : this.http.post(`${this.instructorBase}/instructors/eligible-markers`, { programmeStageId: e, subjectId: t }).pipe(a((r) => this.unwrap(r) ?? []), a((r) => r.map((s) => this.normalizeEligibleMarker(s))));
  }
  updateAssessmentStatus(e, t) {
    return this.http.patch(`${this.assessmentBase}/assessments/${e}/status`, { status: t }).pipe(a((r) => this.normalizeAssessment(this.unwrap(r))));
  }
  assignMarkers(e, t) {
    return this.http.patch(`${this.assessmentBase}/assessments/${e}/markers`, t).pipe(a((r) => this.normalizeAssessment(this.unwrap(r))));
  }
  selectOfficialResult(e, t, r) {
    return this.http.post(`${this.assessmentBase}/learner-assessment-results/${e}/official-result`, { markerRole: t, adminId: r }).pipe(a((s) => this.unwrap(s)));
  }
  releaseResult(e, t) {
    return this.http.post(`${this.assessmentBase}/learner-assessment-results/${e}/release`, { adminId: t }).pipe(a((r) => this.unwrap(r)));
  }
  getDiscrepancyDashboard() {
    return this.http.get(`${this.assessmentBase}/learner-assessment-results/admin/exams/discrepancies`).pipe(a((e) => this.unwrap(e) ?? []));
  }
  getDiscrepancyDetail(e) {
    return this.http.get(`${this.assessmentBase}/learner-assessment-results/admin/exams/${e}/discrepancies`).pipe(a((t) => this.unwrap(t)));
  }
  releaseAllResults(e, t) {
    return this.http.post(`${this.assessmentBase}/learner-assessment-results/admin/exams/${e}/release-all`, { adminId: t }).pipe(a((r) => this.unwrap(r)));
  }
  resetExamCaches() {
    this.examDefinitions$ = void 0, this.allCourses$ = void 0, this.courseByIdCache.clear(), this.assessmentResultsCache.clear();
  }
  resolveAdminIdentity(e) {
    let t = e.trim();
    return t ? this.http.get(`${n.baseUrl}/sc/api/user/by-identity/${encodeURIComponent(t)}/isMaker/false`).pipe(a((r) => {
      let s = this.unwrap(r);
      return Array.isArray(s) ? s[0] ?? null : s ?? null;
    }), y(() => m(null))) : m(null);
  }
  getLearnerAssessmentResultForInstructor(e) {
    return this.http.get(`${this.assessmentBase}/learner-assessment-results/${e}/instructor`).pipe(a((t) => this.unwrap(t)));
  }
  getLearnerAttemptQuestions(e) {
    return this.http.get(`${this.assessmentBase}/learner-attempt-questions/result/${e}`).pipe(a((t) => this.unwrap(t) ?? []));
  }
  getLearnerQuestionResponses(e, t) {
    let r = new o();
    return t && (r = r.set("markerRole", t)), this.http.get(`${this.assessmentBase}/learner-question-responses/result/${e}`, { params: r }).pipe(a((s) => this.unwrap(s) ?? []));
  }
  getLearnerFileQuestionResponses(e, t) {
    let r = new o();
    return t && (r = r.set("markerRole", t)), this.http.get(`${this.assessmentBase}/learner-file-question-responses/result/${e}`, { params: r }).pipe(a((s) => this.unwrap(s) ?? []));
  }
  getQuestionBankItem(e) {
    return this.http.get(`${this.assessmentBase}/question-bank/${e}`).pipe(a((t) => this.unwrap(t) ?? null));
  }
  getQuestionAnswerOptions(e) {
    return this.http.get(`${this.assessmentBase}/question-answer-options/question/${e}`).pipe(a((t) => this.unwrap(t) ?? []));
  }
  getAssessmentQuestions(e) {
    return this.http.get(`${this.assessmentBase}/assessment-questions/assessment/${e}`).pipe(a((t) => this.unwrap(t) ?? []));
  }
  getHomeworkAttachments(e) {
    return this.http.get(`${this.assessmentBase}/homework-attachments/by-assessment/${e}`).pipe(a((t) => this.unwrap(t) ?? []));
  }
  getAssessmentPreview(e) {
    return this.http.get(`${this.assessmentBase}/assessments/${e}/preview`).pipe(a((t) => this.unwrap(t)), a((t) => this.normalizeAssessmentPreview(t)), y(() => this.getAssessmentPreviewFallback(e)));
  }
  getAllCourses() {
    return this.allCourses$ || (this.allCourses$ = this.http.get(`${this.courseBase}/all`).pipe(a((e) => this.unwrap(e) ?? []), a((e) => e.map((t) => this.normalizeCourse(t))), D(1))), this.allCourses$;
  }
  getCourseById(e) {
    if (!e) return m(null);
    let t = this.courseByIdCache.get(e);
    if (t) return t;
    let r = this.http.get(`${this.courseBase}/${e}`).pipe(a((s) => this.unwrap(s) ?? null), D(1));
    return this.courseByIdCache.set(e, r), r;
  }
  getAssessmentResults(e) {
    let t = this.assessmentResultsCache.get(e);
    if (t) return t;
    let r = this.http.get(`${this.assessmentBase}/learner-assessment-results/assessment/${e}/instructor`).pipe(a((s) => this.unwrap(s) ?? []), D(1));
    return this.assessmentResultsCache.set(e, r), r;
  }
  getAssessmentPreviewFallback(e) {
    return N({ assessmentQuestions: this.getAssessmentQuestions(e).pipe(y(() => m([]))), homeworkAttachments: this.getHomeworkAttachments(e).pipe(y(() => m([]))) }).pipe(O(({ assessmentQuestions: t, homeworkAttachments: r }) => {
      let s = [...t].sort((i, c) => (i.orderIndex ?? 0) - (c.orderIndex ?? 0));
      return s.length ? N(s.map((i) => N({ question: this.getQuestionBankItem(i.questionId).pipe(y(() => m(null))), options: this.getQuestionAnswerOptions(i.questionId).pipe(y(() => m([]))) }).pipe(a(({ question: c, options: d }) => ({ assessmentQuestion: i, question: c, options: [...d].sort(($, f) => ($.orderIndex ?? 0) - (f.orderIndex ?? 0)) }))))).pipe(a((i) => ({ assessmentQuestions: i, homeworkAttachments: r }))) : m({ assessmentQuestions: [], homeworkAttachments: r });
    }), a((t) => this.normalizeAssessmentPreview(t)));
  }
  normalizeAssessmentPreview(e) {
    return { assessmentQuestions: (e?.assessmentQuestions ?? []).map((t) => ({ assessmentQuestion: t.assessmentQuestion, question: t.question ?? null, options: [...t.options ?? []].sort((r, s) => (r.orderIndex ?? 0) - (s.orderIndex ?? 0)) })).sort((t, r) => (t.assessmentQuestion.orderIndex ?? 0) - (r.assessmentQuestion.orderIndex ?? 0)), homeworkAttachments: e?.homeworkAttachments ?? [] };
  }
  unwrap(e) {
    if (!e) return null;
    let t = e;
    return t.data ?? t.content ?? e;
  }
  normalizeEligibleMarker(e) {
    let t = e, r = e.instructorId ?? t.instructorId ?? e.id ?? null, s = e.userId ?? t.userId ?? t.user?.id ?? null;
    return g(p({}, e), { id: r ?? e.id, instructorId: r, userId: s, userName: e.userName ?? e.username ?? t.user?.userName ?? t.user?.username ?? null, username: e.username ?? e.userName ?? t.user?.username ?? t.user?.userName ?? null, displayNameEn: e.displayNameEn ?? e.display_name_en ?? t.user?.displayNameEn ?? t.user?.display_name_en ?? null, display_name_en: e.display_name_en ?? e.displayNameEn ?? t.user?.display_name_en ?? t.user?.displayNameEn ?? null, displayNameNative: e.displayNameNative ?? e.display_name_native ?? t.user?.displayNameNative ?? t.user?.display_name_native ?? null, display_name_native: e.display_name_native ?? e.displayNameNative ?? t.user?.display_name_native ?? t.user?.displayNameNative ?? null, email: e.email ?? t.user?.email ?? null });
  }
  normalizeAssessment(e) {
    let t = e.firstMarkerId ?? e.instructorId ?? null, r = e.firstMarkerName ?? e.instructorName ?? null, s = e.firstMarkerNameNative ?? e.instructorNameNative ?? null;
    return g(p({}, e), { firstMarkerId: t, firstMarkerName: r, firstMarkerNameNative: s });
  }
  normalizeCourse(e) {
    let t = e;
    return g(p({}, e), { courseNameEn: e.courseNameEn ?? t.courseName ?? t.course_name_en ?? null, courseNameNative: e.courseNameNative ?? t.course_name_native ?? null, programNameEn: e.programNameEn ?? t.programName ?? t.program_name_en ?? null, programNameNative: e.programNameNative ?? t.program_name_native ?? null, programmeStageNameEn: e.programmeStageNameEn ?? t.programmeStageName ?? t.programme_stage_name_en ?? null, programmeStageNameNative: e.programmeStageNameNative ?? t.programme_stage_name_native ?? null, subjectNameEn: e.subjectNameEn ?? t.subjectName ?? t.subject_name_en ?? null, subjectNameNative: e.subjectNameNative ?? t.subject_name_native ?? null });
  }
  enrichAssessmentWithCourse(e, t) {
    return t ? g(p({}, e), { courseName: e.courseName ?? t.courseNameEn ?? null, courseNameNative: e.courseNameNative ?? t.courseNameNative ?? null }) : e;
  }
  static \u0275fac = function(t) {
    return new (t || l6)(v(I));
  };
  static \u0275prov = b({ token: l6, factory: l6.\u0275fac, providedIn: "root" });
};
var z = class l7 {
  constructor(e) {
    this.http = e;
  }
  learnerBase = n.learnerServiceBaseUrl ?? n.baseUrl;
  getLearners(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learners}`, { params: r });
  }
  getLearnerById(e) {
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learners}/${e}`).pipe(a((t) => (t?.data && t.data.username !== void 0 && t.data.userName === void 0 && (t.data.userName = t.data.username), t)));
  }
  searchLearners(e, t = 0, r = 20) {
    let s = new o().set("query", e).set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learners}/search`, { params: s });
  }
  getLearnersByStatus(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learners}/status/${e}`, { params: s });
  }
  getLearnersBySchoolAndProgramme(e, t, r, s = 0, i = 20) {
    let c = new o().set("schoolId", e).set("programmeId", t).set("page", s).set("size", i);
    return r && (c = c.set("programStageId", r)), this.http.get(`${this.learnerBase}${n.learnerManagement.learnersBySchoolAndProgramme}`, { params: c });
  }
  createLearner(e) {
    return this.http.post(`${this.learnerBase}${n.learnerManagement.learners}`, e);
  }
  updateLearner(e, t) {
    return this.http.put(`${this.learnerBase}${n.learnerManagement.learners}/${e}`, t);
  }
  deleteLearner(e) {
    return this.http.delete(`${this.learnerBase}${n.learnerManagement.learners}/${e}`);
  }
  getGuardians(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.guardians}`, { params: r });
  }
  getGuardianById(e) {
    return this.http.get(`${this.learnerBase}${n.learnerManagement.guardians}/${e}`);
  }
  getGuardianLearnerMappings(e) {
    return this.http.get(`${this.learnerBase}${n.learnerManagement.guardianLearnerMappings}/${e}/mappings`);
  }
  searchGuardians(e, t = 0, r = 20) {
    let s = new o().set("query", e).set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.guardians}/search`, { params: s });
  }
  createGuardian(e) {
    return this.http.post(`${this.learnerBase}${n.learnerManagement.guardians}`, e);
  }
  updateGuardian(e, t) {
    return this.http.put(`${this.learnerBase}${n.learnerManagement.guardians}/${e}`, t);
  }
  deleteGuardian(e) {
    return this.http.delete(`${this.learnerBase}${n.learnerManagement.guardians}/${e}`);
  }
  getLearnerGuardians(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learnerGuardians}`, { params: r });
  }
  getLearnerGuardiansByLearner(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learnerGuardians}/learner/${e}`, { params: s });
  }
  getLearnerGuardiansByGuardian(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.learnerGuardians}/guardian/${e}`, { params: s });
  }
  createLearnerGuardian(e) {
    return this.http.post(`${this.learnerBase}${n.learnerManagement.learnerGuardians}`, e);
  }
  updateLearnerGuardian(e, t) {
    return this.http.put(`${this.learnerBase}${n.learnerManagement.learnerGuardians}/${e}`, t);
  }
  deleteLearnerGuardian(e) {
    return this.http.delete(`${this.learnerBase}${n.learnerManagement.learnerGuardians}/${e}`);
  }
  getProgramEnrollments(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.programEnrollments}`, { params: r });
  }
  getProgramEnrollmentById(e) {
    return this.http.get(`${this.learnerBase}${n.learnerManagement.programEnrollments}/${e}`);
  }
  getProgramEnrollmentsByLearner(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.programEnrollments}/learner/${e}`, { params: s });
  }
  getProgramEnrollmentsByStatus(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.programEnrollments}/status/${e}`, { params: s });
  }
  createProgramEnrollment(e) {
    return this.http.post(`${this.learnerBase}${n.learnerManagement.programEnrollments}`, e);
  }
  updateProgramEnrollment(e, t) {
    return this.http.put(`${this.learnerBase}${n.learnerManagement.programEnrollments}/${e}`, t);
  }
  deleteProgramEnrollment(e) {
    return this.http.delete(`${this.learnerBase}${n.learnerManagement.programEnrollments}/${e}`);
  }
  checkLearnerHasActiveEnrollment(e) {
    return this.http.get(`${this.learnerBase}${n.learnerManagement.programEnrollments}/learner/${e}/has-active`);
  }
  getCourseEnrollments(e = 0, t = 10) {
    let r = new o().set("page", e).set("size", t);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.courseEnrollments}`, { params: r });
  }
  getCourseEnrollmentById(e) {
    return this.http.get(`${this.learnerBase}${n.learnerManagement.courseEnrollments}/${e}`);
  }
  getCourseEnrollmentsByLearner(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.courseEnrollments}/learner/${e}`, { params: s });
  }
  getCourseEnrollmentsByStatus(e, t = 0, r = 20) {
    let s = new o().set("page", t).set("size", r);
    return this.http.get(`${this.learnerBase}${n.learnerManagement.courseEnrollments}/status/${e}`, { params: s });
  }
  createCourseEnrollment(e) {
    return this.http.post(`${this.learnerBase}${n.learnerManagement.courseEnrollments}`, e);
  }
  updateCourseEnrollment(e, t) {
    return this.http.put(`${this.learnerBase}${n.learnerManagement.courseEnrollments}/${e}`, t);
  }
  deleteCourseEnrollment(e) {
    return this.http.delete(`${this.learnerBase}${n.learnerManagement.courseEnrollments}/${e}`);
  }
  static \u0275fac = function(t) {
    return new (t || l7)(v(I));
  };
  static \u0275prov = b({ token: l7, factory: l7.\u0275fac, providedIn: "root" });
};
export { L as a, z as b, u as c, P as d, x as e, w as f, j as g, k as h };
