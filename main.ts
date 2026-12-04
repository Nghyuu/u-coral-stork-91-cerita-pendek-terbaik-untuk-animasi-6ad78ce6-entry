// "Surat Tanpa Alamat" — a short Indonesian story for AI animation.
// Writes the story to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The output file holds exactly the story text: no trailing newline,
// so its byte length equals the story's character count.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const story =
  "Setiap pagi, Adi mengayuh sepedanya menyusuri jalan kampung yang tergenang air. " +
  "Di keranjang depan, surat-surat terbungkus plastik. " +
  "Suatu pagi, ia menemukan satu amplop tanpa alamat—hanya gambar pohon mangga yang digambar dengan pensil. " +
  "Adi bertanya ke setiap rumah, tetapi tak ada yang mengenal gambar itu. " +
  "Hujan makin deras, air naik sampai lutut. " +
  "Di ujung gang, ia melihat pohon mangga tua yang persis seperti gambar itu. " +
  "Di bawahnya, seorang nenek duduk menunggu, memegang payung rusak. " +
  '"Itu surat dari kakekmu?" tanya Adi. ' +
  "Nenek itu tersenyum, membuka amplop, dan membaca pelan: " +
  '"Maaf aku pulang terlambat. Tunggu aku di bawah pohon mangga." ' +
  "Nenek menatap Adi, matanya berkaca-kaca. " +
  '"Tiga puluh tahun," bisiknya. "Akhirnya surat itu sampai." ' +
  "Hujan berhenti. Matahari muncul, dan untuk pertama kalinya, pohon mangga itu berbunga.";

if (story.length < 1 || story.length > 1000) {
  throw new Error(`story must be 1-1000 characters, got ${story.length}`);
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, story, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the file is already written.
}

console.log(`Wrote ${story.length} characters to ${outFile} (built from ${here})`);
