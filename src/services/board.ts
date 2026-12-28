import { APIResponse } from '../api';
import { BoardService as GeneratedBoardService } from '../generated/services/board';
import { ModelsBoardThread } from './types';

export class BoardService extends GeneratedBoardService {
  async listBoardThreads(params?: {
    cursor?: string;
    offset?: number;
    limit?: number;
    sort?: string;
    includeNull?: boolean;
    /** Prefer this — axios appends `[]` to array keys; `"type[]"` becomes `type[][]` */
    type?: Array<string>;
    'type[]'?: Array<string>;
    resolved?: boolean;
    offeringRide?: boolean;
    userID?: number;
    bookID?: number;
  }): Promise<APIResponse<Array<ModelsBoardThread>>> {
    const { 'type[]': typeBracket, type, ...rest } = params || {};
    const types = type ?? typeBracket;
    return this.api.request('get', `/api/v2/board/threads`, {
      params: {
        ...rest,
        ...(types && types.length > 0 ? { type: types } : {}),
      },
    });
  }

  // Bytes of a board image; /pic needs the bearer token, so callers use an object URL
  async getBoardImage(imageID: number): Promise<Blob> {
    const token = await this.api.auth.getToken();
    return this.api.api
      .request<Blob>({
        url: `/pic/board/${imageID}.jpg`,
        headers: {
          Authorization: `Bearer ${token.token}`,
        },
        responseType: 'blob',
        validateStatus: (status: number) => status >= 200 && status < 300,
      })
      .then((response) => response.data);
  }
}
