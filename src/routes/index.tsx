import { createFileRoute } from '@tanstack/react-router'
import { HomepageHero } from '../components/pages/HomepageHero'
import { HomepagePillars } from '../components/pages/HomepagePillars'
import { HomepageSteps } from '../components/pages/HomepageSteps'
import { HomepageIncluded } from '../components/pages/HomepageIncluded'
import { HomepageBusinesses } from '../components/pages/HomepageBusinesses'
import { HomepageCTA } from '../components/pages/HomepageCTA'

export const Route = createFileRoute('/')({
  component: Homepage,
})

function Homepage() {
  return (
    <main>
      <HomepageHero />
      <HomepagePillars />
      <HomepageSteps />
      <HomepageIncluded />
      <HomepageBusinesses />
      <HomepageCTA />
    </main>
  )
}
