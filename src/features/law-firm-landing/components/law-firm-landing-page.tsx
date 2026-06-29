"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  CheckSquare,
  ChevronRight,
  Plus,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import type { z } from "zod";

import {
  CLIENTS,
  PRACTICE_AREAS,
  TEAM_MEMBERS,
} from "../constants/law-firm-constant";
import { contactSchema } from "../schemas/contact-schema";
import type { TeamMember } from "../types/law-firm-type";

type ContactFormData = z.infer<typeof contactSchema>;

const navigationLinks = ["About Us", "Practice", "Team", "Clients"];

function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-40 w-full border-b border-[var(--mpp-ink)] bg-[var(--mpp-paper)] font-mono-tech text-[10px] uppercase tracking-[0.08em] sm:text-xs">
      <div className="flex h-14 items-center justify-between">
        <a
          className="flex h-full items-center border-r border-[var(--mpp-ink)] bg-[var(--mpp-ink)] px-4 font-bold text-[var(--mpp-paper)] md:px-6"
          href="#home"
        >
          MPP // LAW
        </a>

        <div className="hidden h-full divide-x divide-[var(--mpp-ink)] md:flex">
          {navigationLinks.map((link) => (
            <a
              className="flex h-full items-center px-6 transition-none hover:bg-[var(--mpp-ink)] hover:text-[var(--mpp-paper)] focus:bg-[var(--mpp-ink)] focus:text-[var(--mpp-paper)] focus:outline-none"
              href={`#${link.replace(/\s+/g, "-").toLowerCase()}`}
              key={link}
            >
              [{link}]
            </a>
          ))}
        </div>

        <a
          className="flex h-full items-center border-l border-[var(--mpp-ink)] bg-[var(--mpp-gold)] px-4 font-bold text-[var(--mpp-ink)] transition-none hover:bg-[var(--mpp-ink)] hover:text-[var(--mpp-paper)] focus:bg-[var(--mpp-ink)] focus:text-[var(--mpp-paper)] focus:outline-none md:px-8"
          href="#contact"
        >
          Consult
          <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[100dvh] flex-col border-b border-[var(--mpp-ink)] bg-[var(--mpp-paper)] pb-10 pt-24"
      id="home"
    >
      <div className="mpp-grid-bg pointer-events-none absolute inset-0 opacity-10" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-4 md:px-8">
        <div className="mb-8 flex items-end justify-between border-b border-[var(--mpp-ink)] pb-2 font-mono-tech text-xs uppercase tracking-[0.08em]">
          <span>Mahardika Pratama and Partners</span>
          <span className="hidden sm:block">Legal command active</span>
        </div>

        <div className="flex flex-1 flex-col justify-center">
          <motion.h1
            animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
            className="font-macro flex flex-col text-[clamp(4rem,12vw,14rem)] text-[var(--mpp-ink)]"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            transition={{ duration: 0.45, ease: "linear" }}
          >
            <span>MPP</span>
            <span className="flex items-end gap-4 md:gap-8">
              LAW
              <span className="pb-2 text-[clamp(2rem,6vw,6rem)] font-black italic leading-[1.1] tracking-normal text-[var(--mpp-gold)]">
                Firm
              </span>
            </span>
          </motion.h1>
        </div>

        <div className="mt-8 grid gap-8 border-t border-[var(--mpp-ink)] pt-8 md:grid-cols-3">
          <p className="max-w-2xl font-mono-tech text-sm leading-relaxed md:col-span-2 md:text-base">
            <span className="mr-2 font-bold text-[var(--mpp-red)]">
              {"///"}
            </span>
            Tactical legal strategy for corporate disputes, finance, property,
            privacy, and intellectual property matters.
          </p>
          <div className="flex items-end justify-start md:justify-end">
            <a
              className="group inline-flex items-center gap-4 border border-[var(--mpp-ink)] px-6 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] transition-none hover:bg-[var(--mpp-ink)] hover:text-[var(--mpp-paper)] focus:bg-[var(--mpp-ink)] focus:text-[var(--mpp-paper)] focus:outline-none"
              href="#practice"
            >
              View practice
              <Terminal aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PracticeAreas() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="border-b border-[var(--mpp-ink)] bg-[var(--mpp-ink)] py-12 md:py-24"
      id="practice"
    >
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="mb-12 space-y-4">
          <h2 className="font-macro text-[clamp(3rem,6vw,6rem)] text-[var(--mpp-paper)]">
            Practice
            <br />
            Areas
          </h2>
          <p className="max-w-xl font-mono-tech text-xs uppercase leading-relaxed tracking-[0.08em] text-[var(--mpp-gold)]">
            Seven operational vectors for corporate and institutional clients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-[var(--mpp-ink)] bg-[var(--mpp-ink)] md:grid-cols-3 lg:grid-cols-4">
          {PRACTICE_AREAS.map((area, index) => (
            <motion.article
              className={`group flex min-h-64 flex-col bg-[var(--mpp-paper)] p-6 transition-none hover:bg-[var(--mpp-ink)] hover:text-[var(--mpp-paper)] md:p-8 ${area.gridClassName}`}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              key={area.id}
              transition={{ delay: index * 0.06, duration: 0.2 }}
              viewport={{ margin: "-50px", once: true }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
            >
              <div className="mb-12 flex items-start justify-between font-mono-tech text-[10px] uppercase tracking-[0.08em]">
                <span className="text-[var(--mpp-gold)]">{area.id}</span>
                <area.icon
                  aria-hidden="true"
                  className="h-5 w-5 text-[var(--mpp-ink)] group-hover:text-[var(--mpp-gold)]"
                  strokeWidth={1.5}
                />
              </div>

              <div className="mt-auto max-w-xl">
                <h3 className="mb-4 text-xl font-black uppercase leading-none tracking-normal md:text-3xl">
                  {area.title}
                </h3>
                <p className="font-mono-tech text-[10px] uppercase leading-relaxed opacity-80 md:text-xs">
                  {area.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedMember) {
      document.body.style.overflow = "";
      return undefined;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMember]);

  return (
    <section
      className="relative border-b border-[var(--mpp-ink)] bg-[var(--mpp-paper)] py-12 md:py-24"
      id="team"
    >
      <div className="mx-auto max-w-[1600px] px-4 md:px-8">
        <div className="mb-12 border-b-2 border-[var(--mpp-ink)] pb-4">
          <h2 className="font-macro text-[clamp(2.5rem,5vw,5rem)] text-[var(--mpp-ink)]">
            Personnel
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <button
              className="group flex cursor-pointer flex-col text-left focus:outline-none focus:ring-2 focus:ring-[var(--mpp-red)] focus:ring-offset-4 focus:ring-offset-[var(--mpp-paper)]"
              key={member.id}
              onClick={() => setSelectedMember(member)}
              type="button"
            >
              <div className="relative mb-4 aspect-[3/4] overflow-hidden border border-[var(--mpp-ink)] bg-[var(--mpp-ink)]">
                <Image
                  alt={member.name}
                  className="object-cover opacity-80 grayscale contrast-125 transition-none group-hover:opacity-100"
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  src={member.image}
                />
                <div className="absolute inset-0 bg-[var(--mpp-red)] opacity-0 mix-blend-multiply transition-none group-hover:opacity-60" />
                <Plus
                  aria-hidden="true"
                  className="absolute left-2 top-2 h-4 w-4 text-[var(--mpp-paper)] opacity-60"
                />
                <Plus
                  aria-hidden="true"
                  className="absolute bottom-2 right-2 h-4 w-4 text-[var(--mpp-paper)] opacity-60"
                />
              </div>

              <p className="mb-1 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--mpp-gold)]">
                {member.role} {"//"} {member.id}
              </p>
              <h3 className="text-xl font-black uppercase tracking-normal text-[var(--mpp-ink)]">
                {member.name}
              </h3>
            </button>
          ))}
        </div>
      </div>

      <TeamModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
}

