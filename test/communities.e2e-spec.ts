
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request = require('supertest');
import { AppModule } from '../src/app.module';

describe('Communities API', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.setGlobalPrefix('api');

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('creates a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'TypeScript Learners',
        description: 'Learn TypeScript together',
        type: 'public',
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('TypeScript Learners');
    expect(response.body.type).toBe('public');
  });

  it('lists communities and filters names case-insensitively', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Backend Builders',
        description: 'Backend topics',
        type: 'private',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities?search=backend')
      .expect(200);

    expect(response.body.length).toBeGreaterThan(0);
    expect(
      response.body.some(
        (community: { name: string }) =>
          community.name === 'Backend Builders',
      ),
    ).toBe(true);
  });

  it('gets a community by id', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'API Design',
        description: 'API discussions',
        type: 'public',
      })
      .expect(201);

    const found = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);

    expect(found.body.id).toBe(created.body.id);
    expect(found.body.name).toBe('API Design');
  });

  it('returns 404 for an unknown id', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/not-found')
      .expect(404);
  });

  it('validates create requests', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: '',
        description: 'Invalid',
        type: 'unknown',
      })
      .expect(400);
  });
});
