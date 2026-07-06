import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Accordion from '../ui/Accordion'
import { FAQ_ITEMS } from '../../data/faq'
import { SITE_NAME } from '../../constants/contact'

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-section-alt" aria-labelledby="faq-heading">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description={`Everything you need to know about booking with ${SITE_NAME}.`}
        />
        <Accordion items={FAQ_ITEMS} />
      </Container>
    </section>
  )
}
