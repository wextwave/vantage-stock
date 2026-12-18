import { createFileRoute } from '@tanstack/react-router'
import { HomepageHero } from '../components/pages/HomepageHero'
import { HomepageBusinesses } from '../components/pages/HomepageBusinesses'
import { HomepageSteps } from '../components/pages/HomepageSteps'
import { HomepagePillars } from '../components/pages/HomepagePillars'
import { HomepageIncluded } from '../components/pages/HomepageIncluded'
import { HomepageCTA } from '../components/pages/HomepageCTA'

export const Route = createFileRoute('/')({
  component: function Homepage() {
    return (
      <main className="relative z-10">
        <HomepageHero />

        <HomepageBusinesses />

        <HomepageSteps />

        <HomepagePillars />

        <HomepageIncluded />

        <HomepageCTA />
      </main>
    )
  },
})