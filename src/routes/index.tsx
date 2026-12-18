import { createFileRoute, Outlet } from '@tanstack/react-router'
import { HomepageHero } from '../components/pages/HomepageHero'
import { HomepageBusinesses } from '../components/pages/HomepageBusinesses'
import { HomepageSteps } from '../components/pages/HomepageSteps'
import { HomepagePillars } from '../components/pages/HomepagePillars'
import { HomepageIncluded } from '../components/pages/HomepageIncluded'
import { HomepageCTA } from '../components/pages/HomepageCTA'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { cn } from '../lib/utils'

export const Route = createFileRoute('/')({
  component: function Homepage() {
    return (
      <main className="relative z-10">
        <Header />

        <HomepageHero />

        <HomepageBusinesses />

        <HomepageSteps />

        <HomepagePillars />

        <HomepageIncluded />

        <HomepageCTA />
      </main>
    )
  },
  getParentRoute: () => ({
    links: () => ({
      default: {
        through: {
          className: 'gold-btn',
        },
      },
    }),
  }),
})