import React from 'react';
import { useI18n } from '../../contexts/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { Gallery } from './Gallery';

export function OurStory() {
  const { m } = useI18n();

  return (
    <section id="story" aria-labelledby="story-title" className="relative bg-ivory px-5 py-20 md:px-10 md:py-32">
      <SectionHeading id="story-title" title={m.story.title} subtitle={m.story.subtitle} />


      <Gallery />
    </section>);

}
