import util from 'util';
import zlib from 'zlib';

export const gzipAsync = util.promisify(zlib.gzip);
