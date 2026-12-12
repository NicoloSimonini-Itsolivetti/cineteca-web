import { TestBed } from '@angular/core/testing';
import { StreamingChannelApi } from './streaming-channel-api';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('StreamingChannelApi', () => {
  let service: StreamingChannelApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(StreamingChannelApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch streaming channels', () => {
    const mockChannels = [{ id: 1, name: 'RaiPlay' }];
    service.getChannelList().subscribe((channels) => {
      expect(channels).toEqual(mockChannels);
    });

    const req = httpMock.expectOne('http://localhost:8000/api/v1/streaming-channels/');
    expect(req.request.method).toBe('GET');
    req.flush(mockChannels);
  });
});
