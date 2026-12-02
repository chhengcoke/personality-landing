import Link from "next/link";
import { Quote, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";

interface NotesSectionProps {
  standaloneHref?: string;
}

export function NotesSection({ standaloneHref }: NotesSectionProps) {
  return (
    <section id="notes" className="relative py-8 sm:py-12 px-4 sm:px-8">
      <div className="mx-auto max-w-[1220px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 text-[12.5px] uppercase tracking-[0.14em] text-emerald-300/90 font-medium">
              <span className="h-1.5 w-1.5 bg-white" />
              <span>Perspectives</span>
            </div>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.1] text-white">
              How people experience working with me
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            {standaloneHref && (
              <Link
                href={standaloneHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 px-3.5 py-1 text-[12px] font-medium text-white/90 transition-colors"
              >
                <span>Notes Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-300" />
              </Link>
            )}
            <p className="text-[14.5px] text-white/70 max-w-[360px] leading-relaxed md:text-right">
              Honest reflections from collaborators and friends on energy, presence, and creative trust.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profileData.friendNotes.map((note) => (
            <figure
              key={note.author}
              className="glass-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-400/15 border border-emerald-300/30 px-3 py-1 text-[11.5px] font-medium text-emerald-200">
                    {note.traitHighlight}
                  </span>
                  <Quote className="h-4 w-4 text-white/35" />
                </div>

                <blockquote className="mt-5 text-[15.5px] leading-[1.65] text-white/90 font-normal">
                  &ldquo;{note.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 pt-4 border-t border-white/14">
                <p className="text-[14.5px] font-medium text-white">
                  {note.author}
                </p>
                <p className="text-[12.5px] text-white/60">{note.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
