/* eslint-disable */
/** Generated from WSO OpenAPI — do not edit. */
import { API, APIResponse } from '../../api';
import {
  BoardCreateReplyParams,
  BoardCreateThreadParams,
  BoardUpdateReplyParams,
  BoardUpdateThreadParams,
  BoardVoteParams,
  ModelsBoardPoll,
  ModelsBoardPost,
  ModelsBoardPostImage,
  ModelsBoardThread,
  ModelsBook,
} from '../types';

export class BoardService {
  protected api: API;

  constructor(api: API) {
    this.api = api;
  }

  async createBoardReply(threadID: number, body: BoardCreateReplyParams): Promise<APIResponse<ModelsBoardPost>> {
    return this.api.request('post', `/api/v2/board/threads/${threadID}/replies`, {
      data: body,
    });
  }

  async createBoardThread(body: BoardCreateThreadParams): Promise<APIResponse<ModelsBoardThread>> {
    return this.api.request('post', `/api/v2/board/threads`, {
      data: body,
    });
  }

  async deleteBoardPostImage(imageID: number): Promise<APIResponse<ModelsBoardPostImage>> {
    return this.api.request('delete', `/api/v2/board/images/${imageID}`);
  }

  async deleteBoardReply(replyID: number): Promise<APIResponse<ModelsBoardPost>> {
    return this.api.request('delete', `/api/v2/board/replies/${replyID}`);
  }

  async deleteBoardThread(threadID: number): Promise<APIResponse<ModelsBoardThread>> {
    return this.api.request('delete', `/api/v2/board/threads/${threadID}`);
  }

  async flagBoardReply(replyID: number): Promise<APIResponse<any>> {
    return this.api.request('post', `/api/v2/board/replies/${replyID}/flag`);
  }

  async flagBoardThread(threadID: number): Promise<APIResponse<any>> {
    return this.api.request('post', `/api/v2/board/threads/${threadID}/flag`);
  }

  async getBoardThread(threadID: number): Promise<APIResponse<ModelsBoardThread>> {
    return this.api.request('get', `/api/v2/board/threads/${threadID}`);
  }

  async listBoardThreads(params?: {
    cursor?: string;
    offset?: number;
    limit?: number;
    sort?: string;
    includeNull?: boolean;
    "type[]"?: Array<string>;
    resolved?: boolean;
    offeringRide?: boolean;
    userID?: number;
    bookID?: number;
  }): Promise<APIResponse<Array<ModelsBoardThread>>> {
    return this.api.request('get', `/api/v2/board/threads`, {
      params: params,
    });
  }

  async searchBoardBooks(params?: {
    q: string;
    limit?: number;
  }): Promise<APIResponse<Array<ModelsBook>>> {
    return this.api.request('get', `/api/v2/board/books`, {
      params: params,
    });
  }

  async updateBoardReply(replyID: number, body: BoardUpdateReplyParams): Promise<APIResponse<ModelsBoardPost>> {
    return this.api.request('patch', `/api/v2/board/replies/${replyID}`, {
      data: body,
    });
  }

  async updateBoardThread(threadID: number, body: BoardUpdateThreadParams): Promise<APIResponse<ModelsBoardThread>> {
    return this.api.request('patch', `/api/v2/board/threads/${threadID}`, {
      data: body,
    });
  }

  async uploadBoardPostImage(postID: number, file: Blob | File | string): Promise<APIResponse<ModelsBoardPostImage>> {
    const formData = new FormData();
    formData.append('file', file as any);
    return this.api.request('post', `/api/v2/board/posts/${postID}/images`, {
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  async voteBoardPoll(threadID: number, body: BoardVoteParams): Promise<APIResponse<ModelsBoardPoll>> {
    return this.api.request('put', `/api/v2/board/threads/${threadID}/vote`, {
      data: body,
    });
  }

}
