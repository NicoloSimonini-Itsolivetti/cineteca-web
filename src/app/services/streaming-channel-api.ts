import { Service, inject } from '@angular/core';
import { StreamingChannel } from '../models/streaming-channel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Service()
export class StreamingChannelApi {
  readonly API_URL = 'http://localhost:8000/api/v1';
  private http = inject(HttpClient);

  getChannelList(): Observable<StreamingChannel[]> {
    return this.http.get<StreamingChannel[]>(`${this.API_URL}/streaming-channels/`);
  }
}
