import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environments';

export interface GuardianLearnerDto {
  learnerId?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  userName?: string | null;
  mobile?: string | null;
  displayNameEn?: string | null;
  displayNameNative?: string | null;
  dob?: string | null;
  learnerNumber?: string | null;
  preferredLanguage?: string | null;
  timezone?: string | null;
  strengths?: string[] | null;
  weaknesses?: string[] | null;
  interests?: string[] | null;
  goals?: string[] | null;
}

interface ApiResponse<T> {
  code?: number;
  message?: string;
  data?: T;
}

interface PagedData<T> {
  content?: T[];
  totalElements?: number;
  totalPages?: number;
  size?: number;
  number?: number;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  empty?: boolean;
}

export interface GuardianLearnersPage {
  content: GuardianLearnerDto[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface LearnerStudyStatsDto {
  todayMinutes: number;
  weekMinutes: number;
  last7Days: Array<{ date: string; minutes: number }>;
}

export interface LearnerLoginStatsDto {
  currentStreak: number;
  daysActiveThisMonth: number;
  totalDaysInMonth: number;
}

export interface LearnerSettingsDto {
  bedtimeEnabled: boolean;
  bedtimeTime: string;
  breakReminderEnabled: boolean;
  breakIntervalOption: string;
  breakCustomMinutes: number;
}

export interface CourseCardDto {
  courseId?: string | null;
  courseNameEn?: string | null;
  courseNameNative?: string | null;
  courseType?: string | null;
  courseCategory?: string | null;
  subjectType?: string | null;
  requirementType?: string | null;
  mandatory?: boolean | null;
  isMandatory?: boolean | null;
  elective?: boolean | null;
  isElective?: boolean | null;
  instructorId?: string | null;
  instructorDisplayNameEn?: string | null;
  instructorDisplayNameNative?: string | null;
  topicId?: string | null;
  topicDescriptionEn?: string | null;
  topicDescriptionNative?: string | null;
  publishedStatus?: string | null;
}

export interface ClassWithCoursesDto {
  classId?: string | null;
  classNameEn?: string | null;
  classNameNative?: string | null;
  schoolId?: string | null;
  schoolNameEn?: string | null;
  subjectId?: string | null;
  subjectNameEn?: string | null;
  subjectNameNative?: string | null;
  programId?: string | null;
  programNameEn?: string | null;
  programStageId?: string | null;
  programStageNameEn?: string | null;
  programStageNameNative?: string | null;
  courses?: CourseCardDto[] | null;
}

export interface LearnerCourseDto {
  id?: string | null;
  classId?: string | null;
  courseType?: string | null;
  courseCategory?: string | null;
  subjectType?: string | null;
  requirementType?: string | null;
  mandatory?: boolean | null;
  isMandatory?: boolean | null;
  elective?: boolean | null;
  isElective?: boolean | null;
  publishedStatus?: string | null;
  programmeStageId?: string | null;
  programmeStageNameEn?: string | null;
  programmeStageNameNative?: string | null;
  subjectId?: string | null;
  subjectNameEn?: string | null;
  subjectNameNative?: string | null;
  topicId?: string | null;
  topicDescriptionEn?: string | null;
  topicDescriptionNative?: string | null;
  instructorId?: string | null;
  instructorDisplayNameEn?: string | null;
  instructorDisplayNameNative?: string | null;
  academicYearId?: string | null;
  academicYearDescription?: string | null;
  schoolId?: string | null;
  schoolNameEn?: string | null;
  schoolNameNative?: string | null;
  term?: string | null;
  courseNameEn?: string | null;
  courseNameNative?: string | null;
  status?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  isDeleted?: boolean | null;
}

export interface CourseCatalogDto {
  id?: string | null;
  courseId?: string | null;
  courseNameEn?: string | null;
  courseNameNative?: string | null;
  courseType?: string | null;
  courseCategory?: string | null;
  subjectType?: string | null;
  requirementType?: string | null;
  mandatory?: boolean | null;
  isMandatory?: boolean | null;
  elective?: boolean | null;
  isElective?: boolean | null;
}

@Injectable({
  providedIn: 'root',
})
export class GuardianLearnersService {
  private readonly headers = new HttpHeaders({ 'X-User-Role': 'GUARDIAN' });
  private readonly learnerEndpoints = environment.endpoints.learnerManagement;
  private readonly learnerBaseUrl =
    (environment as any).learnerBaseUrl || `${environment.baseUrl.replace(/\/$/, '')}/learner`;

  constructor(private readonly http: HttpClient) {}

  getLearnersByGuardian(
    parentId: string,
    page = 0,
    size = 10,
    sort = 'displayNameEn,asc'
  ): Observable<GuardianLearnersPage> {
    return this.http
      .get<ApiResponse<PagedData<GuardianLearnerDto>> | PagedData<GuardianLearnerDto>>(
        `${this.buildLearnerUrl(this.learnerEndpoints.guardianLearners)}/${parentId}/learners`,
        {
          headers: this.headers,
          params: {
            page,
            size,
            sort,
          },
        }
      )
      .pipe(map((response) => this.normalizePage(response)));
  }

  getLearnerById(learnerId: string): Observable<GuardianLearnerDto> {
    return this.http
      .get<ApiResponse<GuardianLearnerDto> | GuardianLearnerDto>(
        `${this.buildLearnerUrl(this.learnerEndpoints.learners)}/${learnerId}`,
        { headers: this.headers }
      )
      .pipe(
        map((response) => {
          return (response as ApiResponse<GuardianLearnerDto>)?.data ?? (response as GuardianLearnerDto);
        })
      );
  }

  getClassesWithCoursesByLearner(learnerId: string): Observable<ClassWithCoursesDto[]> {
    return this.http
      .get<ApiResponse<ClassWithCoursesDto[]> | ClassWithCoursesDto[]>(
        `${environment.baseUrl}${this.learnerEndpoints.classesByLearner}/${learnerId}/with-courses`,
        { headers: this.headers }
      )
      .pipe(map((response) => this.normalizeList(response)));
  }

  getAllCourses(): Observable<CourseCatalogDto[]> {
    return this.http
      .get<ApiResponse<CourseCatalogDto[]> | CourseCatalogDto[]>(
        `${environment.baseUrl}/course/api/v1/courses/all`,
        { headers: this.headers }
      )
      .pipe(map((response) => this.normalizeList(response)));
  }

  getStudyStats(learnerId: string): Observable<LearnerStudyStatsDto> {
    return this.http
      .get<ApiResponse<LearnerStudyStatsDto> | LearnerStudyStatsDto>(
        `${this.buildLearnerUrl(this.learnerEndpoints.studySessions)}/${learnerId}/stats`,
        { headers: this.headers }
      )
      .pipe(
        map((response) => {
          const data = (response as ApiResponse<LearnerStudyStatsDto>)?.data ?? (response as LearnerStudyStatsDto);
          return {
            todayMinutes: data?.todayMinutes ?? 0,
            weekMinutes: data?.weekMinutes ?? 0,
            last7Days: data?.last7Days ?? [],
          };
        })
      );
  }

  getLoginStats(learnerId: string): Observable<LearnerLoginStatsDto> {
    return this.http
      .get<ApiResponse<LearnerLoginStatsDto> | LearnerLoginStatsDto>(
        `${this.buildLearnerUrl(this.learnerEndpoints.loginHistory)}/${learnerId}/stats`,
        { headers: this.headers }
      )
      .pipe(
        map((response) => {
          const data = (response as ApiResponse<LearnerLoginStatsDto>)?.data ?? (response as LearnerLoginStatsDto);
          return {
            currentStreak: data?.currentStreak ?? 0,
            daysActiveThisMonth: data?.daysActiveThisMonth ?? 0,
            totalDaysInMonth: data?.totalDaysInMonth ?? 0,
          };
        })
      );
  }

  getLearnerSettings(learnerId: string): Observable<LearnerSettingsDto> {
    return this.http
      .get<ApiResponse<LearnerSettingsDto> | LearnerSettingsDto>(
        `${this.buildLearnerUrl(this.learnerEndpoints.learnerSettings)}/${learnerId}`,
        { headers: this.headers }
      )
      .pipe(
        map((response) => {
          const data = (response as ApiResponse<LearnerSettingsDto>)?.data ?? (response as LearnerSettingsDto);
          return {
            bedtimeEnabled: data?.bedtimeEnabled ?? false,
            bedtimeTime: data?.bedtimeTime ?? '22:00',
            breakReminderEnabled: data?.breakReminderEnabled ?? false,
            breakIntervalOption: data?.breakIntervalOption ?? '30',
            breakCustomMinutes: data?.breakCustomMinutes ?? 60,
          };
        })
      );
  }

  getCourseEnrollmentsByLearner(
    learnerId: string,
    page = 0,
    size = 20
  ): Observable<LearnerCourseDto[]> {
    return this.http
      .get<ApiResponse<PagedData<LearnerCourseDto> | LearnerCourseDto[]> | PagedData<LearnerCourseDto> | LearnerCourseDto[]>(
        `${this.buildLearnerUrl(this.learnerEndpoints.courseEnrollments)}/learner/${learnerId}/courses`,
        {
          headers: this.headers,
          params: {
            page,
            size,
          },
        }
      )
      .pipe(map((response) => this.normalizeList(response)));
  }

  private normalizePage(
    response: ApiResponse<PagedData<GuardianLearnerDto>> | PagedData<GuardianLearnerDto>
  ): GuardianLearnersPage {
    const payload =
      (response as ApiResponse<PagedData<GuardianLearnerDto>>)?.data ||
      (response as PagedData<GuardianLearnerDto>) ||
      {};

    return {
      content: Array.isArray(payload.content) ? payload.content : [],
      totalElements: Number(payload.totalElements || 0),
      totalPages: Number(payload.totalPages || 0),
      size: Number(payload.size || 10),
      number: Number(payload.number || 0),
      first: Boolean(payload.first),
      last: Boolean(payload.last),
      numberOfElements: Number(payload.numberOfElements || 0),
      empty: Boolean(payload.empty),
    };
  }

  private normalizeList<T>(
    response: ApiResponse<PagedData<T> | T[]> | PagedData<T> | T[]
  ): T[] {
    if (Array.isArray(response)) {
      return response;
    }

    const payload =
      (response as ApiResponse<PagedData<T> | T[]>)?.data ||
      (response as PagedData<T>) ||
      {};

    if (Array.isArray(payload)) {
      return payload;
    }

    return Array.isArray(payload.content) ? payload.content : [];
  }

  private buildLearnerUrl(endpoint: string): string {
    if (endpoint.startsWith('/learner/')) {
      const normalizedBase = this.learnerBaseUrl.replace(/\/$/, '');
      const normalizedPath = endpoint.replace(/^\/learner/, '');
      return `${normalizedBase}${normalizedPath}`;
    }

    return `${environment.baseUrl}${endpoint}`;
  }
}
