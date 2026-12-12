// 单个文件自动同步的大小上限，电脑和手机一样。
// 上传要把整个文件读进内存再加密：2026-12-12 一个 1.6 GB 的 zip 每次上传都把 Obsidian 撑崩，
// 而此前 300 多 MB 的文件都传成功过，所以定在 500 MB。超过的文件不读、不传，列为未同步的本地文件。
export const AUTOMATIC_FILE_LIMIT_MB = 500;
export const AUTOMATIC_FILE_LIMIT_BYTES = AUTOMATIC_FILE_LIMIT_MB * 1024 * 1024;
