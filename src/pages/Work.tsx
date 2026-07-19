import { useCallback, useMemo, useState } from 'react'
import Footer from '@/components/Footer'
import WorkHero from '@/sections/work/WorkHero'
import FilterBar from '@/sections/work/FilterBar'
import ProjectList from '@/sections/work/ProjectList'
import CaseStudyModal from '@/sections/work/CaseStudyModal'
import Recognition from '@/sections/work/Recognition'
import { PROJECTS } from '@/sections/work/data'
import type { Filter, Project } from '@/sections/work/data'

/**
 * OUR WORK — 02 (/work) — filterable project index with cursor-chasing
 * previews, a full-screen case-study modal, awards and CTA.
 */
export default function Work() {
  const [filter, setFilter] = useState<Filter>('ALL')
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = useMemo(
    () => (filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  )

  /* if the open project falls outside the active filter, derive a closed
     modal — the modal covers the filter bar, so this is only a safeguard */
  const openIndex = openId ? filtered.findIndex((p) => p.id === openId) : -1
  const openProject = openIndex >= 0 ? filtered[openIndex] : null
  const nextProject =
    openIndex >= 0 && filtered.length > 1 ? filtered[(openIndex + 1) % filtered.length] : null

  const openCase = useCallback((project: Project) => setOpenId(project.id), [])
  const closeCase = useCallback(() => setOpenId(null), [])
  const nextCase = useCallback(() => {
    if (nextProject) setOpenId(nextProject.id)
  }, [nextProject])

  return (
    <div className="dim-on-menu bg-black">
      <WorkHero />
      <FilterBar active={filter} onChange={setFilter} />
      <ProjectList projects={filtered} onOpen={openCase} />
      <Recognition />
      <Footer />
      <CaseStudyModal project={openProject} next={nextProject} onClose={closeCase} onNext={nextCase} />
    </div>
  )
}
