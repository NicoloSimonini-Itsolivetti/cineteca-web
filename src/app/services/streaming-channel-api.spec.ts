import { TestBed } from '@angular/core/testing';
import { StreamingChannelApi } from './streaming-channel-api';

describe('StreamingChannelApi', () => {
  let service: StreamingChannelApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StreamingChannelApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
