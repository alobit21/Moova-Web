import { Accordion } from "@base-ui/react/accordion"
import { ChevronDown, MessageSquare, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"

/** A question and its answer. */
export interface Faq {
  question: string
  answer: string
}

interface FaqSectionProps {
  /** Id of the section, also the target of links to it */
  id?: string
  /** Id of the heading, which names the section */
  titleId: string
  eyebrow: string
  title: string
  /** The line under the heading */
  description?: string
  items: Faq[]
  /** The button under the heading, with its icon (a message by default). Without an href it shows but leads nowhere yet. */
  contact: { label: string; href: string | undefined; icon?: LucideIcon }
  /** md: smaller heading and questions, as on Customers */
  size?: "md" | "lg"
  /** Overrides for the section, e.g. its top space where a design sets it differently */
  className?: string
}

/** The questions on the right, one answer open at a time and the first to start with. */
export function FaqSection({ id, titleId, eyebrow, title, description, items, contact, size = "lg", className }: FaqSectionProps) {
  const ContactIcon = contact.icon ?? MessageSquare

  return (
    <section id={id} aria-labelledby={titleId} className={cn("bg-white px-5 pt-[120px] pb-[120px] md:px-10 xl:px-20", className)}>
      <div className="mx-auto grid max-w-page gap-10 lg:grid-cols-[minmax(280px,1fr)_minmax(0,780px)]">
        <div>
          <SectionIntro size={size} eyebrow={eyebrow} title={<span id={titleId}>{title}</span>} description={description} />
          <Reveal delay={revealDelay(1)} className="mt-6">
            <PillButton href={contact.href} variant="secondary" size="md" className="h-11">
              {contact.label} <ContactIcon className="size-5" aria-hidden />
            </PillButton>
          </Reveal>
        </div>

        <Accordion.Root defaultValue={[0]} className="flex flex-col gap-3 lg:pt-0.5">
          {items.map(({ question, answer }, index) => (
            <Reveal key={question} delay={revealDelay(index)}>
              <Accordion.Item
                value={index}
                // Lifts with the ink shadow on hover and presses in, as the reference's FAQ rows do
                className="rounded-[16px] border border-line bg-surface-muted transition-[translate,box-shadow,background-color] duration-[160ms] hover:-translate-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)] active:translate-0.5 active:shadow-none data-open:border-2 data-open:border-ink data-open:bg-white"
              >
                <Accordion.Header>
                  <Accordion.Trigger
                    className={cn(
                      "group flex w-full items-center justify-between gap-6 px-6 text-left font-semibold text-ink outline-none transition-[padding] duration-[450ms] data-panel-open:pb-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-action",
                      size === "md" ? "py-5 text-[19px] leading-7" : "py-6 text-heading-h4 leading-[30px]"
                    )}
                  >
                    {question}
                    <ChevronDown className="size-5 shrink-0 transition-transform duration-300 group-data-panel-open:rotate-180" aria-hidden />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-[450ms] ease-[cubic-bezier(0.22,0.8,0.24,1)] data-ending-style:h-0 data-starting-style:h-0">
                  <p className="px-6 pb-6 text-body text-ink-soft">{answer}</p>
                </Accordion.Panel>
              </Accordion.Item>
            </Reveal>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
