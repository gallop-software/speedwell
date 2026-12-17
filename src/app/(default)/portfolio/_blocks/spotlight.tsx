import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import { Image } from '@/components/image'
import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Buttons } from '@/components/buttons'
import { Button } from '@/components/button'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function Spotlight() {
  return (
    <Section className="py-30 bg-body-light">
      <Columns reverseColumns>
        <Column className="aspect-[4/5] relative">
          <Image
            src="https://speedwell-cdn.gallop.software/images/portfolio/fotoaibe/pexels-fotoaibe-1643384-lg.jpg"
            width={1400}
            height={934}
            alt="Compact kitchen with white cabinets and a wood backsplash"
            className="absolute bottom-0 left-0 z-10 w-[75%] object-cover"
          />
          <Image
            src="https://speedwell-cdn.gallop.software/images/portfolio/kseniachernaya/pexels-kseniachernaya-3951746-lg.jpg"
            width={1400}
            height={2097}
            alt="Arched window with long curtains above a wooden record cabinet"
            className="w-[65%] absolute top-0 right-0 object-cover shadow-2xl"
            rounded="rounded-b-none rounded-t-full"
          />
        </Column>
        <Column>
          <Heading as="h2">
            Experience The Timmerman Difference in Every Detail
          </Heading>
          <Paragraph>
            Working with our team means personalized service creative expertise
            proven processes seamless coordination trusted vendor relationships
            quality craftsmanship meticulous attention transparent communication
            realistic timelines budget management stress-free experience
            beautiful results functional spaces elevated aesthetics lasting
            value increased property appeal enhanced daily living exceptional
            design solutions tailored perfectly
          </Paragraph>
          <Buttons>
            <Button
              variant="primary"
              href="/contact"
              icon={arrowRightIcon}
              iconPlacement="after"
            >
              Start Your Design Journey Today
            </Button>
          </Buttons>
        </Column>
      </Columns>
    </Section>
  )
}
