import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ContentLoadError, ContentLoader } from './content-loader';

describe('ContentLoader', () => {
  let http: HttpTestingController;
  let loader: ContentLoader;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    loader = TestBed.inject(ContentLoader);
  });

  afterEach(() => http.verify());

  it('loads only the requested partition and validates its version', async () => {
    const result = firstValueFrom(loader.loadPartition('a1-core'));
    http.expectOne('/data/manifest.json').flush(
      {
        schemaVersion: 1,
        contentVersion: 'manifest-v1',
        partitions: [
          { id: 'a1-core', path: '/data/a1-core.json', contentVersion: 'partition-v1' },
          { id: 'a2-core', path: '/data/a2-core.json', contentVersion: 'unused' },
        ],
      },
      { headers: { 'Content-Type': 'application/json' } },
    );
    http
      .expectOne('/data/a1-core.json')
      .flush(
        { schemaVersion: 1, contentVersion: 'partition-v1', id: 'a1-core', entries: [] },
        { headers: { 'Content-Type': 'application/json' } },
      );

    await expect(result).resolves.toMatchObject({ id: 'a1-core', entries: [] });
    http.expectNone('/data/a2-core.json');
  });

  it('rejects a partition that is stale against its manifest', async () => {
    const result = firstValueFrom(loader.loadPartition('a1-core'));
    http.expectOne('/data/manifest.json').flush(
      {
        schemaVersion: 1,
        contentVersion: 'manifest-v1',
        partitions: [{ id: 'a1-core', path: '/data/a1-core.json', contentVersion: 'expected' }],
      },
      { headers: { 'Content-Type': 'application/json' } },
    );
    http
      .expectOne('/data/a1-core.json')
      .flush(
        { schemaVersion: 1, contentVersion: 'actual', id: 'a1-core', entries: [] },
        { headers: { 'Content-Type': 'application/json' } },
      );

    await expect(result).rejects.toMatchObject<Partial<ContentLoadError>>({
      code: 'stale-content',
    });
  });

  it('rejects invalid IDs before making a request', async () => {
    await expect(firstValueFrom(loader.loadPartition('../a1'))).rejects.toMatchObject({
      code: 'invalid-id',
    });
    http.expectNone('/data/manifest.json');
  });
});
