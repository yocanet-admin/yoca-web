import { NextRequest } from 'next/server';
import { creatorsAdmin, done, fail } from '@/lib/creators/server';
import { checkFile } from '@/lib/creators/files';

/** After an upload: does the stored file hold what it claims? Only then the editor puts it into the draft. */
export async function POST(request: NextRequest) {
  const { stop } = await creatorsAdmin(request, ['admin', 'editor'], true);
  if (stop) return stop;
  const { file } = (await request.json().catch(() => ({}))) as { file?: string };
  const problem = await checkFile(String(file ?? ''));
  return problem ? fail(problem, 422) : done();
}
