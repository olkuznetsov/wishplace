import { NavLink } from 'react-router-dom'
import { Home, Compass, FolderHeart, Users, User, Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLang } from '../lib/i18n'

const navItems = [
  { to: '/', icon: Home, key: 'nav.home' },
  { to: '/explore', icon: Compass, key: 'nav.explore' },
  { to: '/collections', icon: FolderHeart, key: 'nav.saved' },
  { to: '/friends', icon: Users, key: 'nav.friends' },
  { to: '/profile', icon: User, key: 'nav.profile' },
]

/** Desktop-only rail. The bottom dock stays the mobile navigation. */
export default function SideNav({ onAddPlace }) {
  const { t, lang, setLang } = useLang()

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-64 flex-col bg-ink-2/80 backdrop-blur-xl border-r border-white/[0.06]">
      <div className="px-6 pt-8 pb-6">
        <NavLink to="/" className="font-display italic text-3xl text-gold-gradient">
          Wishplace
        </NavLink>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ to, icon: Icon, key }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className="relative flex items-center gap-3 px-3.5 py-3 rounded-2xl group"
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidenav-glow"
                    className="absolute inset-0 rounded-2xl bg-gold/10"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(239,179,92,0.25), 0 0 24px -8px rgba(239,179,92,0.5)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 1.8}
                  className={`relative z-10 transition-colors ${isActive ? 'text-gold' : 'text-faint group-hover:text-muted'}`}
                />
                <span className={`relative z-10 text-[15px] font-medium transition-colors ${
                  isActive ? 'text-gold-soft' : 'text-muted group-hover:text-cream'
                }`}>
                  {t(key)}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-6 space-y-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onAddPlace}
          className="w-full flex items-center justify-center gap-2 py-3 btn-gold rounded-2xl text-sm font-semibold"
        >
          <Plus size={18} strokeWidth={2.6} />
          {t('add.fab')}
        </motion.button>

        <div className="flex gap-1 p-1 bg-ink rounded-xl hairline">
          {[{ id: 'uk', label: 'УКР' }, { id: 'en', label: 'EN' }].map(opt => (
            <button
              key={opt.id}
              onClick={() => setLang(opt.id)}
              aria-pressed={lang === opt.id}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                lang === opt.id
                  ? 'bg-gold/15 text-gold shadow-[inset_0_0_0_1px_rgba(239,179,92,0.35)]'
                  : 'text-faint hover:text-muted'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
