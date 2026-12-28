/* eslint-disable */
/** Generated from WSO OpenAPI — do not edit. */
import { API, APIResponse } from '../../api';
import {
  CoursesAddMyCourseRequest,
  CoursesAreaResponse,
  CoursesAttributeResponse,
  CoursesCourseFactrakResponse,
  CoursesCourseInSemesterResponse,
  CoursesCourseRelatedResponse,
  CoursesCourseResponse,
  CoursesCourseSearchResult,
  CoursesCourseStatsResponse,
  CoursesDistributionsResponse,
  CoursesImportTranscriptRequest,
  CoursesImportTranscriptResponse,
  CoursesLinkMyReviewRequest,
  CoursesMyCourseResponse,
  CoursesMyReviewResponse,
  CoursesProfessorResponse,
  CoursesProfessorStatsResponse,
  CoursesProfessorSummaryResponse,
  CoursesSchedulerStateRequest,
  CoursesSchedulerStateResponse,
  CoursesTermCatalogResponse,
  CoursesTermResponse,
  CoursesTranscriptPreviewResponse,
  CoursesUpdateMyCourseRequest,
  ModelsFactrakSurvey,
  ModelsFactrakSurveyAvgRatings,
} from '../types';

export class CoursesService {
  protected api: API;

  constructor(api: API) {
    this.api = api;
  }

  async addMyCourse(body: CoursesAddMyCourseRequest): Promise<APIResponse<CoursesMyCourseResponse>> {
    return this.api.request('post', `/api/v2/courses/mine`, {
      data: body,
    });
  }

  async deleteMyCourse(myCourseID: number): Promise<APIResponse<any>> {
    return this.api.request('delete', `/api/v2/courses/mine/${myCourseID}`);
  }

  async getCatalogCourse(crseID: string): Promise<APIResponse<CoursesCourseResponse>> {
    return this.api.request('get', `/api/v2/courses/catalog/${crseID}`);
  }

  async getCatalogCourseRatings(crseID: string, params?: {
    professorID?: number;
  }): Promise<APIResponse<ModelsFactrakSurveyAvgRatings>> {
    return this.api.request('get', `/api/v2/courses/catalog/${crseID}/ratings`, {
      params: params,
    });
  }

  async getCatalogCourseRelated(crseID: string, params?: {
    strm?: number;
  }): Promise<APIResponse<CoursesCourseRelatedResponse>> {
    return this.api.request('get', `/api/v2/courses/catalog/${crseID}/related`, {
      params: params,
    });
  }

  async getCatalogCourseStats(crseID: string, params?: {
    professorID?: number;
  }): Promise<APIResponse<CoursesCourseStatsResponse>> {
    return this.api.request('get', `/api/v2/courses/catalog/${crseID}/stats`, {
      params: params,
    });
  }

  async getCourseInSemester(strm: number, crseID: string): Promise<APIResponse<CoursesCourseInSemesterResponse>> {
    return this.api.request('get', `/api/v2/courses/terms/${strm}/${crseID}`);
  }

  async getCourseProfessor(professorID: number): Promise<APIResponse<CoursesProfessorResponse>> {
    return this.api.request('get', `/api/v2/courses/professors/${professorID}`);
  }

  async getCourseProfessorRatings(professorID: number, params?: {
    crseID?: string;
  }): Promise<APIResponse<ModelsFactrakSurveyAvgRatings>> {
    return this.api.request('get', `/api/v2/courses/professors/${professorID}/ratings`, {
      params: params,
    });
  }

  async getCourseProfessorStats(professorID: number): Promise<APIResponse<CoursesProfessorStatsResponse>> {
    return this.api.request('get', `/api/v2/courses/professors/${professorID}/stats`);
  }

  async getCourseTermCatalog(strm: number, params?: {
    include?: string;
  }): Promise<APIResponse<CoursesTermCatalogResponse>> {
    return this.api.request('get', `/api/v2/courses/terms/${strm}`, {
      params: params,
    });
  }

  async getCourseTermFactrak(strm: number, params?: {
    includeMismatch?: boolean;
  }): Promise<APIResponse<Array<CoursesCourseFactrakResponse>>> {
    return this.api.request('get', `/api/v2/courses/terms/${strm}/factrak`, {
      params: params,
    });
  }

  async getMyDistributions(): Promise<APIResponse<CoursesDistributionsResponse>> {
    return this.api.request('get', `/api/v2/courses/mine/distributions`);
  }

