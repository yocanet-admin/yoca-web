import test from 'node:test';
import assert from 'node:assert/strict';
import { parseImageDims, isProbeableImage } from '../lib/imageDims';

const png = (w: number, h: number) => {
  const b = new Uint8Array(24);
  b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52]);
  new DataView(b.buffer).setUint32(16, w); new DataView(b.buffer).setUint32(20, h);
  return b;
};

test('parseImageDims reads PNG IHDR', () => {
  assert.deepEqual(parseImageDims(png(1536, 1024)), { width: 1536, height: 1024 });
});

test('parseImageDims reads a JPEG SOF0 header', () => {
  const b = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x04, 0x00, 0x00, 0xff, 0xc0, 0x00, 0x11, 0x08, 0x02, 0x00, 0x03, 0x00, 0x03, 0, 0, 0]);
  assert.deepEqual(parseImageDims(b), { width: 768, height: 512 });
});

test('parseImageDims reads GIF and rejects unknown data', () => {
  const g = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x2c, 0x01, 0xf4, 0x01]);
  assert.deepEqual(parseImageDims(g), { width: 300, height: 500 });
  assert.equal(parseImageDims(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])), null);
});

test('isProbeableImage only accepts our storage host over https', () => {
  assert.equal(isProbeableImage('http://example.com/a.png'), false);
  assert.equal(isProbeableImage('not a url'), false);
});
