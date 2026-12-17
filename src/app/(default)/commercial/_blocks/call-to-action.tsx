import { Cover } from '@/components/cover'
import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Buttons } from '@/components/buttons'
import { Button } from '@/components/button'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function CallToAction() {
  return (
    <Cover
      className="py-30 lg:py-50"
      imageSrc="https://speedwell-cdn.gallop.software/images/portfolio/pexels-mikhail-nilov-6707628.jpg"
      imageWidth={2560}
      imageHeight={1707}
      imageAlt="Armchair with a pink knitted throw beside a white sideboard"
      overlayColor="bg-accent5/90"
      height="h-auto"
      innerAlign="content"
    >
      <Heading
        as="h3"
        styleAs="h2"
        textAlign="text-center"
      >
        Ready to Transform Your Commercial Space?
      </Heading>
      <Paragraph
        variant="large"
        textAlign="text-center"
      >
        Let's create a commercial environment that drives your business forward.
        Schedule a consultation today to discover how our strategic design
        approach can enhance productivity, strengthen your brand, and create
        spaces your team and clients will love.
      </Paragraph>
      <Buttons className="mt-8 justify-center">
        <Button
          size="medium"
          href="/contact"
          variant="primary"
          icon={arrowRightIcon}
          iconPlacement="after"
        >
          Start Your Project
        </Button>
      </Buttons>
    </Cover>
  )
}
