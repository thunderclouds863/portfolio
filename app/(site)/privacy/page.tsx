import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Missing } from "@/components/content/missing";
import { BilingualSlot, BilingualText } from "@/components/i18n/bilingual";
import { SubpageBackBar } from "@/components/layout/subpage-nav";
import { getHomeData } from "@/lib/home-data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "What the contact and recommendation forms collect, why it is processed, and who handles delivery.",
  path: "/privacy",
});

const LAST_UPDATED = "25 November 2026";

function Part({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-h3 text-green">
        {title}
      </h2>
      {children}
    </section>
  );
}

// PRD section 10 (Privacy) and Phase 7E.1: plain English disclosure covering both
// the contact form and the moderated public recommendation form on /testimonials.
export default async function PrivacyPage() {
  const { profile } = await getHomeData();
  const email = profile?.links.find((l) => l.icon === "email" && l.url)?.url ?? null;
  const contact = email ? (
    <a href={email} className="text-green hover:text-amber underline underline-offset-4">
      {email.replace(/^mailto:/, "")}
    </a>
  ) : (
    <Missing what="contact email for deletion requests (IN-10)" />
  );

  return (
    <article className="mx-auto flex max-w-[780px] flex-col gap-10 px-5 pt-24 pb-28 md:px-8 md:pt-28 [&_p]:max-w-[64ch] [&_ul]:max-w-[64ch]">
      <SubpageBackBar
        backHref="/"
        backLabel="Back to home"
        backLabelId="Kembali ke beranda"
        current="Privacy"
        currentId="Privasi"
      />
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl">
          <BilingualText en="Privacy" id="Privasi" />
        </h1>
        <p className="text-meta text-muted">
          <BilingualText
            en={`Last updated: ${LAST_UPDATED}`}
            id={`Terakhir diperbarui: ${LAST_UPDATED}`}
          />
        </p>
        <p>
          <BilingualText
            en="This page explains what happens to the information you send through the contact form and the recommendation submission form on this site, and who helps deliver it."
            id="Halaman ini menjelaskan bagaimana informasi yang Anda kirimkan melalui formulir kontak dan formulir pengajuan rekomendasi di situs ini diproses, serta pihak mana yang membantu pengirimannya."
          />
        </p>
      </header>

      <BilingualSlot
        en={
          <>
            <Part id="privacy-collect" title="What the contact form collects">
              <ul className="flex list-[square] flex-col gap-1 pl-5">
                <li>Your name</li>
                <li>Your email address</li>
                <li>The type of inquiry you choose</li>
                <li>Your message</li>
                <li>Your agreement to this notice (the consent checkbox)</li>
                <li>
                  Your IP address and browser signals, which Cloudflare Turnstile uses for the bot
                  check
                </li>
              </ul>
            </Part>

            <Part id="privacy-recommendations" title="What the recommendation form collects">
              <ul className="flex list-[square] flex-col gap-1 pl-5">
                <li>Your full name and role or title</li>
                <li>Your company or organization (optional)</li>
                <li>Your relationship and platform or context selection</li>
                <li>
                  Your recommendation text, including any personal or work details you choose to
                  include in the free-text field
                </li>
                <li>Your LinkedIn or other profile URL (optional)</li>
                <li>
                  Your confirmation that the recommendation may be reviewed and displayed publicly
                </li>
                <li>
                  Your IP address and browser signals for Cloudflare Turnstile verification and
                  temporary in-memory spam and duplicate checks
                </li>
              </ul>
            </Part>

            <Part id="privacy-why" title="Why">
              <p>
                Contact form messages are used only to read your inquiry and reply to it.
                Recommendation submissions are used only for manual review by the site owner to
                decide whether to publish the recommendation on the Recommendations page. Neither
                form is used for marketing or advertising.
              </p>
            </Part>

            <Part id="privacy-storage" title="Where it is kept">
              <p>
                Submissions from both forms are not stored in a database on this site. When you
                submit either form, the information is delivered as a plain-text email to the site
                owner&apos;s private inbox, where only the site owner has access to it.
              </p>
              <p>
                Recommendations are never published automatically. A submitted recommendation
                appears publicly on this site only if the site owner manually approves and publishes
                it through the site&apos;s content management workflow.
              </p>
              <p>
                Temporary rate-limiting and duplicate-submission checks run in short-lived server
                memory only and are not persisted across restarts. No automated retention period is
                enforced on delivered emails; emails remain in the owner&apos;s inbox until manually
                archived or deleted.
              </p>
              <p>
                Server logs record status codes and error types only. They never contain your
                message, recommendation text, or email address.
              </p>
            </Part>

            <Part id="privacy-processors" title="Who processes it">
              <ul className="flex list-[square] flex-col gap-2 pl-5">
                <li>
                  <strong className="text-white">Vercel</strong> hosts this website and runs the
                  server code that handles both forms.
                </li>
                <li>
                  <strong className="text-white">Resend</strong> delivers contact messages and
                  pending recommendation review notifications as plain-text emails.
                </li>
                <li>
                  <strong className="text-white">Cloudflare Turnstile</strong> checks that form
                  submissions are sent by a person and not a bot.
                </li>
              </ul>
            </Part>

            <Part id="privacy-cookies" title="Cookies and analytics">
              <p>This site does not set cookies for tracking or advertising.</p>
            </Part>

            <Part id="privacy-rights" title="Your choices">
              <p>
                You can ask for your contact message, pending recommendation email, or published
                recommendation to be corrected or removed, or ask what information from you is held,
                by writing to {contact}.
              </p>
              <p>
                This notice is written in the spirit of Indonesia&apos;s Personal Data Protection
                Law (UU No. 27/2022). It is not legal advice.
              </p>
            </Part>
          </>
        }
        id={
          <>
            <Part id="privacy-collect-id" title="Data yang dikumpulkan formulir kontak">
              <ul className="flex list-[square] flex-col gap-1 pl-5">
                <li>Nama Anda</li>
                <li>Alamat email Anda</li>
                <li>Jenis keperluan yang Anda pilih</li>
                <li>Isi pesan Anda</li>
                <li>Persetujuan Anda terhadap pemberitahuan ini (kotak centang persetujuan)</li>
                <li>
                  Alamat IP dan sinyal peramban Anda yang digunakan Cloudflare Turnstile untuk
                  pemeriksaan anti-bot
                </li>
              </ul>
            </Part>

            <Part
              id="privacy-recommendations-id"
              title="Data yang dikumpulkan formulir rekomendasi"
            >
              <ul className="flex list-[square] flex-col gap-1 pl-5">
                <li>Nama lengkap serta peran atau jabatan Anda</li>
                <li>Perusahaan atau organisasi Anda (opsional)</li>
                <li>Pilihan hubungan kerja dan platform atau konteks</li>
                <li>
                  Teks rekomendasi Anda, termasuk detail pribadi atau pekerjaan yang Anda cantumkan
                  pada kolom teks bebas
                </li>
                <li>Tautan profil LinkedIn atau profil lainnya (opsional)</li>
                <li>Konfirmasi bahwa rekomendasi dapat ditinjau dan ditampilkan secara publik</li>
                <li>
                  Alamat IP dan sinyal peramban untuk verifikasi Cloudflare Turnstile serta
                  pemeriksaan spam dan duplikasi sementara di memori server
                </li>
              </ul>
            </Part>

            <Part id="privacy-why-id" title="Tujuan pemrosesan">
              <p>
                Pesan formulir kontak hanya digunakan untuk membaca dan membalas pertanyaan Anda.
                Pengajuan rekomendasi hanya digunakan untuk peninjauan manual oleh pemilik situs
                guna menentukan apakah rekomendasi akan dipublikasikan di halaman Rekomendasi. Tidak
                satu pun formulir digunakan untuk pemasaran atau periklanan.
              </p>
            </Part>

            <Part id="privacy-storage-id" title="Tempat penyimpanan data">
              <p>
                Kiriman dari kedua formulir tidak disimpan dalam basis data di situs ini. Saat Anda
                mengirim salah satu formulir, informasi tersebut dikirim sebagai email teks biasa ke
                kotak masuk pribadi pemilik situs yang hanya dapat diakses oleh pemilik situs.
              </p>
              <p>
                Rekomendasi tidak pernah dipublikasikan secara otomatis. Rekomendasi yang dikirimkan
                hanya tampil secara publik di situs ini jika pemilik situs menyetujui dan
                memublikasikannya secara manual melalui alur pengelolaan konten.
              </p>
              <p>
                Pembatasan laju (rate-limiting) dan pemeriksaan kiriman duplikat sementara hanya
                berjalan di memori server berumur pendek dan tidak disimpan setelah restart. Tidak
                ada periode retensi otomatis pada email yang masuk; email tetap berada di kotak
                masuk pemilik hingga diarsipkan atau dihapus secara manual.
              </p>
              <p>
                Log server hanya mencatat kode status dan jenis galat. Log tidak pernah memuat isi
                pesan, teks rekomendasi, maupun alamat email Anda.
              </p>
            </Part>

            <Part id="privacy-processors-id" title="Pihak pemroses data">
              <ul className="flex list-[square] flex-col gap-2 pl-5">
                <li>
                  <strong className="text-white">Vercel</strong> menghosting situs ini dan
                  menjalankan kode server yang menangani kedua formulir.
                </li>
                <li>
                  <strong className="text-white">Resend</strong> mengirimkan pesan kontak dan
                  notifikasi tinjauan rekomendasi tertunda sebagai email teks biasa.
                </li>
                <li>
                  <strong className="text-white">Cloudflare Turnstile</strong> memverifikasi bahwa
                  pengiriman formulir dilakukan oleh manusia dan bukan bot.
                </li>
              </ul>
            </Part>

            <Part id="privacy-cookies-id" title="Cookie dan analitik">
              <p>Situs ini tidak memasang cookie untuk pelacakan atau periklanan.</p>
            </Part>

            <Part id="privacy-rights-id" title="Hak dan pilihan Anda">
              <p>
                Anda dapat meminta koreksi atau penghapusan pesan kontak, email rekomendasi
                tertunda, atau rekomendasi yang telah dipublikasikan, maupun menanyakan informasi
                apa saja tentang Anda yang tersimpan, dengan menghubungi {contact}.
              </p>
              <p>
                Pemberitahuan ini disusun selaras dengan semangat Undang-Undang Pelindungan Data
                Pribadi Indonesia (UU No. 27/2022) dan bukan merupakan nasihat hukum.
              </p>
            </Part>
          </>
        }
      />
    </article>
  );
}
