import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader.jsx'
import MenuTabs from '../components/menu/MenuTabs.jsx'
import MenuItemCard from '../components/menu/MenuItemCard.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { menuCategories, menuItems } from '../data/dummyData.js'

export default function Menu() {
  const [active, setActive] = useState('All')
  const categories = ['All', ...menuCategories]

  const visibleItems = useMemo(
    () => (active === 'All' ? menuItems : menuItems.filter((i) => i.category === active)),
    [active],
  )

  return (
    <>
      <PageHeader
        eyebrow="The menu"
        title="Espresso, filter, and cold brew."
        description="Everything is made to order with beans roasted in-house within the last three weeks. Ask your barista what's freshest today."
      />

      <section className="container-shell pb-24">
        <MenuTabs categories={categories} active={active} onChange={setActive} />

        <div className="mx-auto mt-14 max-w-3xl">
          {visibleItems.map((item, i) => (
            <MenuItemCard key={item.id} item={item} delay={Math.min(i * 0.04, 0.3)} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