  async getSchedulerState(): Promise<APIResponse<CoursesSchedulerStateResponse>> {
    return this.api.request('get', `/api/v2/courses/mine/scheduler`);
  }

  async importMyTranscript(body: CoursesImportTranscriptRequest): Promise<APIResponse<CoursesImportTranscriptResponse>> {
    return this.api.request('put', `/api/v2/courses/mine/transcript`, {
      data: body,
    });
  }

  async linkMyReview(surveyID: number, body: CoursesLinkMyReviewRequest): Promise<APIResponse<CoursesMyReviewResponse>> {
    return this.api.request('post', `/api/v2/courses/mine/reviews/${surveyID}/link`, {
      data: body,
    });
  }

  async listCourseAreas(): Promise<APIResponse<Array<CoursesAreaResponse>>> {
    return this.api.request('get', `/api/v2/courses/areas`);
  }

  async listCourseAttributes(): Promise<APIResponse<Array<CoursesAttributeResponse>>> {
    return this.api.request('get', `/api/v2/courses/attributes`);
  }

  async listCourseProfessorReviews(professorID: number, params?: {
    crseID?: string;
    limit?: number;
    offset?: number;
  }): Promise<APIResponse<Array<ModelsFactrakSurvey>>> {
    return this.api.request('get', `/api/v2/courses/professors/${professorID}/reviews`, {
      params: params,
    });
  }

  async listCourseReviews(crseID: string, params?: {
    professorID?: number;
    limit?: number;
    offset?: number;
  }): Promise<APIResponse<Array<ModelsFactrakSurvey>>> {
    return this.api.request('get', `/api/v2/courses/catalog/${crseID}/reviews`, {
      params: params,
    });
  }

  async listCourseTerms(): Promise<APIResponse<Array<CoursesTermResponse>>> {
    return this.api.request('get', `/api/v2/courses/terms`);
  }

  async listMyCourses(params?: {
    strm?: number;
  }): Promise<APIResponse<Array<CoursesMyCourseResponse>>> {
    return this.api.request('get', `/api/v2/courses/mine`, {
      params: params,
    });
  }

  async listMyReviews(): Promise<APIResponse<Array<CoursesMyReviewResponse>>> {
    return this.api.request('get', `/api/v2/courses/mine/reviews`);
  }

  async listRecentReviews(params?: {
    limit?: number;
    offset?: number;
  }): Promise<APIResponse<Array<ModelsFactrakSurvey>>> {
    return this.api.request('get', `/api/v2/courses/reviews`, {
      params: params,
    });
  }

  async previewMyTranscript(file: Blob | File | string): Promise<APIResponse<CoursesTranscriptPreviewResponse>> {
    const formData = new FormData();
    formData.append('file', file as any);
    return this.api.request('post', `/api/v2/courses/mine/transcript/preview`, {
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  async putSchedulerState(body: CoursesSchedulerStateRequest): Promise<APIResponse<CoursesSchedulerStateResponse>> {
    return this.api.request('put', `/api/v2/courses/mine/scheduler`, {
      data: body,
    });
  }

  async removeMyCourseSection(myCourseID: number, classNbr: number): Promise<APIResponse<CoursesMyCourseResponse>> {
    return this.api.request('delete', `/api/v2/courses/mine/${myCourseID}/sections/${classNbr}`);
  }

  async searchCourses(params?: {
    q?: string;
    subject?: Array<string>;
    level?: Array<number>;
    division?: Array<string>;
    distribution?: Array<string>;
    offered?: string;
    limit?: number;
    offset?: number;
  }): Promise<APIResponse<Array<CoursesCourseSearchResult>>> {
    return this.api.request('get', `/api/v2/courses/search`, {
      params: params,
    });
  }

  async searchProfessors(params?: {
    q?: string;
    area?: string;
    limit?: number;
    offset?: number;
  }): Promise<APIResponse<Array<CoursesProfessorSummaryResponse>>> {
    return this.api.request('get', `/api/v2/courses/professors`, {
      params: params,
    });
  }

  async updateMyCourse(myCourseID: number, body: CoursesUpdateMyCourseRequest): Promise<APIResponse<CoursesMyCourseResponse>> {
    return this.api.request('patch', `/api/v2/courses/mine/${myCourseID}`, {
      data: body,
    });
  }

}