type TeamModalProps = {
  member: TeamMember | null;
  onClose: () => void;
};

function TeamModal({ member, onClose }: TeamModalProps) {
  return (
    <AnimatePresence>
      {member ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--mpp-ink)]/90 p-0 backdrop-blur-sm sm:items-center sm:p-4 md:p-8"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={onClose}
          role="presentation"
          transition={{ duration: 0.18 }}
        >
          <motion.div
            animate={{ y: 0 }}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto border-2 border-[var(--mpp-ink)] bg-[var(--mpp-paper)] shadow-[16px_16px_0_0_rgba(26,54,38,1)] md:flex-row"
            exit={{ y: "100%" }}
            initial={{ y: "100%" }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-modal-title"
            transition={{ duration: 0.28, type: "tween" }}
          >
            <div className="relative h-64 w-full border-b-2 border-[var(--mpp-ink)] bg-[var(--mpp-ink)] md:h-auto md:w-2/5 md:border-b-0 md:border-r-2">
              <Image
                alt={member.name}
                className="object-cover grayscale"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                src={member.image}
              />
            </div>

            <div className="relative flex w-full flex-col p-6 md:w-3/5 md:p-10">
              <button
                aria-label="Tutup profil"
                className="absolute right-4 top-4 border border-[var(--mpp-ink)] bg-[var(--mpp-red)] p-2 text-[var(--mpp-paper)] transition-none hover:bg-[var(--mpp-ink)] focus:bg-[var(--mpp-ink)] focus:outline-none"
                onClick={onClose}
                type="button"
              >
                <X aria-hidden="true" size={16} />
              </button>

              <p className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--mpp-gold)]">
                Dossier opened
              </p>
              <h2
                className="font-macro mb-8 pr-12 text-4xl text-[var(--mpp-ink)] md:text-5xl"
                id="team-modal-title"
              >
                {member.name}
              </h2>

              <div className="space-y-8 font-mono-tech text-xs uppercase text-[var(--mpp-ink)]">
                <ProfileBlock title="Classified bio">
                  <p className="leading-relaxed">{member.bio}</p>
                </ProfileBlock>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <ProfileBlock title="Education">
                    <ul className="space-y-2">
                      {member.education.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </ProfileBlock>
                  <ProfileBlock title="Affiliations">
                    <ul className="space-y-2">
                      {member.memberships.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </ProfileBlock>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

type ProfileBlockProps = {
  children: React.ReactNode;
  title: string;
};

function ProfileBlock({ children, title }: ProfileBlockProps) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 border-b border-[var(--mpp-ink)] pb-1 font-bold">
        <ChevronRight
          aria-hidden="true"
          className="text-[var(--mpp-red)]"
          size={14}
        />
        {title}
      </div>
      {children}
    </div>
  );
}

