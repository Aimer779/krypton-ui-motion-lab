import { Routes, Route } from 'react-router'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Work from '@/pages/Work'
import Services from '@/pages/Services'
import Blog from '@/pages/Blog'
import Contact from '@/pages/Contact'

/**
 * Layout + routing contract: CHILDREN pattern — Layout renders {children}
 * wrapping <Routes>. Navbar/MenuDrawer/Cursor live inside Layout.
 */
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  )
}
