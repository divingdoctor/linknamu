import { MongoClient } from "mongodb";

const DB_NAME = "linknamu";

export type LinkClickDoc = {
  _id: string;
  count: number;
};

// 개발 모드의 HMR에서도 커넥션이 여러 개 생기지 않도록 전역에 보관
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. .env.local을 확인하세요.");
  }

  if (!globalForMongo._mongoClientPromise) {
    const promise = new MongoClient(uri).connect();
    // 연결에 실패하면 캐시를 비워 다음 요청에서 다시 시도
    promise.catch(() => {
      globalForMongo._mongoClientPromise = undefined;
    });
    globalForMongo._mongoClientPromise = promise;
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection() {
  const client = await getClientPromise();
  return client.db(DB_NAME).collection<LinkClickDoc>("link_clicks");
}