function ClientsMarquee() {
  return (
    <section
      className="relative overflow-hidden border-b-2 border-[var(--mpp-ink)] bg-[var(--mpp-ink)] py-4 font-macro text-4xl text-[var(--mpp-paper)] md:text-6xl"
      id="clients"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--mpp-ink)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--mpp-ink)] to-transparent" />

      <div className="animate-mpp-ticker flex w-max items-center whitespace-nowrap">
        {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, index) => (
          <span className="flex items-center" key={`${client}-${index}`}>
            <span className="mx-8">{client}</span>
            <span className="mx-4 font-mono-tech text-2xl text-[var(--mpp-red)]">
              {"///"}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}

function ContactTerminal() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    control,
    formState: { errors, isValid },
    handleSubmit,
    reset,
    setValue,
    trigger,
  } = useForm<ContactFormData>({
    defaultValues: {
      email: "",
      identity: undefined,
      message: "",
      name: "",
      phone: "",
      service: "",
    },
    mode: "onChange",
    resolver: zodResolver(contactSchema),
  });

  const currentIdentity = useWatch({ control, name: "identity" });
  const currentService = useWatch({ control, name: "service" });

  async function handleNextStep() {
    const isStepValid =
      step === 1 ? await trigger("identity") : await trigger("service");

    if (isStepValid) {
      setStep((currentStep) => currentStep + 1);
    }
  }

  async function onSubmit() {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSubmitting(false);
    setIsSuccess(true);
  }

  function resetTerminal() {
    reset();
    setStep(1);
    setIsSuccess(false);
  }

  return (
    <section className="bg-[var(--mpp-paper)] py-12 md:py-24" id="contact">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-2 lg:gap-0">
        <div className="flex flex-col justify-between border-[var(--mpp-ink)] lg:border-r lg:pr-12">
          <div>
            <h2 className="font-macro mb-6 text-[clamp(3rem,5vw,5rem)] leading-none text-[var(--mpp-ink)]">
              Comm
              <br />
              Link
            </h2>
            <p className="mb-12 max-w-md font-mono-tech text-xs uppercase leading-relaxed">
              <span className="font-bold text-[var(--mpp-red)]">Warning:</span>{" "}
              secure connection required before legal consultation intake.
            </p>
          </div>

          <div className="space-y-8 font-mono-tech text-[10px] uppercase md:text-xs">
            <div className="border-t border-[var(--mpp-ink)] pt-4">
              <div className="mb-1 text-[var(--mpp-gold)]">Coordinates</div>
              <address className="not-italic">
                Sudirman Tower, Level 20
                <br />
                Jl. Jend. Sudirman No. 1
                <br />
                Jakarta Pusat, 10220, ID
              </address>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-[var(--mpp-ink)] pt-4">
              <div>
                <div className="mb-1 text-[var(--mpp-gold)]">Voice</div>
                <a href="tel:+62215550199">+6221-555-0199</a>
              </div>
              <div>
                <div className="mb-1 text-[var(--mpp-gold)]">Data</div>
                <a href="mailto:info@mpplaw.example">INFO@MPPLAW.EXAMPLE</a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:pl-12">
          <div className="relative flex min-h-[500px] flex-col border-2 border-[var(--mpp-ink)] bg-[var(--mpp-ink)] p-6 font-mono-tech text-[var(--mpp-paper)] shadow-[8px_8px_0_0_rgba(184,151,100,1)] md:p-8">
            <div className="mb-8 flex items-center justify-between border-b border-[var(--mpp-paper)]/30 pb-4 text-[10px] uppercase tracking-[0.08em]">
              <span className="flex items-center gap-2">
                <Terminal aria-hidden="true" size={14} />
                Terminal SEC_09
              </span>
              <span>Step 0{step} / 03</span>
            </div>

            {isSuccess ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <CheckSquare
                  aria-hidden="true"
                  className="mb-6 h-16 w-16 text-[#4af626]"
                />
                <h3 className="mb-2 text-xl font-bold uppercase">
                  Transmission successful
                </h3>
                <p className="mb-8 max-w-xs text-xs uppercase opacity-70">
                  Data packet received. Our team will reply through the selected
                  communication channel.
                </p>
                <button
                  className="border border-[var(--mpp-paper)] px-6 py-2 text-xs font-bold uppercase transition-none hover:bg-[var(--mpp-paper)] hover:text-[var(--mpp-ink)] focus:bg-[var(--mpp-paper)] focus:text-[var(--mpp-ink)] focus:outline-none"
                  onClick={resetTerminal}
                  type="button"
                >
                  Initialize new query
                </button>
              </div>
            ) : (
              <form
                className="flex flex-1 flex-col"
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="relative flex-1">
                  <AnimatePresence mode="wait">
                    {step === 1 ? (
                      <motion.div
                        animate={{ opacity: 1 }}
                        className="absolute inset-0"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        key="identity"
                      >
                        <fieldset>
                          <legend className="mb-6 text-[var(--mpp-gold)]">
                            &gt; Select entity type:
                          </legend>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {(["CORPORATE", "INDIVIDUAL"] as const).map(
                              (type) => (
                                <button
                                  className={`flex flex-col items-start gap-4 border p-6 text-left transition-none ${
                                    currentIdentity === type
                                      ? "border-[var(--mpp-paper)] bg-[var(--mpp-paper)] text-[var(--mpp-ink)]"
                                      : "border-[var(--mpp-paper)]/30 hover:border-[var(--mpp-paper)]"
                                  }`}
                                  key={type}
                                  onClick={() => {
                                    setValue("identity", type, {
                                      shouldDirty: true,
                                      shouldValidate: true,
                                    });
                                  }}
                                  type="button"
                                >
                                  <span className="text-[10px] opacity-70">
                                    ID_{type.slice(0, 3)}
                                  </span>
                                  <span className="font-bold">{type}</span>
                                </button>
                              ),
                            )}
                          </div>
                        </fieldset>
                        <ErrorLine message={errors.identity?.message} />
                      </motion.div>
                    ) : null}

                    {step === 2 ? (
                      <motion.div
                        animate={{ opacity: 1 }}
                        className="absolute inset-0"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        key="service"
                      >
                        <fieldset>
                          <legend className="mb-6 text-[var(--mpp-gold)]">
                            &gt; Select service vector:
                          </legend>
                          <div className="flex h-[280px] flex-col gap-2 overflow-y-auto pr-2">
                            {PRACTICE_AREAS.map((area) => (
                              <button
                                className={`flex justify-between border px-4 py-3 text-left text-xs transition-none ${
                                  currentService === area.id
                                    ? "border-[var(--mpp-paper)] bg-[var(--mpp-paper)] font-bold text-[var(--mpp-ink)]"
                                    : "border-[var(--mpp-paper)]/30 text-[var(--mpp-paper)]/80 hover:border-[var(--mpp-gold)]"
                                }`}
                                key={area.id}
                                onClick={() =>
                                  setValue("service", area.id, {
                                    shouldDirty: true,
                                    shouldValidate: true,
                                  })
                                }
                                type="button"
                              >
                                <span>{area.title}</span>
                                <span className="opacity-50">[{area.id}]</span>
                              </button>
                            ))}
                          </div>
                        </fieldset>
                        <ErrorLine message={errors.service?.message} />
                      </motion.div>
                    ) : null}

                    {step === 3 ? (
                      <motion.div
                        animate={{ opacity: 1 }}
                        className="absolute inset-0"
                        exit={{ opacity: 0 }}
                        initial={{ opacity: 0 }}
                        key="details"
                      >
                        <div className="mb-6 text-[var(--mpp-gold)]">
                          &gt; Input data parameters:
                        </div>
                        <div className="space-y-4">
                          <TextField
                            control={control}
                            error={errors.name?.message}
                            label="Identifier / name"
                            name="name"
                          />
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <TextField
                              control={control}
                              error={errors.email?.message}
                              label="Comm link / email"
                              name="email"
                              type="email"
                            />
                            <TextField
                              control={control}
                              error={errors.phone?.message}
                              label="Voice link / phone"
                              name="phone"
                              type="tel"
                            />
                          </div>
                          <TextField
                            control={control}
                            error={errors.message?.message}
                            label="Append data / message"
                            name="message"
                            rows={3}
                          />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[var(--mpp-paper)]/30 pt-4">
                  {step > 1 ? (
                    <button
                      className="text-[10px] uppercase text-[var(--mpp-paper)]/70 hover:text-[var(--mpp-paper)] hover:underline focus:text-[var(--mpp-paper)] focus:outline-none"
                      onClick={() => setStep((currentStep) => currentStep - 1)}
                      type="button"
                    >
                      &lt; Return
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <button
                      className="flex items-center bg-[var(--mpp-gold)] px-6 py-2 text-xs font-bold uppercase text-[var(--mpp-ink)] transition-none hover:bg-[var(--mpp-paper)] focus:bg-[var(--mpp-paper)] focus:outline-none"
                      onClick={handleNextStep}
                      type="button"
                    >
                      Proceed
                      <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      className="flex items-center border border-transparent bg-[var(--mpp-red)] px-6 py-2 text-xs font-bold uppercase text-[var(--mpp-paper)] transition-none hover:border-[var(--mpp-red)] hover:bg-[var(--mpp-paper)] hover:text-[var(--mpp-red)] focus:border-[var(--mpp-red)] focus:bg-[var(--mpp-paper)] focus:text-[var(--mpp-red)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={isSubmitting || !isValid}
                      type="submit"
                    >
                      {isSubmitting ? "Transmitting..." : "Execute submit"}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

type TextFieldProps = {
  control: ReturnType<typeof useForm<ContactFormData>>["control"];
  error?: string;
  label: string;
  name: keyof Pick<ContactFormData, "email" | "message" | "name" | "phone">;
  rows?: number;
  type?: "email" | "tel" | "text";
};

function TextField({
  control,
  error,
  label,
  name,
  rows,
  type = "text",
}: TextFieldProps) {
  const inputClassName =
    "w-full border border-[var(--mpp-paper)]/30 bg-transparent px-4 py-3 text-xs uppercase text-[var(--mpp-paper)] transition-none focus:border-[var(--mpp-paper)] focus:bg-[var(--mpp-paper)] focus:text-[var(--mpp-ink)] focus:outline-none";

  return (
    <div className="space-y-2">
      <label className="block text-[10px] uppercase text-[var(--mpp-gold)]">
        {label}
      </label>
      <Controller
        control={control}
        name={name}
        render={({ field }) =>
          rows ? (
            <textarea
              {...field}
              className={`${inputClassName} resize-none`}
              rows={rows}
            />
          ) : (
            <input {...field} className={inputClassName} type={type} />
          )
        }
      />
      <ErrorLine message={error} />
    </div>
  );
}

type ErrorLineProps = {
  message?: string;
};

function ErrorLine({ message }: ErrorLineProps) {
  if (!message) {
    return null;
  }

  return (
    <p className="mt-2 flex items-center gap-2 text-[10px] uppercase text-[var(--mpp-red)]">
      <AlertCircle aria-hidden="true" size={12} />
      {message}
    </p>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[var(--mpp-red)] bg-[#0a140f] py-8 font-mono-tech text-[10px] uppercase text-[var(--mpp-paper)]">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-8">
        <div className="flex items-center gap-4">
          <span className="font-macro text-xl text-[var(--mpp-paper)]">
            MPP
          </span>
          <span className="opacity-50">
            (C) {new Date().getFullYear()} all rights reserved.
          </span>
        </div>
        <div className="flex gap-6 opacity-70">
          <a className="hover:text-[var(--mpp-gold)]" href="#home">
            Privacy
          </a>
          <a className="hover:text-[var(--mpp-gold)]" href="#home">
            Terms
          </a>
          <a className="hover:text-[var(--mpp-gold)]" href="#home">
            Disclaimer
          </a>
        </div>
      </div>
    </footer>
  );
}

export function LawFirmLandingPage() {
  return (
    <div className="mpp-page relative min-h-screen bg-[var(--mpp-paper)] text-[var(--mpp-ink)] selection:bg-[var(--mpp-red)] selection:text-[var(--mpp-paper)]">
      <div className="mpp-noise pointer-events-none fixed inset-0 z-[60]" />
      <Navbar />
      <main>
        <Hero />
        <PracticeAreas />
        <Team />
        <ClientsMarquee />
        <ContactTerminal />
      </main>
      <Footer />
    </div>
  );
}
