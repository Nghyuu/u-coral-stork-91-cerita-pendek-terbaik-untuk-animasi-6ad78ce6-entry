import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const story =
  "Setiap senja, Mira sembilan tahun memanjat tebing di atas desa nelayan, mengumpulkan layang-layang robek di semak berduri. Ia menyimpannya dalam keranjang bambu, menjahitnya dengan benang merah. Suatu sore ia menemukan layang-layang hitam yang berbeda: di sayapnya tertera nama kakaknya, Arka, yang setahun lalu pergi melaut dan tak kembali. Jari-jari Mira gemetar. Ia menambalnya hingga larut malam, benang merah melintas bagai garis senja. Saat fajar merekah, ia berdiri di tepi tebing, mengangkat layang-layang itu ke angin. Layang-layang itu menarik keras, mengangkat tubuh kecilnya dari tanah. Untuk satu tarikan napas, Mira melihatnya: di atas laut, perahu kecil dari cahaya, dan kakaknya berdiri di sana, melambaikan tangan sambil tersenyum. Lalu talinya putus. Layang-layang hitam itu pecah menjadi sekawanan burung kecil yang terbang ke langit. Mira mendarat perlahan di rumput, benang merah masih tergenggam di tangannya, dan ia tersenyum.";

if (story.length < 1 || story.length > 1000) {
  throw new Error(`story length ${story.length} out of range 1-1000`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, story, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // best effort: file is still written
}
