// Helper ES module: import.meta is the module replacement for __dirname/__filename.

import { basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const thisFilePath = fileURLToPath(import.meta.url);

export const thisFileName = basename(thisFilePath);
export const thisFolderName = basename(dirname(thisFilePath));
export const urlStartsWithFileProtocol = import.meta.url.startsWith("file://");
