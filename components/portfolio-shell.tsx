/* oxlint-disable next/no-html-link-for-pages -- Native navigation avoids the deployed Vinext client-router failure. */
'use client';
import { BookingLink } from '@/components/booking-link';
import { LinkArrow } from '@/components/link-arrow';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { founder, content, navigation, letsTalk } from '@/lib/site-content';
import { LagosClock } from '@/components/lagos-clock';
import { CaliperNav } from '@/components/caliper-nav';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <a href="/" className="wordmark" aria-label={`${founder.name} home`}>{founder.name}<span className="name-dot" aria-hidden="true">·</span></a>
    <span className="header-note">{founder.shortRole}</span>
    <LagosClock />
    <CaliperNav items={navigation} />
    <a className="lets-talk" href={letsTalk.href}>{letsTalk.label} <span aria-hidden="true"><LinkArrow /></span></a>
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="menu-trigger"><span className="menu-word">Menu</span> <Menu size={18} aria-hidden="true" /></SheetTrigger>
      <SheetContent side="top" className="menu-panel" showCloseButton={false}>
        <div className="menu-top"><span className="wordmark">{founder.name}</span><SheetClose className="menu-trigger">Close <X size={20} aria-hidden="true" /></SheetClose></div>
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SheetDescription className="sr-only">Explore my work, read about my practice, or get in touch.</SheetDescription>
        <nav className="menu-links" aria-label="Menu navigation">
          {navigation.map(({ label, href }, i) => <a key={label} href={href} onClick={() => setOpen(false)}><span className="menu-index">0{i + 1}</span>{label}<span className="menu-arrow" aria-hidden="true"><LinkArrow /></span></a>)}
        </nav>
        <div className="menu-bottom"><p>Lagos, Nigeria.<br />Working internationally.</p><a className="text-link" href={`mailto:${founder.email}`}>{founder.email}<span aria-hidden="true"><LinkArrow /></span></a></div>
      </SheetContent>
    </Sheet>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-top" data-motion="fade"><p className="eyebrow">Start a conversation</p><a className="contact-title" href="/contact">Tell me<br /><em>what you’re building.</em><span aria-hidden="true"><LinkArrow /></span></a><p className="footer-invitation">{content.contact.body}</p><a className="text-link footer-email" href={`mailto:${founder.email}`}>{founder.email}<span aria-hidden="true"><LinkArrow /></span></a><div className="footer-booking"><BookingLink label="Book a 30-minute call" /></div></div>
    <div className="footer-bottom"><a href="/" className="wordmark">{founder.name}</a><nav aria-label="Footer navigation">{navigation.map(({ label, href }) => <a href={href} key={label}>{label}</a>)}{founder.socialLinks.map(({ label, url }) => <a href={url} key={label} rel="me noreferrer" target="_blank">{label}<span className="sr-only"> (opens in a new tab)</span></a>)}</nav><span className="footer-location">Lagos, Nigeria · {new Date().getFullYear()}</span></div>
  </footer>;
}
