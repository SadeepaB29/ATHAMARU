import {
    UserCheck,
    BadgeCheck,
    ClipboardList,
    Calculator,
    SlidersHorizontal,
    MessageSquare,
    Scale,
    Info,
    } from 'lucide-react';

    const PHASE_1_FEATURES = [
    {
        icon: UserCheck,
        title: 'Student Buyer & Seller Accounts',
        description:
        'Quick registration and login built around Sri Lankan university buyers and sellers trading textbooks, electronics, furniture, bicycles, and dorm essentials.',
    },
    {
        icon: BadgeCheck,
        title: 'One-Time Verified Seller Badge',
        badge: 'Verified seller',
        description:
        'Manual seller identity verification adds peer accountability. This badge confirms seller identity only—not an independent inspection or certificate of item authenticity.',
    },
    {
        icon: ClipboardList,
        title: 'Guided Listing & Condition Score',
        label: 'Seller-reported',
        description:
        'Structured prompts capture age, usage, defects, accessories, proof of purchase, and photos to produce a clear seller-reported condition score and wear summary.',
    },
    {
        icon: Calculator,
        title: 'Rule-Based Suggested LKR Price Range',
        label: 'Estimate',
        description:
        'Uses reference prices, age, and condition to estimate a fair LKR price range. Sellers set the final price and provide a short reason if priced outside the range.',
    },
    {
        icon: SlidersHorizontal,
        title: 'Category, Price, Condition & Location Filters',
        description:
        'Narrow listings quickly by item category, LKR budget, seller-reported condition grade, and nearby university or city location.',
    },
    {
        icon: MessageSquare,
        title: 'In-App Messaging & In-Person Handover',
        description:
        'Coordinate questions and arrange a safe in-person meetup directly inside the platform without sharing personal phone numbers prematurely.',
    },
    {
        icon: Scale,
        title: 'Dispute Reporting, Penalties & Appeals',
        description:
        'Report misleading listings or handover issues for moderator review, backed by proportionate account penalties and a fair appeals process.',
    },
    ];

const SHOWCASE_SCREENS = [
    {
        image: '/images/feature-auth.png',
        alt: 'ATHAMARU prototype showing successful seller identity verification',
        tag: 'Seller Verification',
        title: 'One-Time Seller Identity Verification',
        caption:
            'The planned verification process allows sellers to complete an identity check and receive a Verified seller badge.',
    },
    {
        image: '/images/feature-condition.png',
        alt: 'ATHAMARU prototype showing a condition score and suggested LKR price range',
        tag: 'Condition & Pricing',
        title: 'Condition Report & LKR Price Estimate',
        caption:
            'A preview of our planned seller-reported condition scoring and rule-based price estimation features.',
    },
    {
        image: '/images/feature-pricing.png',
        alt: 'ATHAMARU prototype showing a successful item listing confirmation',
        tag: 'Listing Confirmation',
        title: 'Publish Your Marketplace Listing',
        caption:
            'A preview of the confirmation screen sellers will see after successfully publishing an item listing.',
    },
];

    export default function Features() {
    return (
        <section
        id="features"
        className="border-y border-line bg-surface py-16 lg:py-20"
        >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            {/* Section Heading */}
            <div className="max-w-prose">
            <p className="text-sm font-semibold text-accent-dark">
                Planned Phase 1 Features
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                Designed for clarity at every step of the trade
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Our planned Phase 1 features address the trust gaps students
                face when buying and selling second-hand items in Sri Lanka.
                The features below represent our proposed marketplace design,
                which is currently under development.
            </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PHASE_1_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                <article
                    key={feature.title}
                    className="flex flex-col rounded-xl border border-line bg-bg p-6 shadow-sm"
                >
                    <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-alt text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    {feature.badge && (
                        <span
                        title="Identity was checked; this does not certify item authenticity."
                        className="inline-flex items-center gap-1 rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-primary"
                        >
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {feature.badge}
                        </span>
                    )}
                    {feature.label && (
                        <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-muted">
                        {feature.label}
                        </span>
                    )}
                    </div>

                    <h3 className="text-xl font-semibold text-ink">
                    {feature.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    {feature.description}
                    </p>
                </article>
                );
            })}
            </div>

            {/* Honest Transparency Disclaimer Banner */}
            <div
            role="note"
            className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-surface-alt/50 p-5 sm:flex-row sm:items-start"
            >
            <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-ink">
                <strong className="font-semibold text-primary">
                Transparency Commitment:
                </strong>{' '}
                In our planned marketplace, condition scores will be
                <strong> Seller-reported</strong> summaries generated from
                the guided listing form. Suggested LKR price ranges are
                <strong> Estimates</strong>, not guaranteed valuations.
                The <strong>Verified seller</strong> badge will indicate
                that a seller has completed an identity check, not that
                an item has been inspected or certified as authentic.
                Our academic prototype uses dummy identity data only.
                Buyers should always inspect items in person before
                completing payment.
            </p>
            </div>

            {/* Prototype Screenshot Showcase */}
            <div className="mt-16">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                <h3 className="text-xl font-semibold text-ink md:text-2xl">
                    Prototype UI Showcase
                </h3>
                <p className="mt-1 text-base text-ink-muted">
                    Screens from our high-fidelity ATHAMARU Figma prototype,
                    showcasing the planned marketplace experience.
                </p>
                </div>
                <span className="inline-flex w-fit rounded-full bg-surface-alt px-3.5 py-1 text-xs font-medium text-primary">
                High-Fidelity Prototype • Web App Design
                </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {SHOWCASE_SCREENS.map((screen) => (
                <figure
                    key={screen.title}
                    className="flex flex-col overflow-hidden rounded-xl border border-line bg-bg shadow-sm"
                >
                    <div className="overflow-hidden border-b border-line bg-surface">
                    <img
                        src={screen.image}
                        alt={screen.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                    />
                    </div>
                    <figcaption className="flex flex-1 flex-col p-5">
                    <span className="mb-2 inline-flex w-fit rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-primary">
                        {screen.tag}
                    </span>
                    <h4 className="text-lg font-medium text-ink">
                        {screen.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {screen.caption}
                    </p>
                    </figcaption>
                </figure>
                ))}
            </div>
            </div>
        </div>
        </section>
    );
}